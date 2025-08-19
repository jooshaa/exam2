const express = require('express')
const { Brand, BrandValidator } = require('./../models/brand')

const router = express.Router()

router.post('/', async (req, res) => {
    let data = req.body
    const { error } = BrandValidator.validate(data);
    if (error) { res.status(400).send({ error: error.details[0].message }) }

    try {
        const newBrand = new Brand(data)
        await newBrand.save()
        res.json(newBrand)
    } catch (e) { res.status(501).json(e.message) }
})

router.get('/', async (req, res) => {
    const filter = {}
    const { name, page = 1, take = 10 } = req.query

    if (name) filter.name = name.toLowerCase()

    try {
        const data = await Brand.find(filter).skip((page - 1) * take).limit(take)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }
})

router.get('/:id', async (req, res) => {
    try {
        const data = await Brand.findById(req.params.id)
        res.json(data)
    } catch (e) { res.status(400).json(e.message) }
})


router.patch("/:id", async (req, res)=>{
    const id = req.params.id
    const data = req.body
    
    try{
        const {error} = BrandValidator.validate(data)
        if (error) { res.status(400).send({ error: error.details[0].message }) }

        const info = await Brand.findByIdAndUpdate(id, data)
        res.json(info)
    
    }catch(e){res.status(400).json(e.message)}
})

router.delete('/:id', async (req, res)=>{
    try{
        let data = await Brand.findByIdAndDelete(req.params.id)
        if(!data){res.json('not found')}
        res.json(data)
    }catch(e){res.status(400).json(data)}
})


module.exports = router