import express from 'express'
import studentRoute from './routers/studentRoute.js';
import teacherRoute from './routers/teacherRoute.js';
import departmentRoute from './routers/departmentRoute.js';
import courseRoute from './routers/courseRoute.js';

const app = express();
const PORT = 3500;

app.use(`/student`, studentRoute)
app.use(`/teacher`, teacherRoute)
app.use(`/department`, departmentRoute)
app.use(`/course`, courseRoute)

app.listen(PORT, () => {
     console.log(`Server started on http://localhost:${PORT}`)
})