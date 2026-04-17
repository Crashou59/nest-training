import { Module } from '@nestjs/common';
import { CustomerHexaController } from './customer-hexa.controller';
import { CustomerApplicationService } from './application/services/customer-application.service';
import { CUSTOMER_USE_CASES_PORT } from './application/ports/inbound/customer-use-cases.port';
import { CUSTOMER_REPOSITORY_PORT } from './application/ports/outbound/customer-repository.port';
import { InMemoryCustomerRepository } from './adapters/outbound/persistence/in-memory-customer.repository';

@Module({
  imports: [],
  controllers: [CustomerHexaController],
  providers: [
    CustomerApplicationService,
    InMemoryCustomerRepository,
    {
      provide: CUSTOMER_USE_CASES_PORT,
      useExisting: CustomerApplicationService,
    },
    {
      provide: CUSTOMER_REPOSITORY_PORT,
      useExisting: InMemoryCustomerRepository,
    },
  ],
})
export class CustomerHexaModule {}
