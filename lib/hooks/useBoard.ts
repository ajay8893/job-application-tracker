import { moveJobApplication } from '@/features/job/action';
import { Board, Column, JobApplication } from '@/models/models.types';
import { useEffect, useState } from 'react';

export function useBoard(initialBoard?: Board | null) {
	const [board, setBoard] = useState<Board | null>(initialBoard || null);
	const [columns, setColumns] = useState<Column[] | null>(
		initialBoard?.columns || null,
	);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (initialBoard) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setBoard(initialBoard);
			setColumns(initialBoard.columns || []);
		}
	}, [initialBoard]);

	async function moveJob(
		jobApplicationId: string,
		newColumnId: string,
		newOrder: number,
	) {
		// console.log(jobApplicationId, newColumnId, newOrder)
		setColumns((prev) => {
			// 1. Explicitly handle the null case for the previous state
			if (!prev) return null;

			// 2. Clone the columns and their job arrays deeply
			const newColumns: Column[] = prev.map((col) => ({
				...col,
				jobApplications: [...(col.jobApplications || [])],
			}));

			let jobToMove: JobApplication | null = null;

			// 3. Find and remove job from the old column
			for (const col of newColumns) {
				const jobIndex = col.jobApplications.findIndex(
					(j) => j._id === jobApplicationId,
				);

				if (jobIndex !== -1) {
					jobToMove = col.jobApplications[jobIndex];
					col.jobApplications.splice(jobIndex, 1);
					break;
				}
			}

			// 4. If we found the job, insert it into the target column
			if (jobToMove) {
				const targetColumnIndex = newColumns.findIndex(
					(col) => col._id === newColumnId,
				);

				if (targetColumnIndex !== -1) {
					const targetColumn = newColumns[targetColumnIndex];

					const currentJobs = [...targetColumn.jobApplications];

					// Insert at the specific position
					currentJobs.splice(newOrder, 0, {
						...jobToMove,
						columnId: newColumnId,
					});

					// 5. Re-map orders to ensure they remain consistent (0, 100, 200...)
					targetColumn.jobApplications = currentJobs.map((job, idx) => ({
						...job,
						order: idx * 100,
					}));
				}
			}

			return newColumns;
		});

		try {
			// 2. Persist to Database
			await moveJobApplication(jobApplicationId, {
      columnId: newColumnId,
      order: newOrder * 100, 
    });
		} catch (error) {
			console.error("Error", error)
		}
	}

	return { board, columns, error, moveJob };
}
