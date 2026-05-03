import express from "express"
import dotenv from "dotenv"
import loginRoute from "./routers/loginRoute.js";
import path from "path";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4200;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/login", loginRoute);

app.listen(PORT, () => console.log(`Server running on http://localhost${PORT}`))