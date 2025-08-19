const express = require('express')
const { Customer, customerValidator } = require('./../models/customer')

const router = express.Router()

router.post('/', async (req, res) => {

    const { error } = customerValidator.validate(req.body)
    if (error) res.status(400).json(error)
    try {
        let newCustomer = new Customer(req.body)
        await newCustomer.save()
        res.json(newCustomer)
    }
    catch (e) { res.status(400).json(e.message) }
})

router.get('/', async (req, res) => {
    const filter = {}
    const { take = 10, page = 1, name, phone, passport } = req.query

    if (name) filter.name = name
    if (phone) filter.phone = phone
    if (passport) filter.passport = passport

    try {
        let data = await Customer.find(filter)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }

})

router.get('/:id', async (req, res) => {
    try {
        let data = await Customer.findById(req.params.id)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }

})

router.patch("/:id", async (req, res)=>{
    
    try{
        // const {error} = customerValidator.validate(req.body)
        // if(error)res.status(400).json(error.message)

        let data = await Customer.findByIdAndUpdate(req.params.id, req.body)
        res.json(data)
    }
    catch(e){res.status(400).json(e.message)}
})




router.delete('/:id', async (req, res) => {
    
    try{
        const deleted = await Customer.findByIdAndDelete(req.params.id, {new: true})
        res.json(deleted)
    }
    catch(e){res.status(400).json(e.message)}

})

module.exports = router