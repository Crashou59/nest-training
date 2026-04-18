import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entities/user.entity';
import { CreateUserDTO, UserDTO } from './dto/user.dto';
import {
  fromCreateUserDTOToUser,
  fromUserToUserDTO,
} from './mapper/user.mapper';
import { OrderClientService } from './services/order-client.service';

@Injectable()
export class UsersService {
  private users: User[] = [];

  constructor(private readonly orderClientService: OrderClientService) {}

  async findAll(): Promise<UserDTO[]> {
    const userDTOs = this.users.map((user) => fromUserToUserDTO(user));
    return Promise.all(
      userDTOs.map(async (userDTO) => {
        const orders = await this.orderClientService.getOrdersByUserId(
          userDTO.id,
        );
        return { ...userDTO, orders };
      }),
    );
  }

  async findOne(id: string): Promise<UserDTO> {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    const userDTO = fromUserToUserDTO(user);
    const orders = await this.orderClientService.getOrdersByUserId(id);
    return { ...userDTO, orders };
  }

  create(newUser: CreateUserDTO): Promise<UserDTO> {
    const newUserDao = fromCreateUserDTOToUser(newUser);
    this.users.push(newUserDao);
    return Promise.resolve(fromUserToUserDTO(newUserDao));
  }
}
