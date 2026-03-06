import { JWTPayload, SignJWT, jwtVerify } from 'jose';

interface AccessTokenPayload extends JWTPayload {
	id: string;
}

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

export async function signToken(payload: AccessTokenPayload) {
	return await new SignJWT(payload)
		.setProtectedHeader({ alg: 'HS256' })
		.setIssuedAt()
		.setExpirationTime('7d')
		.sign(JWT_SECRET);
}

export async function verifyToken(
	token: string,
): Promise<AccessTokenPayload | null> {
	try {
		const { payload } = await jwtVerify(token, JWT_SECRET);
		return payload as AccessTokenPayload;
	} catch {
		return null;
	}
}
