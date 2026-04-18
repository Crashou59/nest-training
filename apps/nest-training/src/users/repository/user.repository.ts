import { Injectable } from '@nestjs/common';
import { User, UserRole } from '../entities/user.entity';
import { IUserRepository } from './user.repository.interface';

@Injectable()
export class InMemoryUserRepository implements IUserRepository {
  private users: User[] = [
    {
      id: 'user-1',
      name: 'Alice Martin',
      age: 28,
      email: 'alice.martin@example.com',
      password: 'password123',
      role: UserRole.ADMIN,
    },
    {
      id: 'user-2',
      name: 'Yassine Benali',
      age: 34,
      email: 'yassine.benali@example.com',
      password: 'password123',
      role: UserRole.VIEWER,
    },
    {
      id: 'user-3',
      name: 'Sophie Dubois',
      age: 25,
      email: 'sophie.dubois@example.com',
      password: 'password123',
      role: UserRole.VIEWER,
    },
  ];

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async findById(id: string): Promise<User | undefined> {
    return this.users.find((user) => user.id === id);
  }

  async save(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }
}
