const mongoose = require('mongoose')
const Joi = require('joi')


const paymentSchema = new mongoose.Schema({
    contract: { type: mongoose.Schema.Types.ObjectId, ref: 'Contract', required: true },
    amount: { type: Number, required: true, min: 0 },
    method: { type: String, enum: ["cash", "card"], required: true },
    payment: {type: Date, default: Date.now}
})

const Payment = mongoose.model('Payment', paymentSchema)

const paymentValidator = Joi.object({
    
    contract: Joi.string().required(),
    amount: Joi.number().min(0).required(),
    method: Joi.string().valid("cash", "card").required(),
    paymentDate: Joi.date().optional()
})

module.exports = {Payment, paymentValidator}