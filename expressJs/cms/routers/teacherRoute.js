import express from 'express'
import { getList, createTeacher, updateName, updateEmail, deleteit } from '../controllers/teacherController.js'

const teacherRoute = express.Router()

teacherRoute.get(`/getlist`, getList)
teacherRoute.post(`/createteacher`, createTeacher)
teacherRoute.post(`/updatename`, updateName)
teacherRoute.post(`/updateemail`, updateEmail)
teacherRoute.delete(`/delete`, deleteit)

export default teacherRoute;