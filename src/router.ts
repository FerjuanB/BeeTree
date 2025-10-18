import { Router } from "express";
import { body } from "express-validator";
import { createUser } from "./handlers";

const router = Router();
//Routing

router.post(
  "/auth/register",
  body("handle").notEmpty().withMessage("Handle cannot be empty"),
  body("name").notEmpty().withMessage("Name cannot be empty"),
  body("email").isEmail().withMessage("Invalid or empty email"),
  body("password").notEmpty().withMessage("password cannot be empty"),
  body("password").isLength({min:8}).withMessage("the password needs to have 8 characters length at least"),
  createUser
);

export default router;
