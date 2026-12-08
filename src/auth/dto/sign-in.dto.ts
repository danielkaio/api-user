import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail } from 'class-validator';

export class SignInDto {
  @ApiProperty({
    description: 'Nome do usuário cadastrado',
    example: 'John Doe',
  })
  @IsString()
  nome: string | undefined;

  @ApiProperty({
    description: 'Endereço de e-mail do usuário cadastrado',
    example: 'john.test@yahoo.com',
  })
  @IsEmail()
  email: string | undefined;

  @ApiProperty({
    description: 'Senha do usuário cadastrado',
    example: '12345',
  })
  @IsString()
  senha: string | undefined;
}
