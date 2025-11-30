import type { AuthRepository } from '../../domain/repos';
import type { User } from '../../domain/entities';
import mockUsers from '../../../../role/all/profile/data/api/mockUsers';

const MockAuthRepository: AuthRepository = {
  async findByEmail(email: string) {
    return mockUsers.findUserByEmail(email) as unknown as User | undefined;
  },
  async findById(id: string) {
    return mockUsers.findUserById(id) as unknown as User | undefined;
  },
  async setVerified(id: string, field: 'isEmailVerified' | 'isEKYCVerified' | 'isPhoneVerified', value = true) {
    return mockUsers.setVerified(id, field, value);
  },
};

export default MockAuthRepository;
