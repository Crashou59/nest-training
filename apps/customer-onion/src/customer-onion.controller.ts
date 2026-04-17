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
import { CustomerApplicationService } from './application/services/customer-application.service';
import { CreateCustomerDto } from './presentation/http/dto/create-customer.dto';
import { UpdateCustomerDto } from './presentation/http/dto/update-customer.dto';
import { AddressDto } from './presentation/http/dto/address.dto';
import {
  CustomerPresenter,
  type CustomerHttpResponse,
} from './presentation/http/presenters/customer.presenter';
import {
  AddressNotFoundError,
  CustomerNotFoundError,
  DuplicateCustomerEmailError,
} from './application/errors/customer.errors';

@Controller('customers')
export class CustomerOnionController {
  constructor(
    private readonly customerApplicationService: CustomerApplicationService,
  ) {}

  @Post()
  async createCustomer(
    @Body() payload: CreateCustomerDto,
  ): Promise<CustomerHttpResponse> {
    try {
      const customer = await this.customerApplicationService.createCustomer(payload);
      return CustomerPresenter.toHttp(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Get()
  async listCustomers(): Promise<CustomerHttpResponse[]> {
    const customers = await this.customerApplicationService.listCustomers();
    return customers.map((customer) => CustomerPresenter.toHttp(customer));
  }

  @Get(':id')
  async getCustomerById(@Param('id') customerId: string): Promise<CustomerHttpResponse> {
    try {
      const customer = await this.customerApplicationService.getCustomerById(customerId);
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
      const customer = await this.customerApplicationService.updateCustomer(
        customerId,
        payload,
      );
      return CustomerPresenter.toHttp(customer);
    } catch (error: unknown) {
      this.handleError(error);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCustomer(@Param('id') customerId: string): Promise<void> {
    try {
      await this.customerApplicationService.deleteCustomer(customerId);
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
      const customer = await this.customerApplicationService.addAddress(
        customerId,
        payload,
      );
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
      const customer = await this.customerApplicationService.updateAddress(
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
      await this.customerApplicationService.removeAddress(customerId, addressId);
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
