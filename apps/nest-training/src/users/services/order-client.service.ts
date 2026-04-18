import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { OrderDTO } from '../dto/order.dto';

@Injectable()
export class OrderClientService {
  constructor(private readonly httpService: HttpService) {}

  async getOrdersByUserId(userId: string): Promise<OrderDTO[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<OrderDTO[]>(
          `http://localhost:3001/orders/user/${userId}`,
        ),
      );
      return response.data || [];
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error(`Failed to fetch orders for user ${userId}:`, message);
      return [];
    }
  }
}
