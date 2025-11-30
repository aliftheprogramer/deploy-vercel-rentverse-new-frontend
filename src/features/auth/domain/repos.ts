import type { User } from './entities';

export interface AuthRepository {
  findByEmail(email: string): Promise<User | undefined>;
  findById(id: string): Promise<User | undefined>;
  setVerified(id: string, field: 'isEmailVerified' | 'isEKYCVerified' | 'isPhoneVerified', value?: boolean): Promise<boolean>;
}
