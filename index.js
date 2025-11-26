require('dotenv').config()
const express = require('express')  // obj of express

const app = express()   //variable using app, have all functionality of express

// const port = 3000   //virtual port to run/listen app

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res) => {
    res.send("Twitter route")
})

app.get("/login",(req,res) => {
    res.send('<h1>Login...</h1>')
})

app.get("/youtube",(req,res) =>{
    res.send('<h2>Youtube</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})