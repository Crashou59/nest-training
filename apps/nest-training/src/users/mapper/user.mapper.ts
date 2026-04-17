import { CreateUserDTO, UserDTO } from '../dto/user.dto';
import { User } from '../entities/user.entity';

export function fromUserToUserDTO(user: User): UserDTO {
  return {
    id: user.id,
    name: user.name,
    age: user.age,
    email: user.email,
    role: user.role,
  };
}

export function fromCreateUserDTOToUser(createUserDTO: CreateUserDTO): User {
  return {
    id: crypto.randomUUID(),
    password: createUserDTO.password, // TODO => Nous gérerons le mot de passe un peu plus tard
    name: createUserDTO.name,
    age: createUserDTO.age,
    email: createUserDTO.email,
    role: createUserDTO.role,
  };
}
