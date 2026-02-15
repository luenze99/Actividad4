const express = require('express');
const Product = require('../models/Products');
const {verifyToken, checkRol} = require('../middlewares/autentication');

const router = express.Router();

//POST producto (Solo Admin)
router.post("/", verifyToken, checkRol(['admin']), async (req, res)=>{
    const product = await Product.create(req.body);
    res.status(201).json(product);
});

//READ ALL 
router.get("/", verifyToken, async (req, res)=>{
    const products = await Product.find();
    res.status(200).json(products);
});

//READ ONE
router.get("/:id", verifyToken, async (req, res)=>{
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({message: "Producto inexistente"});
    res.status(200).json(product);
});

//UPDATE
router.put("/:id", verifyToken, async (req, res)=>{
    try{
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Producto inexistente" });
        //Actualizar el stock (si es user, ya que es una de las reglas)
        if (req.user.role === 'user'){
            product.stock = req.body.stock;
            await product.save();
            return res.status(200).json(product);
        }
        //Modificar cualquier campo (solo si es admin)
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );
        res.status(200).json(updatedProduct);
    } catch (error){
        res.status(404).json({ message:"Producto inexistente"});
    }
});

//DELETE (solo Admin)
router.delete("/:id", verifyToken, checkRol(['admin']), async (req, res)=>{
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({message: "Producto inexistente"});
    res.status(204).send();
});

module.exports = router;