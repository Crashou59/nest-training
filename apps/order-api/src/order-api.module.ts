import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { OrderApiController } from './order-api.controller';
import { OrderApiService } from './order-api.service';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [ScheduleModule.forRoot(), OrdersModule],
  controllers: [OrderApiController],
  providers: [OrderApiService],
})
export class OrderApiModule {}
