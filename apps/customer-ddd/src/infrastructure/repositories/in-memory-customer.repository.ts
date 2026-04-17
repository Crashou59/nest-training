import { Injectable } from '@nestjs/common';
import {
  Customer,
  type CustomerProps,
} from '../../domain/entities/customer.entity';
import { CustomerRepository } from '../../domain/repositories/customer.repository';

@Injectable()
export class InMemoryCustomerRepository implements CustomerRepository {
  private readonly storage = new Map<string, CustomerProps>();

  save(customer: Customer): Promise<void> {
    this.storage.set(customer.id, customer.toPrimitives());
    return Promise.resolve();
  }

  findAll(): Promise<Customer[]> {
    return Promise.resolve(
      Array.from(this.storage.values()).map((raw) =>
        Customer.fromPrimitives(raw),
      ),
    );
  }

  findById(customerId: string): Promise<Customer | null> {
    const raw = this.storage.get(customerId);
    if (!raw) {
      return Promise.resolve(null);
    }

    return Promise.resolve(Customer.fromPrimitives(raw));
  }

  deleteById(customerId: string): Promise<void> {
    this.storage.delete(customerId);
    return Promise.resolve();
  }

  existsByEmail(email: string, excludeCustomerId?: string): Promise<boolean> {
    return Promise.resolve(
      Array.from(this.storage.values()).some((raw) => {
        if (excludeCustomerId && raw.id === excludeCustomerId) {
          return false;
        }

        return raw.email.toLowerCase() === email.toLowerCase();
      }),
    );
  }
}
