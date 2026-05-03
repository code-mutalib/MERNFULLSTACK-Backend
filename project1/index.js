import express from "express"
import dotenv from "dotenv"
import enquiryRouter from "./routers/enquiryRoute.js";
import orderRouter from "./routers/orderRoute.js"
import connectdb from "./db/connectdb.js";

dotenv.config()
const app = express();
const PORT= process.env.PORT || 8000

//connecting DB
connectdb(process.env.DBURL)

//parsing middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true}))

//Routes
app.use("/client", enquiryRouter)
app.use("/order", orderRouter)

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))