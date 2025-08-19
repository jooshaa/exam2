const mongoose = require('mongoose')
const Joi = require('joi')

const BrandSchema = new mongoose.Schema({
    name: String,
    image: String,
    description: String
})
const Brand = mongoose.model("Brand", BrandSchema)

const BrandValidator = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    image: Joi.string().uri().optional(),
    description: Joi.string().max(255).optional()
})

module.exports = { Brand, BrandValidator }