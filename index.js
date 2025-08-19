const mongoose = require('mongoose')
const express = require('express')
const brandRooute = require('./routes/brand')
const categoroyRoute = require('./routes/category')
const productRoute = require('./routes/product')
const customerRoute = require('./routes/customer')
const paymentRoute = require("./routes/payment")
const contractRoute = require('./routes/contract')

const app = express()
app.use(express.json())

app.use('/api/brand', brandRooute)
app.use('/api/category', categoroyRoute)
app.use('/api/product', productRoute)
app.use('/api/customer', customerRoute)
app.use('/api/payment', paymentRoute)
app.use('/api/contract', contractRoute)

mongoose.connect('mongodb://127.0.0.1:27017/exam_2')
    .then(() => { console.log('connected to db'); })
    .catch((e) => { console.log(e); })


app.listen(3000, () => { console.log('server strated'); })

