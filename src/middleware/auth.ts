import {Request, Response, NextFunction} from 'express'
import jwt from "jsonwebtoken";
import User, { IUser } from '../models/User';

declare global {
    namespace Express {
        interface Request{
            user: IUser
        }
    }
}
export const authenticate = async(req: Request , res: Response, next: NextFunction) =>{
const bearer = req.headers.authorization;

  if (!bearer) {
    const error = new Error("Unauthorized");
    return res.status(401).json({ error: error.message });
  }
  const [, token] = bearer.split(" ");

  if (!token) {
    const error = new Error("Unauthorized");
    return res.status(401).json({ error: error.message });
  }

  try {
    const verification = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof verification === "object" && verification.id) {
      const user = await User.findById(verification.id).select('name handle email');
      if (!user) {
        const error = new Error("User not found");

        return res.status(404).json({ error: error.message });
      }
      req.user = user
      next()
    }
  } catch (error) {
    res.status(500).json({ error: "Invalid Token" });
  }
}