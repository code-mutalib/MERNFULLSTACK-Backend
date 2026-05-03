import express from 'express'

const app = express();
const PORT = 4600;

//defining routes parameters using ':id'--> 
app.get(`/student/getDetail/:id`, (req, res) => {
     const id = req.params.id
     res.send(`Hello Student ${id}`)
})

app.listen(PORT, () => {
     console.log(`Server started on http://localhost:${PORT}`)
})