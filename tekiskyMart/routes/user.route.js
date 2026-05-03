import exprss from "express";
import {
  login,
  createUser,
  getProfile,
} from "../controllers/user.controller.js";

const userRoute = exprss.Router();

userRoute.post("/signup", createUser);
userRoute.post("/login", login);
userRoute.get("/profile/:email", getProfile);

export default userRoute;
