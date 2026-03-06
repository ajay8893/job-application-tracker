import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { verifyToken } from './lib/auth-utils';

const protectedRoutes = ['/dashboard'];
const publicRoutes = ['/sign-in', '/sign-up'];

export async function proxy(request: NextRequest) {
	const path = request.nextUrl.pathname;

	const isProtectedRoute = protectedRoutes.some((route) =>
		path.startsWith(route),
	);
	const isPublicRoute = publicRoutes.some((route) => path.startsWith(route));

	const token = request.cookies.get('jwt-auth')?.value;

	const payload = token ? await verifyToken(token) : null;

	if (isProtectedRoute && !payload) {
		return NextResponse.redirect(new URL('/sign-in', request.url));
	}

	if (isPublicRoute && payload) {
		return NextResponse.redirect(new URL('/dashboard', request.url));
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/dashboard/:path*', '/sign-in', '/sign-up'],
};
