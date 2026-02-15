const express = require('express');
const router = express.Router();
const User = require('../models/Users');
const jwt = require('jsonwebtoken');
const {CONTRA} = require('../middlewares/autentication');

router.post("/login", async (req, res)=>{
    const {email, password} = req.body;
    const user = await User.findOne({email, password});
    if (!user) return res.status(401).json({message: "Login incorrecto"});

    const token = jwt.sign(
        {id: user._id, role: user.rol}, 
        CONTRA, 
        {expiresIn: '30m'} //Expiración de 30 mins
    );

    res.status(200).json({
        token: token,
        role: user.rol
    });
});
module.exports = router;