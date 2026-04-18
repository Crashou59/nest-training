import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './entities/order.entity';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private idCounter = 1;

  create(createOrderDto: CreateOrderDto): Order {
    const order: Order = {
      id: this.idCounter.toString(),
      userId: createOrderDto.userId,
      customerName: createOrderDto.customerName,
      description: createOrderDto.description,
      totalAmount: createOrderDto.totalAmount,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.orders.push(order);
    this.idCounter++;
    return order;
  }

  findAll(): Order[] {
    return this.orders;
  }

  findOne(id: string): Order | undefined {
    return this.orders.find((order) => order.id === id);
  }

  findByUserId(userId: string): Order[] {
    return this.orders.filter((order) => order.userId === userId);
  }
}
