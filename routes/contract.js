const express = require('express')
const { Contract, contractValidator } = require('./../models/contract')
const calculate = require('./../middleware/calculate')

const router = express.Router()

router.post("/", calculate, async (req, res) => {
    const { error } = contractValidator.validate(req.body)
    try {
        let newContract = Contract(req.body)
        await newContract.save()
        res.json(newContract)
    }
    catch (e) { res.status(400).json(e.message) }
})

router.get('/by-date', async (req, res) => {
    const { start, end } = req.query

    if (!start || !end) {
        return res.status(400).json({ error: "choose date" })
    }

    try {
        const contracts = await Contract.find({
            createdAt: {
                $gte: new Date(start),
                $lte: new Date(end)
            }
        })
        .populate('product')
        .populate('customer')

        res.json(contracts)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
})


router.get('/', async (req, res) => {
    const filter = {}
    const { take = 10, page = 1, month } = req.query

    if (month) filter.month = month

    try {
        let data = await Contract.find(filter).skip((page - 1) * take).limit(take)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }

})

router.get('/:id', async (req, res) => {
    try {
        let data = await Contract.findById(req.params.id)
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }

})

router.patch("/:id", calculate, async (req, res) => {

    try {
        const { error } = contractValidator.validate(req.body)
        if (error) return res.status(400).json(error.message)

        let data = await Contract.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.json(data)
    }
    catch (e) { res.status(400).json(e.message) }
})


router.delete('/:id', async (req, res) => {

    try {
        const deleted = await Contract.findByIdAndDelete(req.params.id, { new: true })
        res.json(deleted)
    }
    catch (e) { res.status(400).json(e.message) }

})



module.exports = router