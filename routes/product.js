const express = require('express')
const {Product, productValidator} = require('./../models/product')
const router = require('./category')
// const upload = require('../middleware/upload')


const app = express.Router()

app.post('/', async (req, res)=>{
    let data = req.body
    const { error } = productValidator.validate(data);
    if (error) { res.status(400).send({ error: error.details[0].message }) }

        try {
        const newProduct = new Product(data)
        await newProduct.save()
        res.json(newProduct)
    } catch (e) { res.status(501).json(e.message) }

})


app.get('/search', async (req, res) => {
    const { category, brand, minPrice, maxPrice } = req.query
    const filter = {}

    if (category) filter.category = category
    if (brand) filter.brand = brand
    if (minPrice || maxPrice) {
        filter.price = {}
        if (minPrice) filter.price.$gte = Number(minPrice)
        if (maxPrice) filter.price.$lte = Number(maxPrice)
    }

    try {
        const products = await Product.find(filter)
            .populate('brand')
            .populate('category')
        res.json(products)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
})



app.get('/', async (req, res) => {
    const filter = {}
    const { name, price, stock, page = 1, take = 10 } = req.query

    if (name) filter.name = name.toLowerCase()
    if (price) filter.price = price
    if (stock) filter.stock = stock

    try {
        const data = await Product.find(filter).skip((page - 1) * take).limit(take)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }
})

app.get('/:id', async (req, res) => {
    try {
        const data = await Product.findById(req.params.id)
        res.json(data)
    } catch (e) { res.status(400).json(e.message) }
})

app.patch("/:id", async (req, res)=>{
    const id = req.params.id
    const data = req.body
    
    try{
        // const {error} = productValidator.validate(data)
        // if (error) { res.status(400).send({ error: error.details[0].message }) }

        const info = await Product.findByIdAndUpdate(id, data)
        res.json(info)
    }catch(e){res.status(400).json(e.message)}
})

app.delete('/:id', async (req, res)=>{
    try{
        let data = await Product.findByIdAndDelete(req.params.id)
        if(!data){res.json('not found')}
        res.json(data)
    }catch(e){res.status(400).json(data)}
})


// app.post("/", upload.single("img"), async(req, res)=>{
//     try {
//         let data = req.body
//         if (req.file) {
//             data.image = req.file.filename
//         }

//         const { error } = productValidator.validate(data)
//         if (error) return res.status(400).json({ error: error.details[0].message })

//         const newProduct = new Product(data)
//         await newProduct.save()
//         res.json(newProduct)
//     } catch (e) {
//         res.status(400).json({ error: e.message })
//     }
// })

module.exports = app
