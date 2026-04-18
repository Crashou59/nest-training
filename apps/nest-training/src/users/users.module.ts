import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { OrderClientService } from './services/order-client.service';

@Module({
  imports: [HttpModule],
  providers: [UsersService, OrderClientService],
  controllers: [UsersController],
})
export class UsersModule {}
