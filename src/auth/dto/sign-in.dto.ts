import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail } from 'class-validator';

export class SignInDto {
  @ApiProperty({
    type: String,
    description: 'Nome do usuário cadastrado',
    example: 'John Doe',
  })
  @IsString()
  nome!: string;

  @ApiProperty({
    type: String,
    format: 'email',
    description: 'Endereço de e-mail do usuário cadastrado',
    example: 'john.test@yahoo.com',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    type: String,
    format: 'password',
    description: 'Senha do usuário cadastrado',
    example: '12345',
  })
  @IsString()
  senha!: string;
}
