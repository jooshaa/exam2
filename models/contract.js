const mongoose = require('mongoose')
const Joi = require('joi')


const contractSchema = new mongoose.Schema({
    customer: {type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true},
    product: {type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true},
    month: {type: Number, enum: [5, 10, 15], required: true},
    initialPayment: {type: Number, required: true},
    totalPrice: {type: Number, required: true},
    monthlyPay: {type: Number},
    createdAt: {type: Date, default: Date.now}
})

const Contract = mongoose.model("Contract", contractSchema)

const contractValidator = Joi.object({
    customer: Joi.string().required(),
    product: Joi.string().required(),
    month: Joi.number().valid(5, 10, 15).required(),
    initialPayment: Joi.number().min(0).required(),
    totalPrice : Joi.number().min(0).optional(),
    monthlyPay: Joi.number().min(0).optional()
})

module.exports = {Contract, contractValidator}