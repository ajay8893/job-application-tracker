import { JobApplicationInput } from '@/lib/validation';

export type CreateJobState = {
	errors?: Partial<Record<keyof JobApplicationInput, string[]>>;
	message?: string;
	success?: boolean;
};
