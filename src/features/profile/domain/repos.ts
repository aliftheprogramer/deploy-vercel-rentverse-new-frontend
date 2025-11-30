import type { ProfileUser, VerificationField } from './entities';

export interface ProfileRepository {
	findByEmail(email: string | undefined): Promise<ProfileUser | undefined>;
	findById(id: string | undefined): Promise<ProfileUser | undefined>;
	isVerified(id: string | undefined, field: VerificationField): Promise<boolean>;
	setVerified(id: string | undefined, field: VerificationField, value?: boolean): Promise<boolean>;
	getDummyTokenForUser(id: string | undefined): Promise<string>;
}

// No default export — this file declares the repository contract (types only).
