import { Order } from '../../entities/order.entity';

export const ORDER_NOTIFICATION_PORT = Symbol('ORDER_NOTIFICATION_PORT');

export interface OrderNotificationPort {
  notifyOrderCreated(order: Order): Promise<void>;
}
