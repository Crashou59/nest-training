import { Inject, Injectable } from '@nestjs/common';
import { type NewAddressProps } from '../../domain/entities/address.entity';
import { Customer } from '../../domain/entities/customer.entity';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../interfaces/customer-repository.interface';
import { CustomerNotFoundError } from '../errors/customer.errors';

@Injectable()
export class AddCustomerAddressUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(customerId: string, input: NewAddressProps): Promise<Customer> {
    const customer = await this.repository.findById(customerId);
    if (!customer) {
      throw new CustomerNotFoundError(customerId);
    }

    customer.addAddress(input);
    await this.repository.save(customer);
    return customer;
  }
}