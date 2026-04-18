import { Injectable } from '@nestjs/common';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { Order } from '../../entities/order.entity';

@Injectable()
export class InMemoryOrderRepository implements OrderRepository {
  private readonly orders: Order[] = [
    {
      id: '1',
      userId: 'user-1',
      customerName: 'Alice Martin',
      description: 'Commande clavier mecanique',
      totalAmount: 129.99,
      status: 'pending',
      createdAt: new Date('2026-04-15T10:30:00.000Z'),
      updatedAt: new Date('2026-04-15T10:30:00.000Z'),
    },
    {
      id: '2',
      userId: 'user-1',
      customerName: 'Alice Martin',
      description: 'Commande souris sans fil',
      totalAmount: 59.9,
      status: 'pending',
      createdAt: new Date('2026-04-16T09:15:00.000Z'),
      updatedAt: new Date('2026-04-16T09:15:00.000Z'),
    },
    {
      id: '3',
      userId: 'user-2',
      customerName: 'Yassine Benali',
      description: 'Commande ecran 27 pouces',
      totalAmount: 299,
      status: 'pending',
      createdAt: new Date('2026-04-16T14:45:00.000Z'),
      updatedAt: new Date('2026-04-16T14:45:00.000Z'),
    },
    {
      id: '4',
      userId: 'user-3',
      customerName: 'Sophie Dubois',
      description: 'Commande casque audio',
      totalAmount: 89.5,
      status: 'pending',
      createdAt: new Date('2026-04-17T08:00:00.000Z'),
      updatedAt: new Date('2026-04-17T08:00:00.000Z'),
    },
    {
      id: '5',
      userId: 'user-3',
      customerName: 'Sophie Dubois',
      description: 'Commande webcam HD',
      totalAmount: 74,
      status: 'pending',
      createdAt: new Date('2026-04-17T11:20:00.000Z'),
      updatedAt: new Date('2026-04-17T11:20:00.000Z'),
    },
  ];
  private idCounter = 6;

  nextId(): string {
    return this.idCounter.toString();
  }

  save(order: Order): Promise<Order> {
    this.orders.push(order);
    this.idCounter += 1;
    return Promise.resolve(order);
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

  countAll(): number {
    return this.orders.length;
  }
}
