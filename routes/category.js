const express = require('express')
const { Category, CategoryValidator } = require('./../models/category')
const e = require('express')

const router = express.Router()

router.post("/", async (req, res)=>{
    let data = req.body
    const {error} = CategoryValidator.validate(data)
    if(error){res.status(400).json(error)}

    try{
        let newCategory = new Category(data)
        await newCategory.save()
        res.json(newCategory)
    }
    catch(e){res.status(400).json(e.message)}
})

router.get('/:id', async (req, res) => {
    try {
        const data = await Category.findById(req.params.id)
        res.json(data)
    } catch (e) { res.status(400).json(e.message) }
})

router.get("/", async (req, res) => {
    let filter = {}
    const { name, take=10, page=1 } = req.query
    if (name) filter.name = name.toLowerCase()

    try{
        const data = await Category.find(filter).skip((page - 1) * take).limit(take)
        res.json(data)
    }
    catch(e){res.status(400).json(e.message)}
})

router.patch("/:id", async (req, res)=>{
    const id = req.params.id
    const data = req.body
    
    try{
        const {error} = CategoryValidator.validate(data)
        if (error) { res.status(400).send({ error: error.details[0].message }) }

        const info = await Category.findByIdAndUpdate(id, data)
        res.json(info)
    }catch(e){res.status(400).json(e.message)}
})


router.delete('/:id', async (req, res)=>{
    try{
        let data = await Category.findByIdAndDelete(req.params.id)
        if(!data){res.json('not found')}
        res.json(data)
    }catch(e){res.status(400).json(data)}
})

module.exports = router 