import { model } from 'mongoose';
import { IRole } from '../types/role';
import RoleSchema from '../schema/role-schema';

export const RoleModel = model<IRole>('roles', RoleSchema);
