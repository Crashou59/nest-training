import { Customer } from '../../domain/entities/customer.entity';

export type CustomerResponse = {
  id: string;
  fullName: string;
  email: string;
  addresses: {
    id: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  }[];
};

export class CustomerPresenter {
  static toResponse(customer: Customer): CustomerResponse {
    return customer.toPrimitives();
  }
}
