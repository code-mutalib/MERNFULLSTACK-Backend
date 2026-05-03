import express from "express"
import { createcloth, listcloth } from "../controllers/clothController.js"

const clothRouter = express.Router()

clothRouter.post("/cloths", createcloth)
clothRouter.get("/listcloth", listcloth)

export default clothRouter