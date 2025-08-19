const mongoose = require('mongoose')
const Joi = require('joi')
const { ObjectId, Timestamp } = require('bson')
const { Brand } = require('./brand')


const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, },
    stock: { type: String, default: 0 },

    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand', required: true } },
    {timestamp: true})

const Product = mongoose.model("Product", productSchema);

const productValidator = Joi.object({
   
    name: Joi.string().min(2).max(50).required(),
    price: Joi.number().positive().required(),
    stock: Joi.number().min(0),
    category: Joi.string().hex().length(24).required(),
    brand: Joi.string().hex().length(24).required()
})

module.exports = { Product, productValidator };