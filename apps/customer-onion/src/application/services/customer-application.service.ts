import { Inject, Injectable } from '@nestjs/common';
import { type NewAddressProps } from '../../core/domain/entities/address.entity';
import {
  Customer,
  type NewCustomerProps,
} from '../../core/domain/entities/customer.entity';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../../core/contracts/repositories/customer.repository';
import {
  AddressNotFoundError,
  CustomerNotFoundError,
  DuplicateCustomerEmailError,
} from '../errors/customer.errors';

export type UpdateCustomerInput = {
  fullName?: string;
  email?: string;
};

@Injectable()
export class CustomerApplicationService {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async createCustomer(input: NewCustomerProps): Promise<Customer> {
    const exists = await this.repository.existsByEmail(input.email);
    if (exists) {
      throw new DuplicateCustomerEmailError(input.email);
    }

    const customer = Customer.create(input);
    await this.repository.save(customer);
    return customer;
  }

  async listCustomers(): Promise<Customer[]> {
    return this.repository.findAll();
  }

  async getCustomerById(customerId: string): Promise<Customer> {
    const customer = await this.repository.findById(customerId);
    if (!customer) {
      throw new CustomerNotFoundError(customerId);
    }

    return customer;
  }

  async updateCustomer(
    customerId: string,
    input: UpdateCustomerInput,
  ): Promise<Customer> {
    const customer = await this.getCustomerById(customerId);

    if (input.email) {
      const exists = await this.repository.existsByEmail(
        input.email,
        customerId,
      );
      if (exists) {
        throw new DuplicateCustomerEmailError(input.email);
      }
    }

    customer.updateIdentity(input);
    await this.repository.save(customer);
    return customer;
  }

  async deleteCustomer(customerId: string): Promise<void> {
    await this.getCustomerById(customerId);
    await this.repository.deleteById(customerId);
  }

  async addAddress(
    customerId: string,
    input: NewAddressProps,
  ): Promise<Customer> {
    const customer = await this.getCustomerById(customerId);
    customer.addAddress(input);
    await this.repository.save(customer);
    return customer;
  }

  async updateAddress(
    customerId: string,
    addressId: string,
    input: NewAddressProps,
  ): Promise<Customer> {
    const customer = await this.getCustomerById(customerId);
    const updated = customer.updateAddress(addressId, input);
    if (!updated) {
      throw new AddressNotFoundError(addressId);
    }

    await this.repository.save(customer);
    return customer;
  }

  async removeAddress(customerId: string, addressId: string): Promise<void> {
    const customer = await this.getCustomerById(customerId);
    const removed = customer.removeAddress(addressId);
    if (!removed) {
      throw new AddressNotFoundError(addressId);
    }

    await this.repository.save(customer);
  }
}
