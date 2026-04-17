import { Inject, Injectable } from '@nestjs/common';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../../domain/repositories/customer.repository';
import {
  AddressNotFoundError,
  CustomerNotFoundError,
} from '../errors/application.errors';

@Injectable()
export class RemoveCustomerAddressUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(customerId: string, addressId: string): Promise<void> {
    const customer = await this.repository.findById(customerId);
    if (!customer) {
      throw new CustomerNotFoundError(customerId);
    }

    const removed = customer.removeAddress(addressId);
    if (!removed) {
      throw new AddressNotFoundError(addressId);
    }

    await this.repository.save(customer);
  }
}
