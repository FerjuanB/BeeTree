import { Request, Response } from "express";
import { validationResult } from "express-validator";
import slug from "slug";
import User from "../models/User";
import { checkValidPassword, hashPassword } from "../utils/auth";
import { generateJWT } from "../utils/jwt";

export const createUser = async (req: Request, res: Response) => {
  let errors = validationResult(req);

  console.log(errors);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res
      .status(409)
      .send(`Email ${req.body.email} is already registered`);
  }

  const handle = slug(req.body.handle, "");

  const existingHandle = await User.findOne({ handle });
  if (existingHandle) {
    return res.status(409).send(`Username ${req.body.handle} isn't available`);
  }

  const user = new User(req.body);
  user.password = await hashPassword(password);
  user.handle = handle;

  await user.save();
  res.status(201).send(`User ${user.name} successfully saved in database`);
};

export const login = async (req: Request, res: Response) => {
  let errors = validationResult(req);

  console.log(errors);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  //check if user exists in DB
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).send(`Email ${req.body.email} isn't registered`);
  }

  //CHeck if password is correct
  const checkCredentials = await checkValidPassword(password, user.password);
  if (!checkCredentials) {
    return res.status(401).send("Wrong password");
  }
  const token = generateJWT({ id: user._id });

  res.status(200).send(token);
};

export const getUserFromDB = async (req: Request, res: Response) => {
  res.json(req.user)
};
