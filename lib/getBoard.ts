'use cache'

import { Board } from '@/models';
import dbConnect from './db';

export async function getBoard(userId: string, name: string) {
	await dbConnect();

	// get user details

	const boardData = await Board.findOne({
		userId,
		name: `${name}'s Job Board`,
	})
		.populate({
			path: 'columns',
			populate: { path: 'jobApplications' },
		})
		.lean();

	return JSON.parse(JSON.stringify(boardData));
}
