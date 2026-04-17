import { Inject, Injectable } from '@nestjs/common';
import { Customer } from '../../domain/entities/customer.entity';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../interfaces/customer-repository.interface';
import {
  CustomerNotFoundError,
  DuplicateCustomerEmailError,
} from '../errors/customer.errors';

export type UpdateCustomerInput = {
  fullName?: string;
  email?: string;
};

@Injectable()
export class UpdateCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(customerId: string, input: UpdateCustomerInput): Promise<Customer> {
    const customer = await this.repository.findById(customerId);
    if (!customer) {
      throw new CustomerNotFoundError(customerId);
    }

    if (input.email) {
      const exists = await this.repository.existsByEmail(input.email, customerId);
      if (exists) {
        throw new DuplicateCustomerEmailError(input.email);
      }
    }

    customer.updateIdentity(input);
    await this.repository.save(customer);
    return customer;
  }
}