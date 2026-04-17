import {
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  CUSTOMER_USE_CASES_PORT,
  type CustomerUseCasesPort,
} from './application/ports/inbound/customer-use-cases.port';
import { CreateCustomerDto } from './adapters/inbound/http/dto/create-customer.dto';
import { UpdateCustomerDto } from './adapters/inbound/http/dto/update-customer.dto';
import { AddressDto } from './adapters/inbound/http/dto/address.dto';
import {
  CustomerPresenter,
  type CustomerHttpResponse,
} from './adapters/inbound/http/presenters/customer.presenter';
import {
  AddressNotFoundError,
  CustomerEmailAlreadyExistsError,
  CustomerNotFoundError,
} from './application/errors/customer.errors';

@Controller('customers')
export class CustomerHexaController {
  constructor(
    @Inject(CUSTOMER_USE_CASES_PORT)
    private readonly customerUseCases: CustomerUseCasesPort,
  ) {}

  @Post()
  async createCustomer(
    @Body() payload: CreateCustomerDto,
  ): Promise<CustomerHttpResponse> {
    try {
      const customer = await this.customerUseCases.createCustomer(payload);
      return CustomerPresenter.toHttp(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Get()
  async listCustomers(): Promise<CustomerHttpResponse[]> {
    const customers = await this.customerUseCases.listCustomers();
    return customers.map((customer) => CustomerPresenter.toHttp(customer));
  }

  @Get(':id')
  async getCustomerById(@Param('id') customerId: string): Promise<CustomerHttpResponse> {
    try {
      const customer = await this.customerUseCases.getCustomerById(customerId);
      return CustomerPresenter.toHttp(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Patch(':id')
  async updateCustomer(
    @Param('id') customerId: string,
    @Body() payload: UpdateCustomerDto,
  ): Promise<CustomerHttpResponse> {
    try {
      const customer = await this.customerUseCases.updateCustomer(customerId, payload);
      return CustomerPresenter.toHttp(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCustomer(@Param('id') customerId: string): Promise<void> {
    try {
      await this.customerUseCases.deleteCustomer(customerId);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Post(':id/addresses')
  async addAddress(
    @Param('id') customerId: string,
    @Body() payload: AddressDto,
  ): Promise<CustomerHttpResponse> {
    try {
      const customer = await this.customerUseCases.addAddress(customerId, payload);
      return CustomerPresenter.toHttp(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Patch(':id/addresses/:addressId')
  async updateAddress(
    @Param('id') customerId: string,
    @Param('addressId') addressId: string,
    @Body() payload: AddressDto,
  ): Promise<CustomerHttpResponse> {
    try {
      const customer = await this.customerUseCases.updateAddress(
        customerId,
        addressId,
        payload,
      );
      return CustomerPresenter.toHttp(customer);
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
      await this.customerUseCases.removeAddress(customerId, addressId);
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

    if (error instanceof CustomerEmailAlreadyExistsError) {
      throw new ConflictException(error.message);
    }

    throw error;
  }
}
