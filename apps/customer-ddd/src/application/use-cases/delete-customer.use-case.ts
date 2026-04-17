import { Inject, Injectable } from '@nestjs/common';
import {
  CUSTOMER_REPOSITORY,
  type CustomerRepository,
} from '../../domain/repositories/customer.repository';
import { CustomerNotFoundError } from '../errors/application.errors';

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
