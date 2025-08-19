const Joi = require('joi')
const mongoose = require('mongoose')


const customerSchema = new mongoose.Schema({
    name:{type: String, required: true, trim: true},
    phone: {type: String, required: true, unique: true},
    passport: {type: String, required: true, unique: true}
})

const Customer = mongoose.model("Customer", customerSchema)

const customerValidator = Joi.object({
    name: Joi.string().min(2).max(32).required(),
    phone: Joi.string().replace(/\s+/g, '').replace(/[-()]/g, '').pattern(/^[0-9]{9,16}$/).required(),
    passport: Joi.string().alphanum().min(5).max(12).required()
})

module.exports = { Customer, customerValidator }

