import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entities/user.entity';
import { CreateUserDTO, UserDTO } from './dto/user.dto';
import {
  fromCreateUserDTOToUser,
  fromUserToUserDTO,
} from './mapper/user.mapper';

@Injectable()
export class UsersService {
  private users: User[] = [];

  findAll(): Promise<UserDTO[]> {
    return Promise.resolve(this.users.map((user) => fromUserToUserDTO(user)));
  }

  findOne(id: string): Promise<UserDTO> {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return Promise.resolve(fromUserToUserDTO(user));
  }

  create(newUser: CreateUserDTO): Promise<UserDTO> {
    const newUserDao = fromCreateUserDTOToUser(newUser);
    this.users.push(newUserDao);
    return Promise.resolve(fromUserToUserDTO(newUserDao));
  }
}
