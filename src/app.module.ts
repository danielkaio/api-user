import { Module, OnModuleInit } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './repository/UserRepository';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { Sequelize } from 'sequelize-typescript';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        dialect: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get<string>('DB_PORT')), // garante número
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        database: config.get<string>('DB_NAME'),
        models: [User],
        autoLoadModels: true,
        synchronize: false, // o sync é feito manualmente em onModuleInit
        logging: false, // pode trocar para console.log se quiser ver queries
      }),
    }),

    UserModule,
    // módulo de autenticação para /auth
    AuthModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly sequelize: Sequelize) {}

  async onModuleInit() {
    await this.connectWithRetry();

    // alter: ajusta colunas sem apagar os dados (force: true dropava a tabela a cada restart)
    await this.sequelize.sync({ alter: true });
    console.log('✓ Tables synchronized');

    // populate initial users when application starts
    const userCount = await User.count();
    if (userCount === 0) {
      console.log('Seeding database with initial data from app.module...');
      await User.bulkCreate([
        {
          nome: 'John Doe',
          email: 'john.test@yahoo.com',
          isactive: true,
          senha: '12345',
        },
        {
          nome: 'Jane Doe',
          email: 'jane.test@yahoo.com',
          isactive: true,
          senha: '12345',
        },
      ]);
      console.log('✓ Database seeded successfully from app.module');
    }
  }

  // -------------------------------
  // RETRY SYSTEM
  // -------------------------------
  private async connectWithRetry(retries = 5, delayMs = 3000): Promise<void> {
    while (retries > 0) {
      try {
        console.log(`Trying to connect to database... (${6 - retries}/5)`);
        await this.sequelize.authenticate();
        console.log('✓ Database connection established');
        return;
      } catch (err) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        console.error('✗ Failed to connect:', err.message);

        retries--;
        if (retries === 0) {
          console.error('✗ Out of retries — startup failed');
          throw err;
        }

        console.log(
          `Retrying in ${delayMs / 1000}s... (${retries} retries left)`,
        );
        await new Promise((res) => setTimeout(res, delayMs));
      }
    }
  }
}
