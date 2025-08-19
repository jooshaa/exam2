module.exports = (req, res, next)=>{
    const { month } =  req.body

    let interestPercentage
    if(month == 5){ interestPercentage = 26}
    else if(month == 10){ interestPercentage = 41}
    else if(month == 15){ interestPercentage = 52}
    else return res.status(400).json({ error: "incorrect date" })

    req.body.totalPrice = (req.body.totalPrice - req.body.initialPayment) * (1 + interestPercentage / 100)
    req.body.monthlyPay = req.body.totalPrice / month

    next()
}