const express = require("express");
const productsRoutes = require("./routes/productsRoutes");
const autentRoutes = require("./routes/autentRoutes");
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

//Rutas
app.use("/auth", autentRoutes);
app.use("/products", productsRoutes);
app.use('/users', userRoutes);

module.exports = app;