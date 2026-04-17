import { Inject, Injectable } from '@nestjs/common';
import { type NewAddressProps } from '../../domain/entities/address.entity';
import { Customer } from '../../domain/entities/customer.entity';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../interfaces/customer-repository.interface';
import {
  AddressNotFoundError,
  CustomerNotFoundError,
} from '../errors/customer.errors';

@Injectable()
export class UpdateCustomerAddressUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(
    customerId: string,
    addressId: string,
    input: NewAddressProps,
  ): Promise<Customer> {
    const customer = await this.repository.findById(customerId);
    if (!customer) {
      throw new CustomerNotFoundError(customerId);
    }

    const updated = customer.updateAddress(addressId, input);
    if (!updated) {
      throw new AddressNotFoundError(addressId);
    }

    await this.repository.save(customer);
    return customer;
  }
}