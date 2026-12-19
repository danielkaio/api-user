import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    type: String,
    description: 'Nome do usuário',
    example: 'John Doe',
  })
  nome!: string;

  @ApiProperty({
    type: String,
    format: 'email',
    description: 'Endereço de e-mail do usuário (único)',
    example: 'john.test@yahoo.com',
  })
  email!: string;

  @ApiProperty({
    type: String,
    format: 'password',
    description: 'Senha do usuário (armazenada como hash)',
    example: '12345',
  })
  senha!: string;

  @ApiProperty({
    type: Boolean,
    required: false,
    default: true,
    description: 'Indica se o usuário está ativo',
    example: true,
  })
  isactive?: boolean;
}

export const CREATE_USER_EXAMPLE = {
  nome: 'John Doe',
  email: 'john.test@yahoo.com',
  senha: '12345',
  isactive: true,
};

export const USER_RESPONSE_EXAMPLE = {
  id: 1,
  nome: 'John Doe',
  email: 'john.test@yahoo.com',
  isactive: true,
};
