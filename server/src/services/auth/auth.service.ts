import bcrypt from "bcryptjs";

import User from "../../models/User.model";

interface RegisterUserPayload {
  name: string;
  email: string;
  password: string;
}

interface LoginUserPayload {
  email: string;
  password: string;
}

export const registerUser = async ({
  name,
  email,
  password,
}: RegisterUserPayload) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("An account with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const createdUser = await User.findById(user.id).select(
    "-password -__v"
  );

  if (!createdUser) {
    throw new Error("Failed to create user.");
  }

  return createdUser;
};

export const loginUser = async ({
  email,
  password,
}: LoginUserPayload) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password.");
  }

  const authenticatedUser = await User.findById(user.id).select(
    "-password -__v"
  );

  if (!authenticatedUser) {
    throw new Error("User not found.");
  }

  return authenticatedUser;
};