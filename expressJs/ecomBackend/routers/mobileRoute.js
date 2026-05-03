import express from 'express'
import { getList, createMobile,updateName, updateModel, deleteit } from '../controllers/mobileController.js'

const mobileRoute = express.Router()

mobileRoute.get(`/getlist`, getList)
mobileRoute.post(`/createmobile`, createMobile)
mobileRoute.post(`/updatename`, updateName)
mobileRoute.post(`/updatemodel`, updateModel)
mobileRoute.delete(`/delete`, deleteit)

export default mobileRoute;