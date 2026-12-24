import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  private readonly orders: Array<{
    id: number;
    item: string;
    quantity: number;
  }> = [];

  findAll() {
    return this.orders;
  }

  create(dto: CreateOrderDto) {
    const order = {
      id: this.orders.length + 1,
      item: dto.item,
      quantity: dto.quantity,
    };
    this.orders.push(order);
    return order;
  }
}
