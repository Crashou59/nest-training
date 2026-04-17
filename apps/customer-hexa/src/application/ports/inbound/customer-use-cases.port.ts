import { Customer } from '../../../domain/entities/customer.entity';
import { CreateAddressProps } from '../../../domain/entities/address.entity';

export const CUSTOMER_USE_CASES_PORT = Symbol('CUSTOMER_USE_CASES_PORT');

export type UpdateCustomerInput = {
  fullName?: string;
  email?: string;
};

export interface CustomerUseCasesPort {
  createCustomer(input: {
    fullName: string;
    email: string;
    addresses?: CreateAddressProps[];
  }): Promise<Customer>;
  listCustomers(): Promise<Customer[]>;
  getCustomerById(customerId: string): Promise<Customer>;
  updateCustomer(
    customerId: string,
    input: UpdateCustomerInput,
  ): Promise<Customer>;
  deleteCustomer(customerId: string): Promise<void>;
  addAddress(customerId: string, input: CreateAddressProps): Promise<Customer>;
  updateAddress(
    customerId: string,
    addressId: string,
    input: CreateAddressProps,
  ): Promise<Customer>;
  removeAddress(customerId: string, addressId: string): Promise<void>;
}
