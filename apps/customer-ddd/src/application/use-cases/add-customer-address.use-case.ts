import { Inject, Injectable } from '@nestjs/common';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../../domain/repositories/customer.repository';
import { CustomerNotFoundError } from '../errors/application.errors';
import { Customer } from '../../domain/entities/customer.entity';

type AddressInput = {
  street: string;
  city: string;
  postalCode: string;
  country: string;
};

@Injectable()
export class AddCustomerAddressUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(customerId: string, input: AddressInput): Promise<Customer> {
    const customer = await this.repository.findById(customerId);
    if (!customer) {
      throw new CustomerNotFoundError(customerId);
    }

    customer.addAddress(input);
    await this.repository.save(customer);

    return customer;
  }
}
