import { Test, TestingModule } from '@nestjs/testing';
import { CustomerCleanController } from './customer-clean.controller';
import { CreateCustomerUseCase } from './application/use-cases/create-customer.use-case';
import { ListCustomersUseCase } from './application/use-cases/list-customers.use-case';
import { GetCustomerByIdUseCase } from './application/use-cases/get-customer-by-id.use-case';
import { UpdateCustomerUseCase } from './application/use-cases/update-customer.use-case';
import { DeleteCustomerUseCase } from './application/use-cases/delete-customer.use-case';
import { AddCustomerAddressUseCase } from './application/use-cases/add-customer-address.use-case';
import { UpdateCustomerAddressUseCase } from './application/use-cases/update-customer-address.use-case';
import { RemoveCustomerAddressUseCase } from './application/use-cases/remove-customer-address.use-case';

describe('CustomerCleanController', () => {
  let customerCleanController: CustomerCleanController;
  const customer = {
    toPrimitives: () => ({
      id: 'cust-clean-1',
      fullName: 'Jane Doe',
      email: 'jane@acme.test',
      addresses: [],
    }),
  };

  const createCustomerUseCase = { execute: jest.fn().mockResolvedValue(customer) };
  const listCustomersUseCase = { execute: jest.fn().mockResolvedValue([customer]) };
  const getCustomerByIdUseCase = { execute: jest.fn().mockResolvedValue(customer) };
  const updateCustomerUseCase = { execute: jest.fn().mockResolvedValue(customer) };
  const deleteCustomerUseCase = { execute: jest.fn().mockResolvedValue(undefined) };
  const addCustomerAddressUseCase = { execute: jest.fn().mockResolvedValue(customer) };
  const updateCustomerAddressUseCase = { execute: jest.fn().mockResolvedValue(customer) };
  const removeCustomerAddressUseCase = {
    execute: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CustomerCleanController],
      providers: [
        { provide: CreateCustomerUseCase, useValue: createCustomerUseCase },
        { provide: ListCustomersUseCase, useValue: listCustomersUseCase },
        { provide: GetCustomerByIdUseCase, useValue: getCustomerByIdUseCase },
        { provide: UpdateCustomerUseCase, useValue: updateCustomerUseCase },
        { provide: DeleteCustomerUseCase, useValue: deleteCustomerUseCase },
        { provide: AddCustomerAddressUseCase, useValue: addCustomerAddressUseCase },
        {
          provide: UpdateCustomerAddressUseCase,
          useValue: updateCustomerAddressUseCase,
        },
        {
          provide: RemoveCustomerAddressUseCase,
          useValue: removeCustomerAddressUseCase,
        },
      ],
    }).compile();

    customerCleanController = app.get<CustomerCleanController>(CustomerCleanController);
  });

  it('should list customers', async () => {
    const result = await customerCleanController.listCustomers();
    expect(result).toEqual([
      {
        id: 'cust-clean-1',
        fullName: 'Jane Doe',
        email: 'jane@acme.test',
        addresses: [],
      },
    ]);
  });
});
