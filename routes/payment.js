const express = require('express')
const { Payment, paymentValidator } = require('./../models/payment')

const router = express.Router()

router.post('/', async (req, res) => {

    const { error } = paymentValidator.validate(req.body)
    if (error) res.status(400).json(error)
    try {
        let newPayment = new Payment(req.body)
        await newPayment.save()
        res.json(newPayment)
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
        let data = await Payment.find(filter)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }

})

router.get('/:id', async (req, res) => {
    try {
        let data = await Payment.findById(req.params.id)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }

})

router.patch("/:id", async (req, res)=>{
    
    try{
        const {error} = paymentValidator.validate(req.body)
        if(error)res.status(400).json(error.message)

        let data = await Payment.findByIdAndUpdate(req.params.id, req.body)
        res.json(data)
    }
    catch(e){res.status(400).json(e.message)}
})




router.delete('/:id', async (req, res) => {
    
    try{
        const deleted = await Payment.findByIdAndDelete(req.params.id, {new: true})
        res.json(deleted)
    }
    catch(e){res.status(400).json(e.message)}

})

module.exports = router