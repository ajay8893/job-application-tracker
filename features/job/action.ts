'use server';

import dbConnect from '@/lib/db';
import { getCurrentUser } from '@/lib/getCurrentUser';
import { jobApplicationSchema } from '@/lib/validation';
import { Board, Column, JobApplication } from '@/models';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { CreateJobState } from './types';

export async function createJobAction(
	prevState: CreateJobState,
	formData: FormData,
) {
	const job = jobApplicationSchema.safeParse({
		company: formData.get('company'),
		position: formData.get('position'),
		columnId: formData.get('columnId'),
		boardId: formData.get('boardId'),
		location: formData.get('location'),
		salary: formData.get('salary'),
		jobUrl: formData.get('jobUrl'),
		tags: formData.get('tags'),
		description: formData.get('description'),
		notes: formData.get('notes'),
	});

	if (!job.success) {
		const { fieldErrors } = z.flattenError(job.error);
		return { errors: fieldErrors, message: 'Validation faild', success: false };
	}

	const user = await getCurrentUser();
	if (!user) {
		return { errors: {}, message: 'Unauthorized', success: false };
	}

	await dbConnect();

	const {
		company,
		position,
		boardId,
		columnId,
		location,
		salary,
		jobUrl,
		tags,
		description,
		notes,
	} = job.data;

	if (!company || !position || !columnId || !boardId) {
		return { errors: {}, message: 'Missing required fields', success: false };
	}

	try {
		//verify board ownership
		const board = await Board.findOne({
			_id: boardId,
			userId: user.id,
		});

		if (!board) {
			return { errors: {}, message: 'Board not found', success: false };
		}

		//verify column belongs to board

		const column = await Column.findOne({
			_id: columnId,
			boardId: boardId,
		});

		if (!column) {
			return { errors: {}, message: 'Column not found', success: false };
		}

		const maxOrder = (await JobApplication.findOne({ columnId })
			.sort({ order: -1 })
			.select('order')
			.lean()) as { order: number } | null;

		const jobApplication = await JobApplication.create({
			company,
			position,
			boardId,
			columnId,
			userId: user.id,
			location,
			salary,
			jobUrl,
			tags: tags || [],
			description,
			notes,
			status: 'applied',
			order: maxOrder ? maxOrder.order + 1 : 0,
		});

		await Column.findByIdAndUpdate(columnId, {
			$push: { jobApplications: jobApplication._id },
		});
	} catch (error) {
		console.log(error);
		return {
			errors: {},
			message:
				'An error occurred during creating job application. Please try again.',
			success: false,
		};
	}

	revalidatePath('/dashboard');

	return {
		errors: {},
		message: 'Job created successfully',
		success: true,
	};
}
