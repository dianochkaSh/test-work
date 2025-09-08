import jwt from 'jsonwebtoken';
import { NextFunction, Response } from 'express';
import { IRoleType } from '../db/types/role';
const JWT_SECRET: string | undefined = process.env.JWT_SECRET;

export const checkAuthorization = async (request: any, response: Response, next: NextFunction, ) => {
  if(request.headers.authorization) {
    const token: string = request.headers.authorization.split(' ')[1];
    try {
      const verifyToken: any = jwt.verify(token, JWT_SECRET);
      request.user = {
        role: verifyToken.role,
        id: verifyToken.id
      }
      return next();
    } catch (e: unknown) {
      if(e instanceof Error) {
        response.status(404).json({
          message: e.message
        });
      }
    }
  }
}

export const isAdmin = async (request: Request, response: Response, next: NextFunction) => {
  if(request.user.role === IRoleType.ROLE_ADMIN) {
    next();
  } else {
    response.status(404).json({
      message: "User is not role admin"
    });
  }
}
export const checkPermissionUser = async (request: Request, response: Response, next: NextFunction) => {
  if(
     ((request.user.role === IRoleType.ROLE_USER) && (request.user.id === request.params.id)) ||
     (request.user.role === IRoleType.ROLE_ADMIN)
  ) {
    next();
  } else {
   response.status(404).json({
     message: "User is not permission"
   });
 }
}
