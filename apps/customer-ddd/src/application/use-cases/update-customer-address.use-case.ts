import { Inject, Injectable } from '@nestjs/common';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../../domain/repositories/customer.repository';
import {
  AddressNotFoundError,
  CustomerNotFoundError,
} from '../errors/application.errors';
import { Customer } from '../../domain/entities/customer.entity';

type AddressInput = {
  street: string;
  city: string;
  postalCode: string;
  country: string;
};

@Injectable()
export class UpdateCustomerAddressUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(
    customerId: string,
    addressId: string,
    input: AddressInput,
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
