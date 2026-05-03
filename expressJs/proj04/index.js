import express from 'express'
import studentRoute from './routers/studentRoute.js';

const app = express();
const PORT = 4000;

app.use('/student', studentRoute)

app.listen(PORT, () => {
     console.log(`Server started on http://localhost:${PORT}`)
})