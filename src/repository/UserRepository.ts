import {
  Column,
  Table,
  Model,
  PrimaryKey,
  AutoIncrement,
  BeforeSave,
  BeforeBulkCreate,
} from 'sequelize-typescript';
import * as bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

@Table
export class User extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column
  declare id?: number;

  @Column
  declare nome: string;

  @Column({ unique: true })
  declare email: string;

  @Column({ defaultValue: true })
  declare isactive: boolean;

  @Column
  declare senha: string;

  // gera o hash da senha ao criar ou atualizar (create, update, save)
  @BeforeSave
  static async hashSenha(user: User): Promise<void> {
    if (user.senha && user.changed('senha')) {
      user.senha = await bcrypt.hash(user.senha, SALT_ROUNDS);
    }
  }

  // bulkCreate não dispara BeforeSave por padrão
  @BeforeBulkCreate
  static async hashSenhaBulk(users: User[]): Promise<void> {
    await Promise.all(
      users
        .filter((user) => user.senha)
        .map(async (user) => {
          user.senha = await bcrypt.hash(user.senha, SALT_ROUNDS);
        }),
    );
  }

  // nunca expor a senha (nem o hash) nas respostas da API
  toJSON(): object {
    const values = { ...this.get() } as Record<string, unknown>;
    delete values.senha;
    return values;
  }
}
