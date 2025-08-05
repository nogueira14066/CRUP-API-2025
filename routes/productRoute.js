const express = require('express')
const Product = require('../models/productModel');
const { getProducts, getProduct, CreateProduct, deleteProduct, updateProduct } = require('../controllers/productController');


const router = express.Router();

//fetch or get data from MongoDB, ALL PRODUCTS
router.get('/', getProducts)

//fetch or get data from MongoDB, ONE PRODUCT
router.get('/:id', getProduct)

//SALVAR PRODUTO NO MONGODB, SAVE DATA/INFO IN DATABASE
router.post('/', CreateProduct)

//update or edit a product
router.put('/:id', updateProduct)

//delete a product/apagar
router.delete('/:id', deleteProduct)


//TESTE
// router.post('/product', (req, res) =>{
//     console.log(req.body);
//     res.send(req.body)
// })

module.exports = router