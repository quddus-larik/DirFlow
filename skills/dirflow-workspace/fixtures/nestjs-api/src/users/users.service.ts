import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private readonly users: Array<{ id: number; email: string }> = [];

  findAll() {
    return this.users;
  }

  create(dto: CreateUserDto) {
    const user = { id: this.users.length + 1, email: dto.email };
    this.users.push(user);
    return user;
  }
}
