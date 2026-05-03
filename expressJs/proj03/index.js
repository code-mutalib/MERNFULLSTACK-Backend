import express from 'express';

const app = express();
const PORT = 5500;

//controller --> studentController.js
let cb1 = (req, res, next) => {
     console.log(`Request come to cb1`)
     next()
}
let cb2 = (req, res, next) => {
     console.log(`Authentication in cb2`)
     next()
}
let cb3 = (req, res) => {
     console.log(`Request come to cb3`)
     res.send(`Callback in cb3`)
}

app.get("/student/all", [cb1,cb2,cb3])

app.listen(PORT, () => {
     console.log(`Server started on http://localhost:${PORT}`)
})