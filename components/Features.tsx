import { Briefcase, Clock, TrendingUpIcon } from 'lucide-react';
import React from 'react';

interface Feature {
	id: number;
	icon: string | React.ReactNode;
	title: string;
	description: string;
}
const features: Feature[] = [
	{
		id: 1,
		icon: <Briefcase size={24} />,
		title: 'Organize your work',
		description:
			'Keep all your job applications in one place and easily manage them.',
	},
	{
		id: 2,
		icon: <TrendingUpIcon size={24} />,
		title: 'Track your progress',
		description: 'Monitor your job search progress and see how you are doing.',
	},
	{
		id: 3,
		icon: <Clock size={24} />,
		title: 'Stay focused',
		description:
			'Keep track of your job search time and stay focused on your goals.',
	},
];

const Features = () => {
	return (
		<section className="border-t border-green-700/20 py-16">
			<div className="container mx-auto px-4 ">
				<div className="grid gap-12 md:grid-cols-3 my-10 mx-auto p-2">
					{features.map(({ id, icon, title, description }) => (
						<div className="flex flex-col gap-5 p-4 rounded-xl shadow-2xl bg-willow-green-100" key={id}>
							<div className="text-white inline-flex w-10 h-10 bg-willow-green-700/90 items-center justify-center">
								{icon}
							</div>
							<h2 className="text-black text-2xl font-semibold ">{title}</h2>
							<p className="text-black/50">{description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Features;
