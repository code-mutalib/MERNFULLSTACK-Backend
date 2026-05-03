import express from 'express'
import {getList, createStudent, updateName, updateEmail, deleteit} from '../controllers/studentController.js'

const studentRoute = express.Router()

studentRoute.get(`/getlist`, getList)
studentRoute.post(`/createstudent`, createStudent)
studentRoute.post(`/updatename`, updateName)
studentRoute.post(`/updateemail`, updateEmail)
studentRoute.delete(`/delete`, deleteit)

export default studentRoute;