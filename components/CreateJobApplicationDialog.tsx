'use client';

import { createJobAction } from '@/features/job/action';
import { CreateJobState } from '@/features/job/types';
import { Plus } from 'lucide-react';
import { useActionState, useEffect, useState } from 'react';
import Button from './ui/Button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface CreateJobApplicationDialogProps {
	columnId: string;
	boardId: string;
}

const initialState: CreateJobState = {
	errors: {},
	message: '',
	success: false,
};

export default function CreateJobApplicationDialog({
	columnId,
	boardId,
}: CreateJobApplicationDialogProps) {
	const [open, setOpen] = useState<boolean>(false);
	const [state, action, ispending] = useActionState(
		createJobAction,
		initialState,
	);

	useEffect(() => {
		if (state.success) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setOpen(false);
		}
	}, [state.success]);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<button className="outline rounded-sm flex items-center justify-center gap-1 px-2 text-black/80 text-sm py-1 font-medium hover:text-willow-green-600">
					<Plus size={15} />
					Add Job
				</button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader className="flex items-center mb-4">
					<DialogTitle>Add Job Application</DialogTitle>
					<DialogDescription>Track a new job application</DialogDescription>
					{state.message && (
						<p className="text-red-500 text-sm text-center">{state.message}</p>
					)}
				</DialogHeader>
				<form action={action} className="space-y-4">
					<div className="space-y-4">
						<div className="grid grid-cols-2 gap-2">
							<Input type="hidden" name="columnId" value={columnId} />
							<Input type="hidden" name="boardId" value={boardId} />
							<div className="space-y-2">
								<Label htmlFor="company">Company *</Label>
								<Input id="company" name="company" required />
								{state.errors?.company && (
									<p className="text-red-500 text-sm text-center">
										{state.errors.company[0]}
									</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="position">Position *</Label>
								<Input id="position" name="position" required />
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
								<Input id="location" name="location" />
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
							<Input id="jobUrl" name="jobUrl" placeholder="eg., https://..." />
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
							<Textarea rows={4} id="notes" name="notes" />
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
							onClick={() => setOpen(false)}
							className="hover:text-white/80"
						>
							Cancel
						</Button>
						<Button
							type="submit"
							disabled={ispending}
							className="hover:text-white/80"
						>
							{ispending ? 'Creating...' : 'Add Application'}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
