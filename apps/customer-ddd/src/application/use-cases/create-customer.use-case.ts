import { Inject, Injectable } from '@nestjs/common';
import { DuplicateCustomerEmailError } from '../errors/application.errors';
import { Customer } from '../../domain/entities/customer.entity';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../../domain/repositories/customer.repository';

type CreateCustomerInput = {
  fullName: string;
  email: string;
  addresses?: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  }[];
};

@Injectable()
export class CreateCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(input: CreateCustomerInput): Promise<Customer> {
    const exists = await this.repository.existsByEmail(input.email);
    if (exists) {
      throw new DuplicateCustomerEmailError(input.email);
    }

    const customer = Customer.createNew(input);
    await this.repository.save(customer);

    return customer;
  }
}
