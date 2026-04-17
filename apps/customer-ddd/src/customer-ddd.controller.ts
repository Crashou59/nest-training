import {
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateCustomerUseCase } from './application/use-cases/create-customer.use-case';
import { ListCustomersUseCase } from './application/use-cases/list-customers.use-case';
import { GetCustomerByIdUseCase } from './application/use-cases/get-customer-by-id.use-case';
import { UpdateCustomerUseCase } from './application/use-cases/update-customer.use-case';
import { DeleteCustomerUseCase } from './application/use-cases/delete-customer.use-case';
import { AddCustomerAddressUseCase } from './application/use-cases/add-customer-address.use-case';
import { RemoveCustomerAddressUseCase } from './application/use-cases/remove-customer-address.use-case';
import { UpdateCustomerAddressUseCase } from './application/use-cases/update-customer-address.use-case';
import { CreateCustomerDto } from './presentation/dto/create-customer.dto';
import { UpdateCustomerDto } from './presentation/dto/update-customer.dto';
import { AddressDto } from './presentation/dto/address.dto';
import {
  AddressNotFoundError,
  CustomerNotFoundError,
  DuplicateCustomerEmailError,
} from './application/errors/application.errors';
import {
  CustomerPresenter,
  type CustomerResponse,
} from './presentation/mappers/customer.presenter';

@Controller('customers')
export class CustomerDddController {
  constructor(
    private readonly createCustomerUseCase: CreateCustomerUseCase,
    private readonly listCustomersUseCase: ListCustomersUseCase,
    private readonly getCustomerByIdUseCase: GetCustomerByIdUseCase,
    private readonly updateCustomerUseCase: UpdateCustomerUseCase,
    private readonly deleteCustomerUseCase: DeleteCustomerUseCase,
    private readonly addCustomerAddressUseCase: AddCustomerAddressUseCase,
    private readonly updateCustomerAddressUseCase: UpdateCustomerAddressUseCase,
    private readonly removeCustomerAddressUseCase: RemoveCustomerAddressUseCase,
  ) {}

  @Post()
  async createCustomer(
    @Body() payload: CreateCustomerDto,
  ): Promise<CustomerResponse> {
    try {
      const created = await this.createCustomerUseCase.execute(payload);
      return CustomerPresenter.toResponse(created);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Get()
  async listCustomers(): Promise<CustomerResponse[]> {
    const customers = await this.listCustomersUseCase.execute();
    return customers.map((customer) => CustomerPresenter.toResponse(customer));
  }

  @Get(':id')
  async getCustomerById(@Param('id') customerId: string): Promise<CustomerResponse> {
    try {
      const customer = await this.getCustomerByIdUseCase.execute(customerId);
      return CustomerPresenter.toResponse(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Patch(':id')
  async updateCustomer(
    @Param('id') customerId: string,
    @Body() payload: UpdateCustomerDto,
  ): Promise<CustomerResponse> {
    try {
      const customer = await this.updateCustomerUseCase.execute(customerId, payload);
      return CustomerPresenter.toResponse(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCustomer(@Param('id') customerId: string): Promise<void> {
    try {
      await this.deleteCustomerUseCase.execute(customerId);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Post(':id/addresses')
  async addAddress(
    @Param('id') customerId: string,
    @Body() payload: AddressDto,
  ): Promise<CustomerResponse> {
    try {
      const customer = await this.addCustomerAddressUseCase.execute(customerId, payload);
      return CustomerPresenter.toResponse(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Patch(':id/addresses/:addressId')
  async updateAddress(
    @Param('id') customerId: string,
    @Param('addressId') addressId: string,
    @Body() payload: AddressDto,
  ): Promise<CustomerResponse> {
    try {
      const customer = await this.updateCustomerAddressUseCase.execute(
        customerId,
        addressId,
        payload,
      );
      return CustomerPresenter.toResponse(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Delete(':id/addresses/:addressId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeAddress(
    @Param('id') customerId: string,
    @Param('addressId') addressId: string,
  ): Promise<void> {
    try {
      await this.removeCustomerAddressUseCase.execute(customerId, addressId);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  private handleError(error: unknown): never {
    if (error instanceof CustomerNotFoundError) {
      throw new NotFoundException(error.message);
    }

    if (error instanceof AddressNotFoundError) {
      throw new NotFoundException(error.message);
    }

    if (error instanceof DuplicateCustomerEmailError) {
      throw new ConflictException(error.message);
    }

    throw error;
  }
}
