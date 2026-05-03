import express from 'express'
// import fs from 'fs'

const app = express() //creating instance of express app
const PORT = 3000

app.get('/', (req, res)=>{
     res.send("Hello from index.js")
})

app.get('/about', (req, res)=>{
     res.send("This is about page")
})

app.get('/contact', (req, res)=>{
     res.send("This is contact page")
})

app.get('/products', (req, res)=>{
     res.send("This is producst page")
})

app.get('/admin', (req, res)=>{
     res.send("This is admin page")
})

app.get('/login', (req, res)=>{
     res.send("This is login Page")
})

app.get('/category', (req, res)=>{
     res.send("This is category Page")
})


/* POST**** */
app.post('/test', (req, res)=>{
     res.json({
          "name" : "Abdul Mutalib",
          "age" : "20"
     })
})

app.post('/home', (req, res)=>{
     res.json({
          "name":"furqan",
          "age": "50"
     })
})
app.post('/about', (req, res)=>{
     res.json({
          "name":"Sonu",
          "age": "23"
     })
})
app.post('/category', (req, res)=>{
     res.json({
          "name":"Monu",
          "age": "24"
     })
})
app.post('/login', (req, res)=>{
     res.json({
          "name":"Tonu",
          "age": "25"
     })
})

/* PUT***** */
app.put('/home', (req, res)=>{
     res.send("This is PUT Method")
})

app.put('/about', (req, res)=>{
     res.send("This is PUT Method")
})
app.put('/contact', (req, res)=>{
     res.send("This is PUT Method")
})
app.put('/user', (req, res)=>{
     res.send("This is PUT Method")
})
app.put('/login', (req, res)=>{
     res.send("This is PUT Method")
})

/* PATCH**** */
app.patch('/home', (req, res)=>{
     res.send("This is PATCH Method")
})
app.patch('/about', (req, res)=>{
     res.send("This is PATCH Method")
})
app.patch('/contact', (req, res)=>{
     res.send("This is PATCH Method")
})
app.patch('/user', (req, res)=>{
     res.send("This is PATCH Method")
})
app.patch('/login', (req, res)=>{
     res.send("This is PATCH Method")
})

/* DELETE**** */
app.delete('/home', (req, res)=>{
     res.send("This is DELETE Method")
})
app.delete('/about', (req, res)=>{
     res.send("This is DELETE Method")
})
app.delete('/contact', (req, res)=>{
     res.send("This is DELETE Method")
})
app.delete('/user', (req, res)=>{
     res.send("This is DELETE Method")
})
app.delete('/login', (req, res)=>{
     res.send("This is DELETE Method")
})

/* ALL */
app.all('/home', (req, res)=>{
     res.send("This is ALL Method")
})
app.all('/contact', (req, res)=>{
     res.send("This is ALL Method")
})
app.all('/about', (req, res)=>{
     res.send("This is ALL Method")
})
app.all('/user', (req, res)=>{
     res.send("This is ALL Method")
})
app.all('/login', (req, res)=>{
     res.send("This is ALL Method")
})



app.listen(PORT, ()=>{
     console.log(`Server started on http://localhost:${PORT}`)
})