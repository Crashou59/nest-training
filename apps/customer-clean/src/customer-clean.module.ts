import { Module } from '@nestjs/common';
import { CustomerCleanController } from './customer-clean.controller';
import { CreateCustomerUseCase } from './application/use-cases/create-customer.use-case';
import { ListCustomersUseCase } from './application/use-cases/list-customers.use-case';
import { GetCustomerByIdUseCase } from './application/use-cases/get-customer-by-id.use-case';
import { UpdateCustomerUseCase } from './application/use-cases/update-customer.use-case';
import { DeleteCustomerUseCase } from './application/use-cases/delete-customer.use-case';
import { AddCustomerAddressUseCase } from './application/use-cases/add-customer-address.use-case';
import { UpdateCustomerAddressUseCase } from './application/use-cases/update-customer-address.use-case';
import { RemoveCustomerAddressUseCase } from './application/use-cases/remove-customer-address.use-case';
import { InMemoryCustomerRepository } from './infrastructure/persistence/in-memory-customer.repository';
import { CUSTOMER_REPOSITORY } from './application/interfaces/customer-repository.interface';

@Module({
  imports: [],
  controllers: [CustomerCleanController],
  providers: [
    CreateCustomerUseCase,
    ListCustomersUseCase,
    GetCustomerByIdUseCase,
    UpdateCustomerUseCase,
    DeleteCustomerUseCase,
    AddCustomerAddressUseCase,
    UpdateCustomerAddressUseCase,
    RemoveCustomerAddressUseCase,
    InMemoryCustomerRepository,
    {
      provide: CUSTOMER_REPOSITORY,
      useExisting: InMemoryCustomerRepository,
    },
  ],
})
export class CustomerCleanModule {}
