import express from "express"
import clothRouter from "./routes/clothRoute.js";
import dotenv from "dotenv"
import connectdb from "./db/connectDB.js";

dotenv.config()
const app = express()
const PORT = process.env.PORT

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use("/product", clothRouter)

connectdb(process.env.DBURL, process.env.DBNAME)

app.listen(PORT, () => {
     console.log(`Server is running on ${PORT}`)
})