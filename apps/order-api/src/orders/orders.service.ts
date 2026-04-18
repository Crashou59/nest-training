import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './entities/order.entity';

@Injectable()
export class OrdersService {
  private orders: Order[] = [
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
      totalAmount: 299.0,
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
      totalAmount: 74.0,
      status: 'pending',
      createdAt: new Date('2026-04-17T11:20:00.000Z'),
      updatedAt: new Date('2026-04-17T11:20:00.000Z'),
    },
  ];
  private idCounter = 6;

  constructor(@InjectQueue('email') private readonly emailQueue: Queue) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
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

    await this.emailQueue.add('send-email', {
      eventType: 'order.created',
      orderId: order.id,
      userId: order.userId,
      to: `${order.userId}@example.com`,
      subject: `Nouvelle commande #${order.id}`,
      body: `Bonjour, votre commande ${order.description} a ete enregistree.`,
      createdAt: new Date().toISOString(),
    });

    return order;
  }

  findAll(): Order[] {
    return this.orders;
  }

  countAll(): number {
    return this.orders.length;
  }

  findOne(id: string): Order | undefined {
    return this.orders.find((order) => order.id === id);
  }

  findByUserId(userId: string): Order[] {
    return this.orders.filter((order) => order.userId === userId);
  }
}
