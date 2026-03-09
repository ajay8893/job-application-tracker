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

export async function moveJobApplication(
	id: string,
	updates: {
		company?: string;
		position?: string;
		columnId?: string;
		location?: string;
		salary?: string;
		jobUrl?: string;
		tags?: string[];
		description?: string;
		notes?: string;
		order?: number;
	},
) {
	const user = await getCurrentUser();

	if (!user) {
		return { errors: {}, message: 'Unauthorized', success: false };
	}

	const job = await JobApplication.findById(id);

	if (!job || job.userId !== user.id) {
		return { errors: {}, message: 'Not found or Unauthorized', success: false };
	}

	const { columnId: newColumnId, order: newIndex, ...otherUpdates } = updates;
	const oldColumnId = job.columnId.toString();
	const isMovingColumns = newColumnId && newColumnId !== oldColumnId;

	try {
		// Only perform ordering logic if newIndex is actually provided

		// CASE A: Moving to a different column
		if (isMovingColumns) {
			// 1. Remove from old column array
			await Column.findByIdAndUpdate(oldColumnId, {
				$pull: { jobApplications: id },
			});

			// determine new order (if no index provided, put it at the end)
			let finalOrder = 0;
			if (typeof newIndex === 'number') {
				finalOrder = newIndex * 100;
				// 2. Shift existing jobs in the TARGET column down to make room
				await JobApplication.updateMany(
					{ columnId: newColumnId, order: { $gte: finalOrder } },
					{ $inc: { order: 100 } },
				);
			} else {
				// find the higest order in the new column and add 100
				const lastJob = await JobApplication.findOne({ columnId: newColumnId })
					.sort({ order: -1 })
					.select('order');
				finalOrder = lastJob ? (lastJob.order || 0) + 100 : 0;
			}
			// 3. Add to new column array
			await Column.findByIdAndUpdate(newColumnId, {
				$push: { jobApplications: id },
			});

			job.columnId = newColumnId;
			job.order = finalOrder;
		}

		// CASE B: Reordering within same column
		else if (typeof newIndex === 'number') {
			const oldIndex = Math.floor(job.order / 100);

			if (newIndex < oldIndex) {
				// Dragging Up: Shift jobs between new and old index down
				await JobApplication.updateMany(
					{
						columnId: oldColumnId,
						order: { $gte: newIndex * 100, $lt: job.order },
					},
					{
						$inc: { order: 100 },
					},
				);
			} else if (newIndex > oldIndex) {
				// Dragging Down: Shift jobs between old and new index up
				await JobApplication.updateMany(
					{
						columnId: oldColumnId,
						order: { $gt: job.order, $lte: newIndex * 100 },
					},
					{
						$inc: { order: -100 },
					},
				);
			}
			job.order = newIndex * 100;
		}

		// Apply other text/field updates
		Object.assign(job, otherUpdates);
		await job.save();

		// 3. Cache
		revalidatePath('/dashboard');

		return {
			errors: {},
			message: 'Job updated successfully',
			success: true,
		};
	} catch (error) {
		console.log(error);
		return {
			errors: {},
			message: 'Job updated failed',
			success: false,
		};
	}
}

export async function editJobAction(
	prevState: CreateJobState,
	formData: FormData,
) {
	await dbConnect();

	const user = await getCurrentUser();
	if (!user) {
		return { errors: {}, message: 'Unauthorized', success: false };
	}

	const id = formData.get('id') as string;

	const job = await JobApplication.findById(id);

	if (!job || job.userId.toString() !== user.id) {
		return { errors: {}, message: 'Not found or Unauthorized', success: false };
	}

	const result = jobApplicationSchema.safeParse({
		company: formData.get('company'),
		position: formData.get('position'),
		columnId: job.columnId.toString(),
		boardId: job.boardId.toString(),
		location: formData.get('location'),
		salary: formData.get('salary'),
		jobUrl: formData.get('jobUrl'),
		tags: formData.get('tags'),
		description: formData.get('description'),
		notes: formData.get('notes'),
	});

	if (!result.success) {
		const { fieldErrors } = z.flattenError(result.error);
		return { errors: fieldErrors, message: 'Validation faild', success: false };
	}

	try {
		Object.assign(job, result.data);
		await job.save();

		revalidatePath('/dashboard');

		return {
			errors: {},
			message: 'Job updated successfully',
			success: true,
		};
	} catch (error) {
		console.log(error);
		return {
			errors: {},
			message:
				'An error occurred during updating job application. Please try again.',
			success: false,
		};
	}
}

export async function deleteJobAction(id: string) {
	await dbConnect();

	const user = await getCurrentUser();
	if (!user) {
		return { errors: {}, message: 'Unauthorized', success: false };
	}

	const job = await JobApplication.findById(id);

	if (!job || job.userId.toString() !== user.id) {
		return { errors: {}, message: 'Not found or Unauthorized', success: false };
	}

	try {
		// remove job from column
		await Column.findByIdAndUpdate(job.columId, {
			$pull: { jobApplications: id },
		});

		// remove job from job application collection
		await JobApplication.deleteOne({ _id: id });

		revalidatePath('/dashboard');

		return {
			errors: {},
			message: 'Job deleted successfully',
			success: true,
		};
	} catch (error) {
		console.log(error);
		return {
			errors: {},
			message:
				'An error occurred during updating job application. Please try again.',
			success: false,
		};
	}
}
