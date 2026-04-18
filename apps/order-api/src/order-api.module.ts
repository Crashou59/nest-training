import { Module } from '@nestjs/common';
import { OrderApiController } from './order-api.controller';
import { OrderApiService } from './order-api.service';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [OrdersModule],
  controllers: [OrderApiController],
  providers: [OrderApiService],
})
export class OrderApiModule {}
