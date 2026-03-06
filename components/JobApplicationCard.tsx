import { Column, JobApplication } from '@/models/models.types';
import { Edit2, ExternalLink, MoreVertical, Trash2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface JobApplicationCardProps {
	job: JobApplication;
	columns: Column[];
}

export default function JobApplicationCard({
	job,
	columns,
}: JobApplicationCardProps) {
	return (
		<>
			<Card className="cursor-pointer transition-shadow hover:shadow-lg">
				<CardContent className="p-4">
					<div className="flex items-start justify-between gap-2">
						<div className="flex-1 min-w-0">
							<h3 className="font-semibold text-sm mb-1">{job.position}</h3>
							<p className="text-sm text-muted-foreground mb-2">
								{job.company}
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
									<DropdownMenuItem>
										<Edit2 />
										Edit
									</DropdownMenuItem>
									{columns.length > 1 && (
										<>
											{columns
												.filter((c) => c._id !== job.columnId)
												.map((column, key) => (
													<DropdownMenuItem key={key}>
														Move to {column.name}
													</DropdownMenuItem>
												))}
										</>
									)}

									<DropdownMenuItem className='text-red-500'>
										<Trash2 className='text-red-500' />
										Delete
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
					</div>
				</CardContent>
			</Card>
		</>
	);
}
