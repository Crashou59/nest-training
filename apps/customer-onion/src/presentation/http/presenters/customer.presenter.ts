import { Customer } from '../../../core/domain/entities/customer.entity';

export type CustomerHttpResponse = {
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
  static toHttp(customer: Customer): CustomerHttpResponse {
    return customer.toPrimitives();
  }
}
