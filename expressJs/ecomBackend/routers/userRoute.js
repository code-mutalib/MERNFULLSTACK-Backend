import express from 'express'
import { getList, createUsers,updateName, updateEmail, deleteit } from '../controllers/userController.js'

const userRoute = express.Router()

userRoute.get(`/getlist`, getList)
userRoute.post(`/createmobile`, createUsers)
userRoute.post(`/updatename`, updateName)
userRoute.post(`/updatemodel`, updateEmail)
userRoute.delete(`/delete`, deleteit)

export default userRoute;