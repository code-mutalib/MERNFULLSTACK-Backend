import express from 'express'
import { getList, createLaptops,updateName, updateModel, deleteit } from '../controllers/laptopController.js'

const laptopRoute = express.Router()

laptopRoute.get(`/getlist`, getList)
laptopRoute.post(`/createlaptop`, createLaptops)
laptopRoute.post(`/updatename`, updateName)
laptopRoute.post(`/updatemodel`, updateModel)
laptopRoute.delete(`/delete`, deleteit)

export default laptopRoute;