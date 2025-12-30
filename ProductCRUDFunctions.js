//for json file
// const products = require("./Products.json");
// const { json } = require('body-parser');
const fs = require('fs');
const Products = require('./models/Product'); // Mongoose model

const seedProducts = async () => {
    const data = fs.readFileSync('./Products.json','utf8');
    const productsData = JSON.parse(data);
    await Products.insertMany(productsData);
    console.log('Products inserted');
}

//get all
async function GetAllProducts (res) {
    const products = await Products.find();
    res.status(200).json(products);
};

//get by id
async function GetProductById (id, res) {
    const product = await Products.findById(id);
    res.status(200).json(product);
};

//create product
async function createProduct (req,res) {
    const {id,name,price,stock}=req.body
    const newProducts=await Products.create({id,name,price,stock});
    res.status(200).json(newProducts);
};

//update products
async function updateProduct ({name},req,res) {
    const {price,stock}=req.body
    const newProducts=await Products.updateMany({name},{price,stock},{new:true});
    res.status(200).json(newProducts);
};

//delete products
async function deleteProducts({name},res){
    const newProducts=await Products.deleteMany({name},{new:true});
    res.status(200).json(newProducts);
};

module.exports = { seedProducts, GetAllProducts, GetProductById,createProduct,updateProduct,deleteProducts };
