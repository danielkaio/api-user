import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserService } from '../service/UserService';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(
    username: string,
    email: string,
    senha: string,
  ): Promise<{ access_token: string }> {
    // retorna null se não existir -> 401 (não revela se o e-mail está cadastrado)
    const user = await this.userService.findByEmail(email);

    const senhaValida =
      !!user?.senha && (await bcrypt.compare(senha, user.senha));

    if (user?.nome !== username || user?.email !== email || !senhaValida) {
      throw new UnauthorizedException();
    }

    const payload = {
      sub: user.id,
      username: user.nome,
      email: user.email,
    };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
