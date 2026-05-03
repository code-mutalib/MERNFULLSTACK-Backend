import express from "express"
import productRoute from "./routers/productRoute.js";
import dotenv from "dotenv"

dotenv.config();
const app = express()
const PORT = process.env.PORT;

// Middleware
app.use(express.json())
app.use(express.urlencoded({extended:false}))

//route
app.use(`/fakeapi/products`,productRoute)

app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`))