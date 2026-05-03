import express from "express"
import { all, deleteit, find, update } from "../controllers/productController.js"

const productRoute = express.Router()

productRoute.get('/all', all)
productRoute.get('/find/:id', find)
productRoute.post('/update/:id', update)
productRoute.delete('/delete/:id', deleteit)

export default productRoute;