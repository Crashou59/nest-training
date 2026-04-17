export class CustomerNotFoundError extends Error {
  constructor(customerId: string) {
    super(`Customer with id ${customerId} was not found.`);
  }
}

export class CustomerEmailAlreadyExistsError extends Error {
  constructor(email: string) {
    super(`Customer email ${email} already exists.`);
  }
}

export class AddressNotFoundError extends Error {
  constructor(addressId: string) {
    super(`Address with id ${addressId} was not found.`);
  }
}
