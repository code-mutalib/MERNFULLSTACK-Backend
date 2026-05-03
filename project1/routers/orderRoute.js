import express from "express"
import { addOrder } from "../controllers/orderController.js"

const orderRouter = express.Router()

orderRouter.post("/saveOrder", addOrder)

export default orderRouter;