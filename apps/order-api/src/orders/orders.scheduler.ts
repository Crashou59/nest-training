import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { OrdersService } from './orders.service';

@Injectable()
export class OrdersScheduler {
  private readonly logger = new Logger(OrdersScheduler.name);

  constructor(private readonly ordersService: OrdersService) {}

  @Cron(CronExpression.EVERY_30_SECONDS)
  logOrdersCount(): void {
    const ordersCount = this.ordersService.countAll();
    this.logger.log(`Nombre total de commandes: ${ordersCount}`);
  }
}
