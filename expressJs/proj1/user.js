import express from 'express'
import fs from 'fs'
const app = express()
const PORT = 5000

app.post('/', (req, res)=>{
     const log = `${new Date().toLocaleString()} : ${req.method} : New Req Received\n`
     fs.appendFile('log.txt', log, ()=>{
          // res.send(`Hello from express`)
          res.json({
               "name" : "Abdul Mutalib",
               "age" : "20",
               "empId" : "1609",
               "Status" : "Busy"
          })
     })
})


app.listen(PORT, ()=>{
     console.log(`Server started on http://localhost:${PORT}`)
})