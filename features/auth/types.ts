import { SignUpSchema } from '@/lib/validation';
import { z } from 'zod';

export type AuthState = {
	errors?: Partial<Record<keyof z.infer<typeof SignUpSchema>, string[]>>;
	message?: string;
	success?: boolean;
};
