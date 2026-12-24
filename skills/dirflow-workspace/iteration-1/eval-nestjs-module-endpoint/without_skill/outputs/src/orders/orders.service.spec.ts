import { validate } from 'class-validator';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  it('creates and lists orders', () => {
    const service = new OrdersService();

    expect(service.findAll()).toEqual([]);

    const first = service.create({
      userId: 1,
      item: 'Widget',
      quantity: 2,
      total: 19.99,
    });
    const second = service.create({
      userId: 2,
      item: 'Gadget',
      quantity: 1,
      total: 49.5,
    });

    expect(first).toEqual({
      id: 1,
      userId: 1,
      item: 'Widget',
      quantity: 2,
      total: 19.99,
    });
    expect(second.id).toBe(2);
    expect(service.findAll()).toHaveLength(2);
  });

  it('validates CreateOrderDto constraints', async () => {
    const valid = Object.assign(new CreateOrderDto(), {
      userId: 1,
      item: 'Widget',
      quantity: 2,
      total: 19.99,
    });
    expect(await validate(valid)).toHaveLength(0);

    const invalid = Object.assign(new CreateOrderDto(), {
      userId: 0,
      item: '',
      quantity: 0,
      total: -5,
    });
    const errors = await validate(invalid);
    expect(errors.map((e) => e.property).sort()).toEqual([
      'item',
      'quantity',
      'total',
      'userId',
    ]);
  });
});
