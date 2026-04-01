import express from 'express';
const router = express.Router();
import memberController from './controllers/member.controller';
import productController from './controllers/product.controller';

// SPA API endpoints

// Member
router.post('/login', memberController.login);
router.post('/signup', memberController.signup);

// Products
router.get('/products', productController.getProductList);
router.get('/products/:id', productController.getSingleProduct);

export default router;
