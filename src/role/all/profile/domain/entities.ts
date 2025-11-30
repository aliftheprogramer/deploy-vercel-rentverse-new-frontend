export type ProfileUser = {
	id: string;
	email?: string;
	fullname?: string;
	role?: string;
	token?: string;
	isEmailVerified?: boolean;
	isEKYCVerified?: boolean;
	isPhoneVerified?: boolean;
};

export type VerificationField = 'isEmailVerified' | 'isEKYCVerified' | 'isPhoneVerified';

// Note: no default export because this file only exports types.
