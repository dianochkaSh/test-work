import { Schema, model, connect } from 'mongoose';
// @ts-ignore
import { IRole } from '../types/role';

const  RoleSchema = new Schema<IRole>({
  title: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  }
});
export default RoleSchema;
