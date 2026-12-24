import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';

export interface Order {
  id: number;
  userId: number;
  item: string;
  quantity: number;
  total: number;
}

@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];

  findAll(): Order[] {
    return this.orders;
  }

  create(dto: CreateOrderDto): Order {
    const order: Order = {
      id: this.orders.length + 1,
      userId: dto.userId,
      item: dto.item,
      quantity: dto.quantity,
      total: dto.total,
    };
    this.orders.push(order);
    return order;
  }
}
