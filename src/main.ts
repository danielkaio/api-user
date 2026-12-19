import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('API de Usuários')
    .setDescription(
      'Documentação da API de usuários, incluindo autenticação JWT',
    )
    .setVersion('1.0.0')
    .addTag('auth', 'Autenticação e emissão de token JWT')
    .addTag('Users', 'Gestão de usuários')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description: 'Informe um token JWT obtido via /auth/login',
    })
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
void bootstrap();
