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

export type NewCustomerProps = {
  fullName: string;
  email: string;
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

  static create(props: NewCustomerProps): Customer {
    return new Customer({
      id: randomUUID(),
      fullName: props.fullName,
      email: props.email,
      addresses: (props.addresses ?? []).map((address) =>
        Address.create(address),
      ),
    });
  }

  static restore(props: CustomerProps): Customer {
    return new Customer({
      id: props.id,
      fullName: props.fullName,
      email: props.email,
      addresses: props.addresses.map((address) => Address.restore(address)),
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

  addAddress(props: NewAddressProps): Address {
    const address = Address.create(props);
    this.props.addresses.push(address);
    return address;
  }

  updateAddress(addressId: string, props: NewAddressProps): boolean {
    const address = this.props.addresses.find(
      (candidate) => candidate.id === addressId,
    );
    if (!address) {
      return false;
    }

    address.update(props);
    return true;
  }

  removeAddress(addressId: string): boolean {
    const index = this.props.addresses.findIndex(
      (candidate) => candidate.id === addressId,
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

  toPrimitives(): CustomerProps {
    return {
      id: this.props.id,
      fullName: this.props.fullName,
      email: this.props.email,
      addresses: this.props.addresses.map((address) => address.toPrimitives()),
    };
  }
}
