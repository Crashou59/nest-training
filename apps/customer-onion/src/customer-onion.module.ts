import { Module } from '@nestjs/common';
import { CustomerOnionController } from './customer-onion.controller';
import { CustomerApplicationService } from './application/services/customer-application.service';
import { InMemoryCustomerRepository } from './infrastructure/persistence/in-memory-customer.repository';
import { CUSTOMER_REPOSITORY } from './core/contracts/repositories/customer.repository';

@Module({
  imports: [],
  controllers: [CustomerOnionController],
  providers: [
    CustomerApplicationService,
    InMemoryCustomerRepository,
    {
      provide: CUSTOMER_REPOSITORY,
      useExisting: InMemoryCustomerRepository,
    },
  ],
})
export class CustomerOnionModule {}
