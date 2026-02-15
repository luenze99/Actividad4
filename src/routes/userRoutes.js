const express = require('express');
const router = express.Router();
const User = require('../models/Users');

router.post('/', async (req, res)=>{
    try{
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json(newUser);
    }catch (error) {
        res.status(400).json({ message:"Error al crear usuario",error});
    }
});

router.get('/', async (req, res)=>{
    const users = await User.find();
    res.json(users);
});

module.exports = router;