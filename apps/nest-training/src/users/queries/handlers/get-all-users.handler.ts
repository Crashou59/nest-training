import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetAllUsersQuery } from '../get-all-users.query';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../repository/user.repository.interface';
import { fromUserToUserDTO } from '../../mapper/user.mapper';
import { UserDTO } from '../../dto/user.dto';
import { OrderClientService } from '../../services/order-client.service';

@QueryHandler(GetAllUsersQuery)
export class GetAllUsersQueryHandler
  implements IQueryHandler<GetAllUsersQuery>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    private readonly orderClientService: OrderClientService,
  ) {}

  async execute(): Promise<UserDTO[]> {
    const users = await this.userRepository.findAll();
    const userDTOs = users.map((user) => fromUserToUserDTO(user));

    return Promise.all(
      userDTOs.map(async (userDTO) => {
        const orders = await this.orderClientService.getOrdersByUserId(
          userDTO.id,
        );
        return { ...userDTO, orders };
      }),
    );
  }
}
