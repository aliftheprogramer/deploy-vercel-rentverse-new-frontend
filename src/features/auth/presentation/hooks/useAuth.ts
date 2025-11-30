import { useCallback } from 'react';
import MockAuthRepository from '../../data/repos/MockAuthRepository';
import type { User } from '../../domain/entities';

export function useAuth() {
  const findByEmail = useCallback(async (email: string): Promise<User | undefined> => {
    return MockAuthRepository.findByEmail(email);
  }, []);

  const findById = useCallback(async (id: string): Promise<User | undefined> => {
    return MockAuthRepository.findById(id);
  }, []);

  const setVerified = useCallback(async (id: string, field: 'isEmailVerified' | 'isEKYCVerified' | 'isPhoneVerified') => {
    return MockAuthRepository.setVerified(id, field, true);
  }, []);

  return { findByEmail, findById, setVerified };
}

export default useAuth;
