const express = require("express");
const router = express.Router();
const { GetAllProducts, GetProductById,createProduct,updateProduct,deleteProducts } = require("./ProductCRUDFunctions");

// get all
router.get("/", (req, res) => GetAllProducts(res));

// get by id
router.get("/:id", (req, res) => GetProductById(req.params.id, res));

//create product
router.post("/",(req,res)=>{createProduct(req,res)});

//updateProduct
router.put("/:name",(req,res)=>{
    const name=req.params.name;
    updateProduct({name},req,res);
});

//delete product
router.delete("/:name",(req,res)=>{
    const name=req.params.name;
    deleteProducts({name},res);
})

module.exports = router;