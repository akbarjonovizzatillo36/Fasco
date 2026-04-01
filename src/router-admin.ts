import express from 'express';
const routerAdmin = express.Router();
import shopController from './controllers/shop.controller';
import productController from './controllers/product.controller';
import memberController from './controllers/member.controller';
import makeUploader from './libs/utils/uploader';

/* Shop Admin */
routerAdmin.get('/', shopController.goHome);

routerAdmin
    .get('/login', shopController.getLogin)
    .post('/login', shopController.processLogin);

routerAdmin
    .get('/signup', shopController.getSignup)
    .post(
        '/signup',
        makeUploader('members').single('memberImage'),
        shopController.processSignup
    );

routerAdmin.get('/logout', shopController.logout);
routerAdmin.get('/check-me', shopController.checkAuthSession);

/* Products */
routerAdmin.get(
    '/product/all',
    shopController.verifyAdmin,
    productController.getAllProducts
);
routerAdmin.post(
    '/product/create',
    shopController.verifyAdmin,
    makeUploader('products').array('productImages', 5),
    productController.createNewProduct
);
routerAdmin.post(
    '/product/:id',
    shopController.verifyAdmin,
    productController.updateChosenProduct
);

/* Users */
routerAdmin.get(
    '/user/all',
    shopController.verifyAdmin,
    memberController.getAllUsers
);

export default routerAdmin;
