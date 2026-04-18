import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateOrderUseCase } from './application/use-cases/create-order.use-case';
import { QueryOrdersUseCase } from './application/use-cases/query-orders.use-case';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './entities/order.entity';

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly queryOrdersUseCase: QueryOrdersUseCase,
  ) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto): Promise<Order> {
    return this.createOrderUseCase.execute(createOrderDto);
  }

  @Get()
  findAll(): Order[] {
    return this.queryOrdersUseCase.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Order | undefined {
    return this.queryOrdersUseCase.findOne(id);
  }

  @Get('user/:userId')
  findByUserId(@Param('userId') userId: string): Order[] {
    return this.queryOrdersUseCase.findByUserId(userId);
  }
}
