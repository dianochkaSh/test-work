import { model } from 'mongoose';
import { IUser } from '../types/user';
// @ts-ignore
import UserSchema from '../schema/user-schema';
export const UserModel = model<IUser>('users', UserSchema);
