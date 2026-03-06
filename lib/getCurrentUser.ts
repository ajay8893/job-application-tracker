import { cookies } from "next/headers";
import { verifyToken } from "./auth-utils";
import dbConnect from "./db";
import User from "@/models/User";


export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get('jwt-auth')?.value;

  if (!token) return null;

  try {
    const decode = await verifyToken(token);
    if (!decode) return null;

    await dbConnect();
    const user = await User.findById(decode.id).select('-password');
    return user;
  } catch (error) {
    console.log(error)
    return { error: 'Failed to retrieve user' };
  }
}