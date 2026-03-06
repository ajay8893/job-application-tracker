import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Button from './ui/Button';

const Hero = () => {
	return (
		<section className="container mx-auto px-4 py-32">
			<div className="mx-auto max-w-4xl text-center mb-10">
				<h1 className="text-4xl text-black font-bold mb-6">
					A way to track your job application.
				</h1>
				<p className="text-sm text-black/60">
					Find, organize, and manage all your job applications in one place.
				</p>
			</div>
			<div className="flex flex-col items-center justify-center gap-4">
				<Link href="/sign-up">
					<Button className=" border-2 border-willow-green-200/50 text-white font-medium flex items-center justify-center gap-1 px-4">
						Start for free <ArrowRight size={14} />
					</Button>
				</Link>
				<p className="text-sm text-black/60">
					Free forever. no payment required.
				</p>
			</div>
		</section>
	);
};

export default Hero;
