// importing packages
const express = require("express");
const mongoose = require('mongoose');

const app = express();

// middleware
app.use(express.json());

// importing files
const ProductCRUDApis = require('./ProductCRUDApis');
const { seedProducts } = require('./ProductCRUDFunctions');

// routes
app.use("/product", ProductCRUDApis);

// mongo connection
mongoose.connect('mongodb://localhost:27017/testDB')
    .then(async () => {
        console.log('Mongo connected');
        await seedProducts();
    })
    .catch(err => console.log(err));

    // start server AFTER mongo
const port = 2000;
app.listen(port, () => console.log(`Server running on port ${port}`));
