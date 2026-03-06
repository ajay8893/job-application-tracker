'use server';

import { signToken } from '@/lib/auth-utils';
import dbConnect from '@/lib/db';
import { initUserBoard } from '@/lib/init-user-board';
import { SignUpSchema, SingInSchema } from '@/lib/validation';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AuthState } from './types';
import {z} from 'zod';


export async function signUpAction(prevState: AuthState, formData: FormData) {
	const result = SignUpSchema.safeParse({
		name: formData.get('name'),
		email: formData.get('email'),
		password: formData.get('password'),
	});

	// console.log('SIGNUP ACTION TRIGGERED');

	// zod validation
	if (!result.success) {
		const { fieldErrors } = z.flattenError(result.error)
		return { errors: fieldErrors, message: 'Validation faild', success: false }
	}

	const { name, email, password } = result.data;

	// Connect to the database
	await dbConnect();

	try {
		// Check if the user already exists
		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return { errors: {}, message: 'An account with this email already exists', success: false };
		}

		// Hash the password
		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		// Create the new user
		const newUser = await User.create({
			name,
			email,
			password: hashedPassword,
		});

		// Initialize the user's job board
		await initUserBoard(newUser._id.toString(), name);

		// Generate a JWT token for the new user
		const token = await signToken({
			id: newUser._id.toString(),
			name: newUser.name,
		});

		// Set the token in an HTTP-only cookie
		const cookieStore = await cookies();
		cookieStore.set('jwt-auth', token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'strict',
			path: '/',
			maxAge: 60 * 60 * 24 * 7, // 7 days
		});
	} catch (error) {
		console.log(error);
		return { errors: {}, message: 'An error occurred during sign up. Please try again.', success: false };
	}

	redirect('/dashboard');
}

export async function signInAction(prevState: AuthState, formData: FormData) {
	const result = SingInSchema.safeParse({
		email: formData.get('email'),
		password: formData.get('password'),
	});

	// console.log('SIGNIN ACTION TRIGGERED');

	// zod validation
	if (!result.success) {
		const { fieldErrors } = z.flattenError(result.error)
		return { errors: fieldErrors, message: 'Validation faild', success: false }
	}

	const { email, password } = result.data;

	// Connect to the database
	await dbConnect();

	try {
		// Find the user by email
		const user = await User.findOne({ email });
		if (!user) {
			return { errors: {}, message: 'Invalid email or password', success: false };
		}

		// Compare the provided password with the stored hashed password
		const isPasswordValid = await bcrypt.compare(password, user.password);
		if (!isPasswordValid) {
			return { errors: {}, message: 'Invalid email or password', success: false };
		}

		// Generate a JWT token for the user
		const token = await signToken({
			id: user._id.toString(),
			name: user.name,
		});

		// Set the token in an HTTP-only cookie
		const cookieStore = await cookies();
		cookieStore.set('jwt-auth', token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			path: '/',
			maxAge: 60 * 60 * 24 * 7, // 7 days
		});
	} catch (error) {
		console.log(error);
		return { errors: {}, message: 'An error occurred during sign in. Please try again.', success: false };
	}

	redirect('/dashboard');
}

export async function signOutAction() {
	// Remove the JWT token cookie to sign the user out
	const cookieStore = await cookies();

	// Delete the cookie by setting it with an expired date
	cookieStore.delete('jwt-auth');

	redirect('/');
}
