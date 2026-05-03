import express from 'express'
import {getList, createDepartment, updateName, updateEmail, deleteit} from '../controllers/departmentController.js'

const departmentRoute = express.Router()

departmentRoute.get(`/getlist`, getList)
departmentRoute.post(`/createdepartment`, createDepartment)
departmentRoute.post(`/updatename`, updateName)
departmentRoute.post(`/updateemail`, updateEmail)
departmentRoute.delete(`/delete`, deleteit)

export default departmentRoute;