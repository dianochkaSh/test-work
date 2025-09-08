import { IRole } from './role';
import { Document } from 'mongoose';

export interface IUser extends Document {
    fullName: string,
    birthday: string,
    email: string,
    password: string,
    role: IRole,
    isActive: boolean
}
