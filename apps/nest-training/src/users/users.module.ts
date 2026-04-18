import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { BullModule } from '@nestjs/bull';
import { CqrsModule } from '@nestjs/cqrs';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { OrderClientService } from './services/order-client.service';
import { InMemoryUserRepository } from './repository/user.repository';
import { USER_REPOSITORY } from './repository/user.repository.interface';
import { CreateUserCommandHandler } from './commands/handlers/create-user.handler';
import { GetAllUsersQueryHandler } from './queries/handlers/get-all-users.handler';
import { GetUserByIdQueryHandler } from './queries/handlers/get-user-by-id.handler';

const commandHandlers = [CreateUserCommandHandler];
const queryHandlers = [GetAllUsersQueryHandler, GetUserByIdQueryHandler];

@Module({
  imports: [
    HttpModule,
    CqrsModule,
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST ?? '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
      },
    }),
    BullModule.registerQueue({
      name: 'email',
    }),
  ],
  providers: [
    UsersService,
    OrderClientService,
    InMemoryUserRepository,
    {
      provide: USER_REPOSITORY,
      useExisting: InMemoryUserRepository,
    },
    ...commandHandlers,
    ...queryHandlers,
  ],
  controllers: [UsersController],
})
export class UsersModule {}
