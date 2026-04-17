export enum UserRole {
  ADMIN = 'admin',
  VIEWER = 'VIEWER',
}

export class User {
  id: string;
  name: string;
  age: number;
  email: string;
  password: string;
  role: UserRole;
}
