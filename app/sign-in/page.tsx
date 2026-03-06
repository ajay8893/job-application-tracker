'use client';

import Button from '@/components/ui/Button';
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { signInAction } from '@/features/auth/actions';
import { AuthState } from '@/features/auth/types';
import Link from 'next/link';
import { useActionState } from 'react';

const initialState: AuthState = {
	errors: {},
	message: '',
	success: false,
}

const SignIn = () => {
	const [state, action, ispending] = useActionState<AuthState, FormData>(signInAction, initialState);

	return (
		<div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 bg-willow-green-200 text-black">
			<Card className="w-full max-w-sm border-gray-400/10 shadow-lg bg-willow-green-100">
				<CardHeader className="space-y-1 items-center justify-center">
					<CardTitle className="text-center text-black text-2xl">
						Sign In
					</CardTitle>
					<CardDescription className="text-black/50">
						Sign in to access your account
					</CardDescription>
					{state.message && (
						<p className="text-red-500 text-sm text-center">{state.message}</p>
					)}
				</CardHeader>
				<form action={action} className="space-y-6">
					<CardContent className="space-y-4">
						<div className="space-y-2">
							<Label className="text-md" htmlFor="email">
								Email
							</Label>
							<Input
								id="email"
								name="email"
								type='email'
								placeholder="Enter your email"
								required
								className="bg-willow-green-200 border-2 border-willow-green-400/70"
							/>
							{state.errors?.email && (
						<p className="text-red-500 text-sm text-center">{state.errors.email[0]}</p>
					)}
						</div>
						<div className="space-y-2">
							<Label className="text-md" htmlFor="password">
								Password
							</Label>
							<Input
								id="password"
								name="password"
								placeholder="Enter your password"
								required
								className="bg-willow-green-200 border-2 border-willow-green-400/70"
							/>
							{state.errors?.password && (
						<p className="text-red-500 text-sm text-center">{state.errors.password[0]}</p>
					)}
						</div>
					</CardContent>
					<CardFooter className="flex flex-col space-y-4">
						<Button className="w-full hover:text-white/80" type="submit">
							Sign In
						</Button>
						<p className="text-sm">
							Don&apos;t have an account?{' '}
							<Link
								href="/sign-up"
								className="text-willow-green-600 font-semibold"
							>
								{
									ispending ? 'Signing Up...' : 'Sign Up'
								}
							</Link>
						</p>
					</CardFooter>
				</form>
			</Card>
		</div>
	);
};

export default SignIn;
