import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { QueryOrdersUseCase } from './application/use-cases/query-orders.use-case';

@Injectable()
export class OrdersScheduler {
  private readonly logger = new Logger(OrdersScheduler.name);

  constructor(private readonly queryOrdersUseCase: QueryOrdersUseCase) {}

  @Cron(CronExpression.EVERY_30_SECONDS)
  logOrdersCount(): void {
    const ordersCount = this.queryOrdersUseCase.countAll();
    this.logger.log(`Nombre total de commandes: ${ordersCount}`);
  }
}
