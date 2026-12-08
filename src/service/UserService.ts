import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../repository/UserRepository';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private readonly UserModel: typeof User,
  ) {}

  async findAll(): Promise<User[]> {
    return this.UserModel.findAll();
  }

  deleteAll(): void {
    void this.UserModel.destroy({
      truncate: true,
    });
  }

  async deleteOne(id: number) {
    const user = await this.UserModel.destroy({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('usuario não encontrado ');
    }
  }
  async findOne(id: number): Promise<User> {
    const user = await this.UserModel.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não existe');
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.UserModel.findOne({ where: { email } });
  }

  async Update(id: number, data: any): Promise<any> {
    const user = await this.UserModel.findByPk(id);
    if (!user) throw new Error('Usuário não existe');

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return user.update(data);
  }

  async create(data): Promise<User> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.UserModel.create(data);
  }
}
