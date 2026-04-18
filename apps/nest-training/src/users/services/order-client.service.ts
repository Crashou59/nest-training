import { Injectable } from '@nestjs/common';
import { HttpClient } from '@nestjs/common/http';
import { firstValueFrom } from 'rxjs';
import { OrderDTO } from '../dto/order.dto';

@Injectable()
export class OrderClientService {
  constructor(private readonly httpClient: HttpClient) {}

  async getOrdersByUserId(userId: string): Promise<OrderDTO[]> {
    try {
      const orders = await firstValueFrom(
        this.httpClient.get<OrderDTO[]>(
          `http://localhost:3001/orders/user/${userId}`,
        ),
      );
      return orders || [];
    } catch (error) {
      console.error(
        `Failed to fetch orders for user ${userId}:`,
        error.message,
      );
      return [];
    }
  }
}
