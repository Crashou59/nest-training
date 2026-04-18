import { Inject, Injectable } from '@nestjs/common';
import { CreateOrderDto } from '../../dto/create-order.dto';
import { Order } from '../../entities/order.entity';
import {
  ORDER_NOTIFICATION_PORT,
  OrderNotificationPort,
} from '../ports/order-notification.port';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../../domain/repositories/order.repository';

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepository,
    @Inject(ORDER_NOTIFICATION_PORT)
    private readonly orderNotificationPort: OrderNotificationPort,
  ) {}

  async execute(createOrderDto: CreateOrderDto): Promise<Order> {
    const userId = String(createOrderDto.userId);

    const order: Order = {
      id: this.orderRepository.nextId(),
      userId,
      customerName: createOrderDto.customerName,
      description: createOrderDto.description,
      totalAmount: createOrderDto.totalAmount,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const savedOrder = await this.orderRepository.save(order);
    await this.orderNotificationPort.notifyOrderCreated(savedOrder);
    return savedOrder;
  }
}
