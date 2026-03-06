import { Schema, model, models } from 'mongoose';

export interface IUser {
	name: string;
	email: string;
	password: string;
	refreshToken?: string;
}

const UserSchema: Schema = new Schema<IUser>(
	{
		name: { type: String, required: true },
		email: { type: String, required: true, unique: true, lowercase: true },
		password: { type: String, required: true },
	},
	{ timestamps: true },
);

export default models.User || model<IUser>('User', UserSchema);
