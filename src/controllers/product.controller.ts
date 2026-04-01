import { Request, Response } from 'express';
import { T } from '../libs/types/common';
import { AdminRequest } from '../libs/types/member';
import { ProductInput } from '../libs/types/product';
import ProductService from '../models/Product.service';
import Errors, { HttpCode, Message } from '../libs/Errors';

const productService = new ProductService();
const productController: T = {};

/** SSR - Admin Panel **/

productController.getAllProducts = async (req: Request, res: Response) => {
    try {
        console.log('getAllProducts');
        const data = await productService.getAllProducts();
        res.render('products', { products: data });
    } catch (err) {
        console.log('Error, getAllProducts:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

productController.createNewProduct = async (req: AdminRequest, res: Response) => {
    try {
        console.log('createNewProduct');
        if (!req.files?.length)
            throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);

        const data: ProductInput = req.body;
        data.productImages = req.files?.map((file: Express.Multer.File) =>
            file.path.replace(/\\/g, '/')
        );

        await productService.createNewProduct(data);
        res.send(`<script>alert('Product created successfully!'); window.location.replace('/admin/product/all');</script>`);
    } catch (err) {
        console.log('Error, createNewProduct:', err);
        const message = err instanceof Errors ? err.message : Message.SOMETHING_WENT_WRONG;
        res.send(`<script>alert('${message}'); window.location.replace('/admin/product/all');</script>`);
    }
};

productController.updateChosenProduct = async (req: Request, res: Response) => {
    try {
        console.log('updateChosenProduct');
        const id = req.params.id;
        const result = await productService.updateChosenProduct(id, req.body);
        res.status(HttpCode.OK).json({ data: result });
    } catch (err) {
        console.log('Error, updateChosenProduct:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

productController.deleteChosenProduct = async (req: Request, res: Response) => {
    try {
        console.log('deleteChosenProduct');
        const id = req.params.id;
        const result = await productService.deleteChosenProduct(id);
        res.status(HttpCode.OK).json({ data: result });
    } catch (err) {
        console.log('Error, deleteChosenProduct:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

/** SPA - API **/

productController.getProductList = async (req: Request, res: Response) => {
    try {
        console.log('getProductList');
        const result = await productService.getProductList();
        res.status(HttpCode.OK).json({ data: result });
    } catch (err) {
        console.log('Error, getProductList:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

productController.getSingleProduct = async (req: Request, res: Response) => {
    try {
        console.log('getSingleProduct');
        const id = req.params.id;
        const result = await productService.getSingleProduct(id);
        res.status(HttpCode.OK).json({ data: result });
    } catch (err) {
        console.log('Error, getSingleProduct:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

export default productController;
