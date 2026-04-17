import { Test, TestingModule } from '@nestjs/testing';
import { CustomerOnionController } from './customer-onion.controller';
import { CustomerApplicationService } from './application/services/customer-application.service';

describe('CustomerOnionController', () => {
  let customerOnionController: CustomerOnionController;
  const customer = {
    toPrimitives: () => ({
      id: 'cust-onion-1',
      fullName: 'Jane Doe',
      email: 'jane@acme.test',
      addresses: [],
    }),
  };

  const customerApplicationService = {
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
      controllers: [CustomerOnionController],
      providers: [
        {
          provide: CustomerApplicationService,
          useValue: customerApplicationService,
        },
      ],
    }).compile();

    customerOnionController = app.get<CustomerOnionController>(CustomerOnionController);
  });

  it('should list customers', async () => {
    const result = await customerOnionController.listCustomers();
    expect(result).toEqual([
      {
        id: 'cust-onion-1',
        fullName: 'Jane Doe',
        email: 'jane@acme.test',
        addresses: [],
      },
    ]);
  });
});
