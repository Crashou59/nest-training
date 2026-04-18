import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import * as bcrypt from 'bcrypt';
import { CreateUserCommand } from '../create-user.command';
import { User, UserRole } from '../../entities/user.entity';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../repository/user.repository.interface';
import { fromUserToUserDTO } from '../../mapper/user.mapper';
import { UserDTO } from '../../dto/user.dto';

const SALT_ROUNDS = 10;

@CommandHandler(CreateUserCommand)
export class CreateUserCommandHandler
  implements ICommandHandler<CreateUserCommand>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    @InjectQueue('email') private readonly emailQueue: Queue,
  ) {}

  async execute(command: CreateUserCommand): Promise<UserDTO> {
    const { name, email, age, role, password } = command;

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      age,
      password: hashedPassword,
      role: (role as UserRole) || UserRole.VIEWER,
    };

    const savedUser = await this.userRepository.save(newUser);

    await this.emailQueue.add('send-email', {
      eventType: 'user.created',
      userId: savedUser.id,
      to: savedUser.email,
      subject: 'Bienvenue sur la plateforme',
      body: `Bonjour ${savedUser.name}, votre compte vient d'etre cree.`,
      createdAt: new Date().toISOString(),
    });

    return fromUserToUserDTO(savedUser);
  }
}
