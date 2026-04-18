import { Inject, Injectable } from '@nestjs/common';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../../domain/repositories/order.repository';
import { Order } from '../../entities/order.entity';

@Injectable()
export class QueryOrdersUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepository,
  ) {}

  findAll(): Order[] {
    return this.orderRepository.findAll();
  }

  findOne(id: string): Order | undefined {
    return this.orderRepository.findOne(id);
  }

  findByUserId(userId: string): Order[] {
    return this.orderRepository.findByUserId(userId);
  }

  countAll(): number {
    return this.orderRepository.countAll();
  }
}
