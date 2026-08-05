import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import {
  loginUser,
  registerUser,
} from "../../services/auth/auth.service";

import {
  loginSchema,
  registerSchema,
} from "../../validators/auth/auth.validator";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: "none" as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    registerSchema.parse(req.body);

    const user = await registerUser(req.body);

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "7d",
      }
    );

    return res.status(201).json({
  success: true,
  message: "Account created successfully.",
  token,
  data: user,
});
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    loginSchema.parse(req.body);

    const user = await loginUser(req.body);

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "7d",
      }
    );

    return res.status(200).json({
  success: true,
  message: "Login successful.",
  token,
  data: user,
});
  } catch (error) {
    next(error);
  }
};

export const logout = (
  _req: Request,
  res: Response
) => {
  res.clearCookie("token", {
  httpOnly: true,
  sameSite: "none",
  secure: true,
});

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
};

