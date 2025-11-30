import dummy from '../../../../data/DummyAuthToken.json';

type Role = 'tenant' | 'owner' | 'admin';

interface UserRecord {
  id: string;
  email: string;
  password: string;
  role: Role | string;
  token: string;
  fullname?: string;
}

// Type for the JSON seed file to avoid `any` casts
interface DummyAuthFile {
  users: UserRecord[];
}

// Make an in-memory copy we can mutate during runtime (register)
const seedUsers: UserRecord[] = ((dummy as unknown) as DummyAuthFile).users ?? [];
const users: UserRecord[] = seedUsers.slice();

export const mockAuth = {
  login: async (email: string, password: string) => {
    // simulate network delay
    await new Promise((r) => setTimeout(r, 400));
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    return { token: user.token, role: user.role, id: user.id, fullname: user.fullname };
  },

  register: async (payload: { email: string; password: string; fullname?: string; role?: Role | string }) => {
    await new Promise((r) => setTimeout(r, 500));
    const exists = users.some(u => u.email.toLowerCase() === payload.email.toLowerCase());
    if (exists) throw new Error('Email already registered');
    const newUser: UserRecord = {
      id: `user-${Date.now()}`,
      email: payload.email,
      password: payload.password,
      role: payload.role || 'tenant',
      token: `token-${Math.random().toString(36).slice(2,10)}`,
      fullname: payload.fullname || '',
    };
    users.push(newUser);
    return { token: newUser.token, role: newUser.role, id: newUser.id, fullname: newUser.fullname };
  }
};

export default mockAuth;
