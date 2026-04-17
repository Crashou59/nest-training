import { Inject, Injectable } from '@nestjs/common';
import { Customer, type NewCustomerProps } from '../../domain/entities/customer.entity';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../interfaces/customer-repository.interface';
import { DuplicateCustomerEmailError } from '../errors/customer.errors';

@Injectable()
export class CreateCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(input: NewCustomerProps): Promise<Customer> {
    const exists = await this.repository.existsByEmail(input.email);
    if (exists) {
      throw new DuplicateCustomerEmailError(input.email);
    }

    const customer = Customer.create(input);
    await this.repository.save(customer);
    return customer;
  }
}