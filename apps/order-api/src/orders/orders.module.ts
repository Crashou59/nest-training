import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { ORDER_NOTIFICATION_PORT } from './application/ports/order-notification.port';
import { CreateOrderUseCase } from './application/use-cases/create-order.use-case';
import { QueryOrdersUseCase } from './application/use-cases/query-orders.use-case';
import { ORDER_REPOSITORY } from './domain/repositories/order.repository';
import { BullOrderNotificationAdapter } from './infrastructure/messaging/bull-order-notification.adapter';
import { InMemoryOrderRepository } from './infrastructure/persistence/in-memory-order.repository';
import { OrdersController } from './orders.controller';
import { OrdersScheduler } from './orders.scheduler';

@Module({
  imports: [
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
  controllers: [OrdersController],
  providers: [
    CreateOrderUseCase,
    QueryOrdersUseCase,
    OrdersScheduler,
    InMemoryOrderRepository,
    BullOrderNotificationAdapter,
    {
      provide: ORDER_REPOSITORY,
      useExisting: InMemoryOrderRepository,
    },
    {
      provide: ORDER_NOTIFICATION_PORT,
      useExisting: BullOrderNotificationAdapter,
    },
  ],
})
export class OrdersModule {}
