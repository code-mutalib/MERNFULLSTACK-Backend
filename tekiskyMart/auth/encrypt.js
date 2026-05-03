import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const toHashPassword = async (password) => {
  if (!password) throw new Error("Password required");
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  if (!plainPassword || !hashedPassword) return false;

  // bcrypt handles mismatch safely
  return await bcrypt.compare(plainPassword, hashedPassword);
};