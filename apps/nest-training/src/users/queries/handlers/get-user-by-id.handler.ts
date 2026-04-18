import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { GetUserByIdQuery } from '../get-user-by-id.query';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../repository/user.repository.interface';
import { fromUserToUserDTO } from '../../mapper/user.mapper';
import { UserDTO } from '../../dto/user.dto';
import { OrderClientService } from '../../services/order-client.service';

@QueryHandler(GetUserByIdQuery)
export class GetUserByIdQueryHandler
  implements IQueryHandler<GetUserByIdQuery>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    private readonly orderClientService: OrderClientService,
  ) {}

  async execute(query: GetUserByIdQuery): Promise<UserDTO> {
    const user = await this.userRepository.findById(query.id);

    if (!user) {
      throw new NotFoundException(`User with id ${query.id} not found`);
    }

    const userDTO = fromUserToUserDTO(user);
    const orders = await this.orderClientService.getOrdersByUserId(query.id);

    return { ...userDTO, orders };
  }
}
