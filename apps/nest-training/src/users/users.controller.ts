import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateUserDTO, UserDTO } from './dto/user.dto';
import { CreateUserCommand } from './commands/create-user.command';
import { GetAllUsersQuery } from './queries/get-all-users.query';
import { GetUserByIdQuery } from './queries/get-user-by-id.query';

@Controller('users')
export class UsersController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  async findAll(): Promise<UserDTO[]> {
    return this.queryBus.execute(new GetAllUsersQuery());
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserDTO> {
    return this.queryBus.execute(new GetUserByIdQuery(id));
  }

  @Post()
  @UsePipes(ValidationPipe)
  async create(@Body() newUser: CreateUserDTO): Promise<UserDTO> {
    return this.commandBus.execute(
      new CreateUserCommand(
        newUser.name,
        newUser.email,
        newUser.age,
        newUser.role,
        newUser.password,
      ),
    );
  }
}
