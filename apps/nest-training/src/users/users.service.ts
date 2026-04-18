import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { User } from './entities/user.entity';
import { CreateUserDTO, UserDTO } from './dto/user.dto';
import {
  fromCreateUserDTOToUser,
  fromUserToUserDTO,
} from './mapper/user.mapper';
import { UserRole } from './entities/user.entity';
import { OrderClientService } from './services/order-client.service';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 'user-1',
      name: 'Alice Martin',
      age: 28,
      email: 'alice.martin@example.com',
      password: 'password123',
      role: UserRole.ADMIN,
    },
    {
      id: 'user-2',
      name: 'Yassine Benali',
      age: 34,
      email: 'yassine.benali@example.com',
      password: 'password123',
      role: UserRole.VIEWER,
    },
    {
      id: 'user-3',
      name: 'Sophie Dubois',
      age: 25,
      email: 'sophie.dubois@example.com',
      password: 'password123',
      role: UserRole.VIEWER,
    },
  ];

  constructor(
    private readonly orderClientService: OrderClientService,
    @InjectQueue('email') private readonly emailQueue: Queue,
  ) {}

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

  async create(newUser: CreateUserDTO): Promise<UserDTO> {
    const newUserDao = fromCreateUserDTOToUser(newUser);
    this.users.push(newUserDao);

    await this.emailQueue.add('send-email', {
      eventType: 'user.created',
      userId: newUserDao.id,
      to: newUserDao.email,
      subject: 'Bienvenue sur la plateforme',
      body: `Bonjour ${newUserDao.name}, votre compte vient d'etre cree.`,
      createdAt: new Date().toISOString(),
    });

    return fromUserToUserDTO(newUserDao);
  }
}
