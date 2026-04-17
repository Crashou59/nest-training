import { Inject, Injectable } from '@nestjs/common';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../interfaces/customer-repository.interface';
import { CustomerNotFoundError } from '../errors/customer.errors';

@Injectable()
export class DeleteCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepository,
  ) {}

  async execute(customerId: string): Promise<void> {
    const customer = await this.repository.findById(customerId);
    if (!customer) {
      throw new CustomerNotFoundError(customerId);
    }

    await this.repository.deleteById(customerId);
  }
}