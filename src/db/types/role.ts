import { Document } from 'mongoose';
export interface IRole extends Document {
    title: string
}
export enum IRoleType {
    ROLE_USER = 'user',
    ROLE_ADMIN = 'admin'
}
