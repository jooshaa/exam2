const mongoose = require('mongoose')
const Joi = require('joi')

const CategorySchema = new mongoose.Schema({
    name: String
})

const Category = mongoose.model('Category', CategorySchema)

const CategoryValidator = Joi.object({
    name: Joi.string().min(2).max(100).required()
})

module.exports = { Category, CategoryValidator }