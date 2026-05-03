import express from 'express'

const app = express()
const PORT = 7100

app.use(express.json()) //it parse the incoming request body into json
app.use(express.urlencoded({extended : true})) //it parse the incoming request body into readable format mainly for form data

app.get(`/student/getDetails/:id`, (req, res) => {
     console.log(req.params)
     console.log(req.headers)
     console.log(req.body)
     console.log(req.method)
     console.log(req.url)

     res.send(`HELLO!`)
})

app.post(`/student/create`, (req, res) => {
     console.log(req.body)
     res.send(`Hello from post`)
})

app.post(`/student/login`, (req, res) => {
     const {email, password} = req.body
     if(email === `admin@gmail.com` && password === `admin`){
          res.send(`Login successfully`)
     }else{
          res.send(`login failed`)
     }
})

app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`))