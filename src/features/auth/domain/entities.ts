export type User = {
  id: string;
  email?: string;
  fullname?: string;
  role?: string;
  token?: string;
  isEmailVerified?: boolean;
  isEKYCVerified?: boolean;
  isPhoneVerified?: boolean;
};
