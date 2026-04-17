import { randomUUID } from 'crypto';

export type AddressProps = {
  id: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
};

export type NewAddressProps = Omit<AddressProps, 'id'>;

export class Address {
  private constructor(private readonly props: AddressProps) {}

  static createNew(props: NewAddressProps): Address {
    return new Address({
      id: randomUUID(),
      ...props,
    });
  }

  static fromPrimitives(props: AddressProps): Address {
    return new Address(props);
  }

  update(props: NewAddressProps): void {
    this.props.street = props.street;
    this.props.city = props.city;
    this.props.postalCode = props.postalCode;
    this.props.country = props.country;
  }

  get id(): string {
    return this.props.id;
  }

  toPrimitives(): AddressProps {
    return { ...this.props };
  }
}
