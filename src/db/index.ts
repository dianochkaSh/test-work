import * as mongoose from 'mongoose';
import dotenv from 'dotenv';
import {RoleModel} from "./models/role-model";
import {IRoleType} from "./types/role";

dotenv.config();
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    const roleCollection = await RoleModel.find().exec();
    if(roleCollection.length === 0) {
      const roleAdmin = new RoleModel(
        {
          title: IRoleType.ROLE_ADMIN
        }
      );
      const savedAdminRole = await roleAdmin.save();
      const roleUser = new RoleModel(
        {
           title: IRoleType.ROLE_USER
        }
      );
      const savedUserRole = await roleUser.save();
    }
      console.log('Mongo DB connect');
    } catch (e: unknown) {
      if(e instanceof Error){
        console.log(e.message);
      }
    }
}

export default connectDB;
