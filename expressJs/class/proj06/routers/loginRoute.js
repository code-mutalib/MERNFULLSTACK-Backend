import express from "express";
import { login } from "../controllers/loginController.js";

const loginRoute = express.Router();

loginRoute.post('/signup', login, (req, res) => {
     res.sendFile(path.join(process.cwd(),'login.html'));
});

export default loginRoute;