import { RoleModel } from '../db/models/role-model';

export async function getRoleByTitle (titleRole: string) {
  const role = await RoleModel.findOne({ title: titleRole}).exec();
  return role;
}