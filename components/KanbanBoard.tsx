'use client';

import { Board, Column, JobApplication } from '@/models/models.types';
import {
	Award,
	Calendar,
	CheckCircle2,
	Mic,
	MoreVertical,
	Trash2,
	XCircle,
} from 'lucide-react';
import React from 'react';
import CreateJobApplicationDialog from './CreateJobApplicationDialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from './ui/dropdown-menu';
import JobApplicationCard from './JobApplicationCard';

interface KanbanBoardProps {
	board: Board;
	userId: string;
}

interface ColConfig {
	color: string;
	icon: React.ReactNode;
}

const COLUMN_CONFIG: Array<ColConfig> = [
	{
		color: 'bg-hunter-green-700',
		icon: <Calendar className="w-4 h-4" />,
	},
	{
		color: 'bg-sage-green-500',
		icon: <CheckCircle2 className="w-4 h-4" />,
	},
	{
		color: 'bg-yellow-green-500',
		icon: <Mic className="w-4 h-4" />,
	},
	{
		color: 'bg-vanilla-cream-400',
		icon: <Award className="w-4 h-4" />,
	},
	{
		color: 'bg-blushed-brick-400',
		icon: <XCircle className="w-4 h-4" />,
	},
];

function DroppableColumn({
	column,
	config,
	boardId,
	sortedColumns,
}: {
	column: Column;
	config: ColConfig;
	boardId: string;
	sortedColumns: Column[];
}) {
	// console.log(column);
	const sortedJobs =
		column.jobApplications?.sort((a, b) => a.order - b.order) || [];

	return (
		<Card className="min-w-75 shrink-0 shadow-md pt-0">
			<CardHeader
				className={`${config.color} text-white rounded-t-lg pb-3 pt-3`}
			>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						{config.icon}
						<CardTitle className="text-white text-base font-semibold">
							{column.name}
						</CardTitle>
					</div>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<button className="h-6 w-6 rounded-md text-white hover:bg-white/20">
								<MoreVertical className="h-4" />
							</button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuItem>
								<Trash2 className="text-red-500" />
								<p className="text-red-500">Delete Column</p>
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</CardHeader>
			<CardContent className="space-y-2 pt-4 bg-gray-50/50 min-h-100 rounded-b-lg">
				{sortedJobs.map((job, key) => (
					<SortableJobCard
						key={key}
						job={{ ...job, columnId: job.columnId || column._id }}
						columns={sortedColumns}
					/>
				))}
				<CreateJobApplicationDialog columnId={column._id} boardId={boardId} />
			</CardContent>
		</Card>
	);
}

function SortableJobCard({
	job,
	columns,
}: {
	job: JobApplication;
	columns: Column[];
}) {
	return <div className="">
    <JobApplicationCard job={job} columns={columns} />
  </div>;
}

export default function KanbanBoard({ board, userId }: KanbanBoardProps) {
	const columns = board.columns;

	const sortedColumns =
		columns?.sort((a, b) => a.order - b.order) || [];

	return (
		<div className="">
			<div className="flex flex-col gap-4">
				{columns.map((col, key) => {
					const config = COLUMN_CONFIG[key] || {
						color: 'bg-hunter-green-100',
						icon: <Calendar className="w-4 h-4" />,
					};
					return (
						<DroppableColumn
							key={key}
							column={col}
							config={config}
							boardId={board._id}
							sortedColumns={sortedColumns}
						/>
					);
				})}
			</div>
		</div>
	);
}
