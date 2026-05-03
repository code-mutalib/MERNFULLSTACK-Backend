import express from "express";
import dotenv from "dotenv";
import connectdb from "./db/connectdb.js";
import userRoute from "./routes/user.route.js";

dotenv.config();

//connecting DB
connectdb(process.env.DBURL, process.env.DBNAME);

const app = express();
const PORT = process.env.PORT || 4500;

app.use(express.json());

app.use("/api/user", userRoute);

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
