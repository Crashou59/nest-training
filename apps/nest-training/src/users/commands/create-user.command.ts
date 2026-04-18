export class CreateUserCommand {
  constructor(
    readonly name: string,
    readonly email: string,
    readonly age: number,
    readonly role: string,
    readonly password: string,
  ) {}
}
