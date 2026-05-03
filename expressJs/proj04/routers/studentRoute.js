import express from 'express'
import {cb1, cb2} from '../controllers/studentController.js'

const studentRoute = express.Router();

studentRoute.get('/all', cb1);
studentRoute.post('/create', cb2);

export default studentRoute;