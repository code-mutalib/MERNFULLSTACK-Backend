import express from 'express'
import {getList, createCourse, updateName, updateEmail, deleteit} from '../controllers/courseController.js'

const courseRoute = express.Router()

courseRoute.get(`/getlist`, getList)
courseRoute.post(`/createcourse`, createCourse)
courseRoute.post(`/updatename`, updateName)
courseRoute.post(`/updateemail`, updateEmail)
courseRoute.delete(`/delete`, deleteit)

export default courseRoute;