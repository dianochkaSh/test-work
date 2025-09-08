import { UserModel } from '../db/models/user-model';
import { ObjectId } from 'mongodb';

export const alreadyUser = async (email: string) => {
  const user = await UserModel.find({email}).exec();
  return user;
}
export const createNewUser = async (objUser: any) => {
  const newUser = new UserModel(objUser);
  const savedUser = await newUser.save();
  return savedUser;
}

export const getListUsers = async(limit: number, offset: number) => {
  const listUsers = await UserModel.find({}).skip(offset).limit(limit).exec();
  return listUsers;
}
export const getCountUsers = async () => {
  const countUsers = await UserModel.countDocuments();
  return countUsers;
}
export const getOneUser = async (id: string) => {
  const user = await UserModel.findOne({ _id: new ObjectId(id)}).exec();
  return user;
}
export const blokedUserById = async (id: string) => {
  const blockedUser = await UserModel.findByIdAndUpdate(
    {_id: new ObjectId(id)},
    { isActive: false },
    { new: true }
  ).exec();
  return blockedUser;
}
