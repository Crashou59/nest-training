import { Injectable } from '@nestjs/common';
import {
  Customer,
  type CustomerProps,
} from '../../../domain/entities/customer.entity';
import { CustomerRepositoryPort } from '../../../application/ports/outbound/customer-repository.port';

@Injectable()
export class InMemoryCustomerRepository implements CustomerRepositoryPort {
  private readonly storage = new Map<string, CustomerProps>();

  save(customer: Customer): Promise<void> {
    this.storage.set(customer.id, customer.toPrimitives());
    return Promise.resolve();
  }

  findAll(): Promise<Customer[]> {
    return Promise.resolve(
      Array.from(this.storage.values()).map((raw) => Customer.restore(raw)),
    );
  }

  findById(customerId: string): Promise<Customer | null> {
    const customer = this.storage.get(customerId);
    if (!customer) {
      return Promise.resolve(null);
    }

    return Promise.resolve(Customer.restore(customer));
  }

  deleteById(customerId: string): Promise<void> {
    this.storage.delete(customerId);
    return Promise.resolve();
  }

  existsByEmail(email: string, excludedCustomerId?: string): Promise<boolean> {
    return Promise.resolve(
      Array.from(this.storage.values()).some((customer) => {
        if (excludedCustomerId && customer.id === excludedCustomerId) {
          return false;
        }

        return customer.email.toLowerCase() === email.toLowerCase();
      }),
    );
  }
}
