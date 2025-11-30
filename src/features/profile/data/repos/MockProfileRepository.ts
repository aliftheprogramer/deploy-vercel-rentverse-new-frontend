import type { ProfileRepository } from '../../domain/repos';
import type { ProfileUser, VerificationField } from '../../domain/entities';
import mockUsers from '../api/mockUsers';

const MockProfileRepository: ProfileRepository = {
	async findByEmail(email: string | undefined) {
		return Promise.resolve(mockUsers.findUserByEmail(email) as ProfileUser | undefined);
	},

	async findById(id: string | undefined) {
		return Promise.resolve(mockUsers.findUserById(id) as ProfileUser | undefined);
	},

	async isVerified(id: string | undefined, field: VerificationField) {
		return Promise.resolve(mockUsers.isVerified(id, field));
	},

	async setVerified(id: string | undefined, field: VerificationField, value = true) {
		return Promise.resolve(mockUsers.setVerified(id, field, value));
	},

	async getDummyTokenForUser(id: string | undefined) {
		return Promise.resolve(mockUsers.getDummyTokenForUser(id));
	},
};

export default MockProfileRepository;
