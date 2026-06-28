const express = require('express');
const router = express.Router();
const { 
  createProduct, getProducts, getFarmerProducts, 
  getProductById, updateProduct, deleteProduct, getDashboardStats 
} = require('../controllers/productController');
const { auth, farmerOnly } = require('../middleware/auth');

router.post('/', auth, farmerOnly, createProduct);
router.get('/', getProducts);
router.get('/farmer', auth, farmerOnly, getFarmerProducts);
router.get('/dashboard', auth, farmerOnly, getDashboardStats);
router.get('/:id', getProductById);
router.put('/:id', auth, farmerOnly, updateProduct);
router.delete('/:id', auth, farmerOnly, deleteProduct);

module.exports = router;
