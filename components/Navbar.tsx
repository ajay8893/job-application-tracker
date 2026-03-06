import { getCurrentUser } from '@/lib/getCurrentUser';
import { BriefcaseBusiness } from 'lucide-react';
import Link from 'next/link';
import SignOutButton from './SignOutButton';
import { Avatar, AvatarFallback } from './ui/avatar';
import Button from './ui/Button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from './ui/dropdown-menu';

const Navbar = async () => {
	const user = await getCurrentUser();

	return (
		<nav className="bg-willow-green-200 border-b border-willow-green-200/50">
			<div className="container mx-auto flex items-center justify-between h-8 py-8 px-5">
				<Link
					href="/"
					className="flex items-center gap-2 text-xl font-semibold text-willow-green-600"
				>
					<BriefcaseBusiness size={20} />
					Job Tracker
				</Link>
				<div className="flex items-center gap-6 ">
					{user ? (
						<>
							<Link href="/dashboard">
								<Button className="text-gray-700 font-medium bg-willow-green-100 border-2 border-willow-green-200/50 px-4 hover:text-black/50">
									Dashboard
								</Button>
							</Link>
							<DropdownMenu>
								<DropdownMenuTrigger asChild className="rounded-3xl">
									<Button className="w-8 h-8 ">
										<Avatar className="w-10 h-10">
											<AvatarFallback className="bg-willow-green-400 text-2xl text-willow-green-700 font-semibold">
												{user.name[0].toUpperCase()}
											</AvatarFallback>
										</Avatar>
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent className="absolute top-2 border-0 -right-18 rounded-t-0 rounded-b-md bg-willow-green-200">
									<DropdownMenuLabel className="">
										<div className="flex">
											<p className="text-md font-semibold my-1">
												{user.name.toUpperCase()}
											</p>
										</div>
									</DropdownMenuLabel>
									<DropdownMenuItem>
										<SignOutButton />
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</>
					) : (
						<>
							<Link href="/sign-in">
								<Button className="text-gray-700 font-medium bg-willow-green-100 border-2 border-willow-green-200/50 px-4 hover:text-white/60">
									Log In
								</Button>
							</Link>
							<Link href="/sign-up">
								<Button className=" border-2 border-willow-green-200/50 text-white hover:text-white/60 font-medium">
									Start for free
								</Button>
							</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
