import {
  BadRequestException,
  Body,
  Controller,
  Post,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { Public } from './public.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({
    summary: 'Autenticar usuário',
    description:
      'Realiza login do usuário com base em nome, e-mail e senha, retornando um token JWT',
  })
  @ApiBody({
    description: 'Dados necessários para autenticar o usuário',
    type: SignInDto,
    examples: {
      basic: {
        summary: 'Credenciais completas',
        value: {
          nome: 'John Doe',
          email: 'john.test@yahoo.com',
          senha: '12345',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Login realizado com sucesso. Retorna token JWT',
    schema: {
      type: 'object',
      properties: {
        access_token: {
          type: 'string',
          example:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImpvaG5fZG9lIiwic3ViIjoiMTIzIiwiaWF0IjoxNjMyNzUwNDAwfQ.signature',
          description: 'Token JWT para autenticação das requisições',
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Falha na autenticação - credenciais inválidas',
  })
  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: SignInDto) {
    const { nome, email, senha } = signInDto;
    if (!nome || !email || !senha) {
      throw new BadRequestException('nome, email e senha são obrigatórios');
    }

    return this.authService.signIn(nome, email, senha);
  }
}
