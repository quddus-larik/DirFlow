import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  it('creates and lists orders', () => {
    const service = new OrdersService();
    const created = service.create({ item: 'Widget', quantity: 2 });
    expect(created).toEqual({ id: 1, item: 'Widget', quantity: 2 });
    expect(service.findAll()).toHaveLength(1);
  });
});
