'use client';

import {
	deleteJobAction,
	editJobAction,
	moveJobApplication,
} from '@/features/job/action';
import { CreateJobState } from '@/features/job/types';
import { Column, JobApplication } from '@/models/models.types';
import { Edit2, ExternalLink, MoreVertical, Trash2 } from 'lucide-react';
import { useActionState, useEffect, useState } from 'react';
import Button from './ui/Button';
import { Card, CardContent } from './ui/card';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from './ui/dialog';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface JobApplicationCardProps {
	job: JobApplication;
	columns: Column[];
	dragHandleProps?: React.HTMLAttributes<HTMLElement>;
}

const initialState: CreateJobState = {
	errors: {},
	message: '',
	success: false,
};

export default function JobApplicationCard({
	job,
	columns,
	dragHandleProps,
}: JobApplicationCardProps) {
	const [isEditing, setIsEditing] = useState(false);
	const [state, action, ispending] = useActionState<CreateJobState, FormData>(
		editJobAction,
		initialState,
	);

	useEffect(() => {
		if (state.success) return;
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setIsEditing(false);
	}, [state.success]);

	async function handleMove(newColumnId: string) {
		try {
			const result = await moveJobApplication(job._id, {
				columnId: newColumnId,
			});
		} catch (error) {
			console.error('Failed to move job application', error);
		}
	}

	async function handleDelete() {
		try {
			const result = await deleteJobAction(job._id);
		} catch (error) {
			console.error('Failed to delete job application', error);
		}
	}
	return (
		<>
			<Card
				className="cursor-pointer transition-shadow hover:shadow-lg"
				{...dragHandleProps}
			>
				<CardContent className="p-4">
					<div className="flex items-start justify-between gap-2">
						<div className="flex-1 min-w-0">
							<h3 className="font-semibold text-sm mb-1">{job.position}</h3>
							<p className="text-sm text-muted-foreground mb-2">
								{job.company}
							</p>
							<p className="text-sm text-muted-foreground mb-2">
								₹{job.salary}
							</p>
							{job.description && (
								<p className="text-sm text-muted-foreground mb-2">
									{job.description}
								</p>
							)}
							{job.tags && job.tags.length > 0 && (
								<div className="flex flex-wrap gap-1 mb-3">
									{job.tags.map((tag, key) => (
										<span
											key={key}
											className="px-2 py-0.2 bg-blue-300/50 rounded-full text-sm"
										>
											{tag}
										</span>
									))}
								</div>
							)}
							{job.jobUrl && (
								<a
									target="_blank"
									href={job.jobUrl}
									onClick={(e) => e.stopPropagation()}
									className="text-red-400"
								>
									<ExternalLink size={18} />
								</a>
							)}
						</div>
						<div className="">
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<button>
										<MoreVertical className="h-6" />
									</button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="end">
									<DropdownMenuItem onClick={() => setIsEditing(true)}>
										<Edit2 />
										Edit
									</DropdownMenuItem>
									{columns.length > 1 && (
										<>
											{columns
												.filter((c) => c._id !== job.columnId)
												.map((column, key) => (
													<DropdownMenuItem
														key={key}
														onClick={() => handleMove(column._id)}
													>
														Move to {column.name}
													</DropdownMenuItem>
												))}
										</>
									)}

									<DropdownMenuItem
										className="text-red-500"
										onClick={() => handleDelete()}
									>
										<Trash2 className="text-red-500" />
										Delete
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* form for edit */}
			<Dialog open={isEditing} onOpenChange={setIsEditing}>
				<DialogContent>
					<DialogHeader className="flex items-center mb-4">
						<DialogTitle>Add Job Application</DialogTitle>
						<DialogDescription>Track a new job application</DialogDescription>
						{state.message && (
							<p className="text-red-500 text-sm text-center">
								{state.message}
							</p>
						)}
					</DialogHeader>
					<form action={action} className="space-y-4">
						<div className="space-y-4">
							<div className="grid grid-cols-2 gap-2">
								<Input type="hidden" name="id" value={job._id} />
								<div className="space-y-2">
									<Label htmlFor="company">Company *</Label>
									<Input
										id="company"
										defaultValue={job.company}
										name="company"
										required
									/>
									{state.errors?.company && (
										<p className="text-red-500 text-sm text-center">
											{state.errors.company[0]}
										</p>
									)}
								</div>
								<div className="space-y-2">
									<Label htmlFor="position">Position *</Label>
									<Input
										id="position"
										name="position"
										defaultValue={job.position}
										required
									/>
									{state.errors?.position && (
										<p className="text-red-500 text-sm text-center">
											{state.errors.position[0]}
										</p>
									)}
								</div>
							</div>
							<div className="grid grid-cols-2 gap-2">
								<div className="space-y-2">
									<Label htmlFor="location">Location</Label>
									<Input
										id="location"
										defaultValue={job.location}
										name="location"
									/>
									{state.errors?.location && (
										<p className="text-red-500 text-sm text-center">
											{state.errors.location[0]}
										</p>
									)}
								</div>
								<div className="space-y-2">
									<Label htmlFor="salary">Salary</Label>
									<Input
										id="salary"
										name="salary"
										defaultValue={job.salary}
										placeholder="eg., 20k - 100k"
									/>
									{state.errors?.salary && (
										<p className="text-red-500 text-sm text-center">
											{state.errors.salary[0]}
										</p>
									)}
								</div>
							</div>
							<div className="space-y-2">
								<Label htmlFor="jobUrl">Job URL</Label>
								<Input
									id="jobUrl"
									name="jobUrl"
									defaultValue={job.jobUrl}
									placeholder="eg., https://..."
								/>
								{state.errors?.jobUrl && (
									<p className="text-red-500 text-sm text-center">
										{state.errors.jobUrl[0]}
									</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="tags">Tags (comma-seperated)</Label>
								<Input
									id="tags"
									name="tags"
									defaultValue={job.tags}
									placeholder="React, TypeScript, ..."
								/>
								{state.errors?.tags && (
									<p className="text-red-500 text-sm text-center">
										{state.errors.tags[0]}
									</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="description">Description</Label>
								<Textarea
									id="description"
									name="description"
									defaultValue={job.description}
									rows={3}
									placeholder="Brief description of the role...."
								/>
								{state.errors?.description && (
									<p className="text-red-500 text-sm text-center">
										{state.errors.description[0]}
									</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="notes">Notes</Label>
								<Textarea
									rows={4}
									defaultValue={job.notes}
									id="notes"
									name="notes"
								/>
								{state.errors?.notes && (
									<p className="text-red-500 text-sm text-center">
										{state.errors.notes[0]}
									</p>
								)}
							</div>
						</div>
						<DialogFooter>
							<Button
								type="button"
								onClick={() => setIsEditing(false)}
								className="hover:text-white/80"
							>
								Cancel
							</Button>
							<Button
								type="submit"
								disabled={ispending}
								className="hover:text-white/80"
							>
								{ispending ? 'Saving...' : 'Save Application'}
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</>
	);
}
