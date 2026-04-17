import { Customer } from '../../../domain/entities/customer.entity';

export const CUSTOMER_REPOSITORY_PORT = Symbol('CUSTOMER_REPOSITORY_PORT');

export interface CustomerRepositoryPort {
  save(customer: Customer): Promise<void>;
  findAll(): Promise<Customer[]>;
  findById(customerId: string): Promise<Customer | null>;
  deleteById(customerId: string): Promise<void>;
  existsByEmail(email: string, excludedCustomerId?: string): Promise<boolean>;
}
