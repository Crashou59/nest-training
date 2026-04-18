import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsPositive,
  Length,
} from 'class-validator';
import { UserRole } from '../entities/user.entity';

export class UserDTO {
  @IsNotEmpty()
  id: string;

  @IsNotEmpty()
  name: string;

  @IsPositive()
  age: number;

  @IsEmail()
  email: string;

  @IsEnum(UserRole)
  role: UserRole;
}

export class CreateUserDTO {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @Length(8)
  password: string;

  @IsPositive()
  age: number;

  @IsEmail()
  email: string;

  @IsEnum(UserRole)
  role: UserRole;
}
