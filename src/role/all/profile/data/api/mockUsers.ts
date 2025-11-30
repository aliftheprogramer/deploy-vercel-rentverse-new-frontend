import dummy from '../../../../../data/DummyAuthToken.json';

type User = {
  id: string;
  email?: string;
  fullname?: string;
  role?: string;
  token?: string;
  isEmailVerified?: boolean;
  isEKYCVerified?: boolean;
  isPhoneVerified?: boolean;
};

type DummyData = { users?: User[] };

const USERS: User[] = (dummy as unknown as DummyData).users || [];

const makeKey = (userId: string, field: string) => `mockUser:${userId}:${field}`;

export function findUserByEmail(email: string | undefined): User | undefined {
  if (!email) return undefined;
  return USERS.find(u => (u.email || '').toLowerCase() === email.toLowerCase());
}

export function findUserById(userId?: string): User | undefined {
  if (!userId) return undefined;
  return USERS.find(u => u.id === userId);
}

export function isVerified(userId: string | undefined, field: 'isEmailVerified' | 'isEKYCVerified' | 'isPhoneVerified'): boolean {
  if (!userId) return false;
  const key = makeKey(userId, field);
  const stored = localStorage.getItem(key);
  if (stored !== null) return stored === 'true';
  const user = findUserById(userId);
  return !!(user && (user as User)[field]);
}

export function setVerified(userId: string | undefined, field: 'isEmailVerified' | 'isEKYCVerified' | 'isPhoneVerified', value = true) {
  if (!userId) return false;
  const key = makeKey(userId, field);
  localStorage.setItem(key, value ? 'true' : 'false');
  return true;
}

export function getDummyTokenForUser(userId?: string) {
  const user = findUserById(userId || '');
  // if user's token exists, return its trailing digits (best-effort), otherwise return default
  if (user && user.token) {
    const t = user.token.replace(/[^0-9]/g, '');
    if (t.length >= 6) return t.slice(-6);
  }
  return '123456';
}

export default {
  findUserByEmail,
  findUserById,
  isVerified,
  setVerified,
  getDummyTokenForUser,
};
