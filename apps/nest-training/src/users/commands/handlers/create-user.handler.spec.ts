import * as bcrypt from 'bcrypt';
import { CreateUserCommandHandler } from './create-user.handler';
import { CreateUserCommand } from '../create-user.command';
import { IUserRepository } from '../../repository/user.repository.interface';
import { UserRole } from '../../entities/user.entity';

describe('CreateUserCommandHandler', () => {
  let handler: CreateUserCommandHandler;
  let savedUser: Record<string, unknown> | null = null;

  const mockUserRepository: IUserRepository = {
    findAll: jest.fn(),
    findById: jest.fn(),
    save: jest.fn().mockImplementation((user) => {
      savedUser = user;
      return Promise.resolve(user);
    }),
  };

  const mockEmailQueue = {
    add: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(() => {
    savedUser = null;
    jest.clearAllMocks();
    handler = new CreateUserCommandHandler(
      mockUserRepository,
      mockEmailQueue as never,
    );
  });

  const validCommand = new CreateUserCommand(
    'Alice Martin',
    'alice@example.com',
    28,
    UserRole.VIEWER,
    'plaintextpassword',
  );

  it("ne doit pas stocker le mot de passe en clair dans l'entité persistée", async () => {
    await handler.execute(validCommand);

    expect(savedUser).not.toBeNull();
    expect(savedUser!['password']).not.toBe('plaintextpassword');
  });

  it('doit stocker un hash bcrypt valide', async () => {
    await handler.execute(validCommand);

    const isValidHash = await bcrypt.compare(
      'plaintextpassword',
      savedUser!['password'] as string,
    );
    expect(isValidHash).toBe(true);
  });

  it('ne doit pas inclure le mot de passe dans le retour de la création', async () => {
    const result = await handler.execute(validCommand);

    expect(result).not.toHaveProperty('password');
  });
});
