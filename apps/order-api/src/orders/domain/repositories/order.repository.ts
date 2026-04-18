import { Order } from '../../entities/order.entity';

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');

export interface OrderRepository {
  nextId(): string;
  save(order: Order): Promise<Order>;
  findAll(): Order[];
  findOne(id: string): Order | undefined;
  findByUserId(userId: string): Order[];
  countAll(): number;
}
