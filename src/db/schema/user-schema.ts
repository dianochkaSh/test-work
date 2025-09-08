import {Schema} from 'mongoose';
// @ts-ignore
import {IUser} from '../types/user';
// @ts-ignore
import RoleSchema from './role-schema';

const UserSchema = new Schema<IUser>({
  fullName: {
    type: String,
    min: 3,
    max: 30,
    trim: true,
  },
  birthday: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    trim: true
  },
  role: RoleSchema,
  isActive: {
    type: Boolean,
    default: true
  }
});

export default UserSchema;
