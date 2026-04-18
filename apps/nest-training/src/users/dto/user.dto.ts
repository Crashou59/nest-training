import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsPositive,
  Length,
  IsOptional,
  IsArray,
} from 'class-validator';
import { UserRole } from '../entities/user.entity';
import { OrderDTO } from './order.dto';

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

  @IsOptional()
  @IsArray()
  orders?: OrderDTO[];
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
