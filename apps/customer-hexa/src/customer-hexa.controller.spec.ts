import { Test, TestingModule } from '@nestjs/testing';
import { CustomerHexaController } from './customer-hexa.controller';
import {
  CUSTOMER_USE_CASES_PORT,
  type CustomerUseCasesPort,
} from './application/ports/inbound/customer-use-cases.port';

describe('CustomerHexaController', () => {
  let customerHexaController: CustomerHexaController;
  const customer = {
    toPrimitives: () => ({
      id: 'cust-hex-1',
      fullName: 'Jane Doe',
      email: 'jane@acme.test',
      addresses: [],
    }),
  };

  const customerUseCases: CustomerUseCasesPort = {
    createCustomer: jest.fn().mockResolvedValue(customer),
    listCustomers: jest.fn().mockResolvedValue([customer]),
    getCustomerById: jest.fn().mockResolvedValue(customer),
    updateCustomer: jest.fn().mockResolvedValue(customer),
    deleteCustomer: jest.fn().mockResolvedValue(undefined),
    addAddress: jest.fn().mockResolvedValue(customer),
    updateAddress: jest.fn().mockResolvedValue(customer),
    removeAddress: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CustomerHexaController],
      providers: [
        {
          provide: CUSTOMER_USE_CASES_PORT,
          useValue: customerUseCases,
        },
      ],
    }).compile();

    customerHexaController = app.get<CustomerHexaController>(CustomerHexaController);
  });

  it('should list customers', async () => {
    const result = await customerHexaController.listCustomers();
    expect(result).toEqual([
      {
        id: 'cust-hex-1',
        fullName: 'Jane Doe',
        email: 'jane@acme.test',
        addresses: [],
      },
    ]);
  });
});
