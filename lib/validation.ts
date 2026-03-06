import { z } from 'zod';

export const SignUpSchema = z.object({
	name: z.string().min(2, 'Name must be at least 2 characters'),
	email: z
		.string()
		.trim()
		.email('Please enter a valid email address')
		.lowercase(),
	password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const SingInSchema = SignUpSchema.omit({ name: true });

export const jobApplicationSchema = z.object({
	company: z.string().min(2, 'Company Name must be at least 2 characters'),
	position: z.string().min(2, 'Position must be at least 2 characters'),
	location: z
		.string()
		.min(2, 'Location must be at least 2 characters')
		.optional(),
	columnId: z.string(),
	boardId: z.string(),
	salary: z.coerce
		.number()
		.min(0, 'Salary must be a positive number')
		.optional(),
	jobUrl: z.string().url().optional(),
	tags: z
		.string()
		.transform((val) =>
			val
				.split(',')
				.map((tag) => tag.trim())
				.filter((tag) => tag !== ''),
		)
		.optional(),
	description: z.string().optional(),
	notes: z.string().optional(),
});

export type JobApplicationInput = z.infer<typeof jobApplicationSchema>;
