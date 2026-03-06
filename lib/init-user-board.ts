import { Board, Column } from '@/models';

const DEFAULT_COLUMNS = [
	{ name: 'Wish List', order: 0 },
	{ name: 'Applied', order: 1 },
	{ name: 'Interviewing', order: 2 },
	{ name: 'Offers', order: 3 },
	{ name: 'Rejected', order: 4 },
];

export async function initUserBoard(userId: string, name: string) {
	try {
		// Check if the user already has a board
		const existingBoard = await Board.findOne({
			userId,
			name: `${name}'s Job Board`,
		});

		if (existingBoard) {
			return existingBoard;
		}

		// If not, create a new board with default columns
		const board = await Board.create({
			name: `${name}'s Job Board`,
			userId,
			columns: [],
		});

		// Create columns for the board
		const columns = await Promise.all(
			DEFAULT_COLUMNS.map((col) =>
				Column.create({
					name: col.name,
					order: col.order,
					boardId: board._id,
					jobApplication: [],
				}),
			),
		);

		// Update the board with the created columns
		board.columns = columns.map((col) => col._id);
		await board.save();

		return board;
	} catch (err) {
		throw err;
	}
}
