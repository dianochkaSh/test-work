import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import env from 'dotenv';
import {
  alreadyUser,
  blokedUserById,
  createNewUser,
  getCountUsers,
  getListUsers,
  getOneUser
} from '../services/user-services';
import { getRoleByTitle } from '../services/role-services';
import { IRoleType } from '../db/types/role';

export async function login(request: Request, response: Response)  {
  const {
    email,
    password
  } = request.body;
  const user = await alreadyUser(email);
  if(user.length === 0) {
    return response.status(404).json({
      message: "this user is not exist"
    });
  }
  if(!user[0]?.isActive) {
    return response.status(404).json({
      message: "this user is blocked"
    });
  }
  const pass: string | undefined = user[0]?.password;
  const passCompare: boolean = await bcrypt.compare(password,  pass);
  if(passCompare) {
    const JWT_SECRET: string | undefined = process.env.JWT_SECRET;
    const token = jwt.sign({
        id: user[0]?._id,
        role: user[0]?.role.title
      },
      JWT_SECRET,
      {
        expiresIn: '3d'
      }
    );
    return response.status(200).json({
      message: "User is signed in",
      token: token,
      user: user[0]
    })
  }

}

export async function signup(request: Request, response: Response) {
  const {
    fullName,
    birthday,
    email,
    password
  } = request.body;

  const pasHash = await bcrypt.hash(password, 10);
  const user = await alreadyUser(email);
  if (user.length > 0) {
    return response.status(404).json({
      message: "This user is already exist. "
    });
  }
  const roleUser = await getRoleByTitle(IRoleType.ROLE_USER);
  if(!roleUser?._id) {
    return response.status(404).json({
      message: "This role does not exists "
    });
  }

  const userObj = {
    fullName: fullName,
    email: email,
    password: pasHash,
    birthday: birthday,
    role: roleUser?._id,
    isActive: true
  }

  const newUser = await createNewUser(userObj);
  return response.status(200).json({
    message: "User is sign up",
    body: { user: newUser }
  });
}

export async function getUsers(request: Request, response: Response) {
  const page: number = parseInt(request.params.page) || 1;
  const limit: number = parseInt(request.params.limit) || 10;
  const offset: number = (page-1)*limit;
  try {
    const users = await getListUsers(limit, offset);
    const countUsers = await getCountUsers();
    const countPages = Math.ceil(countUsers/limit);
    response.status(200).json({
      message: "List of users",
      users: users,
      currentPage: page,
      countPages: countPages,
      countUsers: countUsers
    });
  } catch (e: unknown) {
    if(e instanceof Error){
      response.status(404).json({
        message: e.message
      })
    }
  }
}
export async function getOneUserByID(request: Request, response: Response) {
  const id: string | undefined = request.params.id;
  try {
    const user = await getOneUser(id);
    response.status(200).json({
      message: "Get one user",
      user: user
    })
  } catch (e: unknown) {
    if(e instanceof Error) {
      response.status(404).json({
        message: e.message
      })
    }
  }

}
export async function blockedUser(request: Request, response: Response) {
  const id: string | undefined = request.params.id;
  try {
    const user = await blokedUserById(id);
    response.status(200).json({
      message: "user is blocked",
      user: user
    });
  } catch (e: unknown) {
    if(e instanceof Error){
      response.status(404).json({
        message: e.message
      })
    }
  }

}