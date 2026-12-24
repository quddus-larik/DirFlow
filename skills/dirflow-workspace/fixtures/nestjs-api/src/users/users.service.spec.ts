import { UsersService } from './users.service';

describe('UsersService', () => {
  it('creates and lists users', () => {
    const service = new UsersService();
    service.create({ email: 'a@example.com' });
    expect(service.findAll()).toHaveLength(1);
  });
});
