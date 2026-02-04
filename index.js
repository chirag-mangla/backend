require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!!!!!')
})
app.get('/tea', (req, res) => {
    res.send('Hello friedns chai pe loo')
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})