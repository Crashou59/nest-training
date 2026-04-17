import { randomUUID } from 'crypto';
import {
  Address,
  type AddressProps,
  type NewAddressProps,
} from './address.entity';

export type CustomerProps = {
  id: string;
  fullName: string;
  email: string;
  addresses: AddressProps[];
};

export type NewCustomerProps = Omit<CustomerProps, 'id' | 'addresses'> & {
  addresses?: NewAddressProps[];
};

export class Customer {
  private constructor(
    private readonly props: {
      id: string;
      fullName: string;
      email: string;
      addresses: Address[];
    },
  ) {}

  static createNew(props: NewCustomerProps): Customer {
    return new Customer({
      id: randomUUID(),
      fullName: props.fullName,
      email: props.email,
      addresses: (props.addresses ?? []).map((address) =>
        Address.createNew(address),
      ),
    });
  }

  static fromPrimitives(props: CustomerProps): Customer {
    return new Customer({
      id: props.id,
      fullName: props.fullName,
      email: props.email,
      addresses: props.addresses.map((address) =>
        Address.fromPrimitives(address),
      ),
    });
  }

  updateIdentity(props: { fullName?: string; email?: string }): void {
    if (props.fullName !== undefined) {
      this.props.fullName = props.fullName;
    }

    if (props.email !== undefined) {
      this.props.email = props.email;
    }
  }

  addAddress(address: NewAddressProps): Address {
    const created = Address.createNew(address);
    this.props.addresses.push(created);
    return created;
  }

  updateAddress(addressId: string, props: NewAddressProps): boolean {
    const existing = this.props.addresses.find(
      (address) => address.id === addressId,
    );
    if (!existing) {
      return false;
    }

    existing.update(props);
    return true;
  }

  removeAddress(addressId: string): boolean {
    const index = this.props.addresses.findIndex(
      (address) => address.id === addressId,
    );
    if (index < 0) {
      return false;
    }

    this.props.addresses.splice(index, 1);
    return true;
  }

  get id(): string {
    return this.props.id;
  }

  get email(): string {
    return this.props.email;
  }

  toPrimitives(): CustomerProps {
    return {
      id: this.props.id,
      fullName: this.props.fullName,
      email: this.props.email,
      addresses: this.props.addresses.map((address) => address.toPrimitives()),
    };
  }
}
