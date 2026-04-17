import { Inject, Injectable } from '@nestjs/common';
import { Customer } from '../../domain/entities/customer.entity';
import { type CreateAddressProps } from '../../domain/entities/address.entity';
import {
  AddressNotFoundError,
  CustomerEmailAlreadyExistsError,
  CustomerNotFoundError,
} from '../errors/customer.errors';
import {
  CUSTOMER_REPOSITORY_PORT,
  type CustomerRepositoryPort,
} from '../ports/outbound/customer-repository.port';
import {
  type CustomerUseCasesPort,
  type UpdateCustomerInput,
} from '../ports/inbound/customer-use-cases.port';

@Injectable()
export class CustomerApplicationService implements CustomerUseCasesPort {
  constructor(
    @Inject(CUSTOMER_REPOSITORY_PORT)
    private readonly customerRepository: CustomerRepositoryPort,
  ) {}

  async createCustomer(input: {
    fullName: string;
    email: string;
    addresses?: CreateAddressProps[];
  }): Promise<Customer> {
    const exists = await this.customerRepository.existsByEmail(input.email);
    if (exists) {
      throw new CustomerEmailAlreadyExistsError(input.email);
    }

    const customer = Customer.create(input);
    await this.customerRepository.save(customer);
    return customer;
  }

  async listCustomers(): Promise<Customer[]> {
    const customers = (await this.customerRepository.findAll()) as Customer[];
    return customers;
  }

  async getCustomerById(customerId: string): Promise<Customer> {
    const customer = (await this.customerRepository.findById(
      customerId,
    )) as Customer | null;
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
      const exists = await this.customerRepository.existsByEmail(
        input.email,
        customerId,
      );
      if (exists) {
        throw new CustomerEmailAlreadyExistsError(input.email);
      }
    }

    customer.updateIdentity(input);
    await this.customerRepository.save(customer);
    return customer;
  }

  async deleteCustomer(customerId: string): Promise<void> {
    await this.getCustomerById(customerId);
    await this.customerRepository.deleteById(customerId);
  }

  async addAddress(
    customerId: string,
    input: CreateAddressProps,
  ): Promise<Customer> {
    const customer = await this.getCustomerById(customerId);
    customer.addAddress(input);
    await this.customerRepository.save(customer);
    return customer;
  }

  async updateAddress(
    customerId: string,
    addressId: string,
    input: CreateAddressProps,
  ): Promise<Customer> {
    const customer = await this.getCustomerById(customerId);
    const updated = customer.updateAddress(addressId, input);
    if (!updated) {
      throw new AddressNotFoundError(addressId);
    }

    await this.customerRepository.save(customer);
    return customer;
  }

  async removeAddress(customerId: string, addressId: string): Promise<void> {
    const customer = await this.getCustomerById(customerId);
    const removed = customer.removeAddress(addressId);
    if (!removed) {
      throw new AddressNotFoundError(addressId);
    }

    await this.customerRepository.save(customer);
  }
}
