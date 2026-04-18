import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { BullModule } from '@nestjs/bull';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { OrderClientService } from './services/order-client.service';

@Module({
  imports: [
    HttpModule,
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
  providers: [UsersService, OrderClientService],
  controllers: [UsersController],
})
export class UsersModule {}
