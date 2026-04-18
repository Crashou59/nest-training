import { InjectQueue } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { Order } from '../../entities/order.entity';
import { OrderNotificationPort } from '../../application/ports/order-notification.port';

@Injectable()
export class BullOrderNotificationAdapter implements OrderNotificationPort {
  constructor(@InjectQueue('email') private readonly emailQueue: Queue) {}

  async notifyOrderCreated(order: Order): Promise<void> {
    const userId = String(order.userId);

    await this.emailQueue.add('send-email', {
      eventType: 'order.created',
      orderId: order.id,
      userId,
      to: `${userId}@example.com`,
      subject: `Nouvelle commande #${order.id}`,
      body: `Bonjour, votre commande ${order.description} a ete enregistree.`,
      createdAt: new Date().toISOString(),
    });
  }
}
