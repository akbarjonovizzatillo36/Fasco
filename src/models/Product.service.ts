import ProductModel from '../schema/Product.model';
import { Product, ProductInput, ProductUpdateInput } from '../libs/types/product';
import Errors, { HttpCode, Message } from '../libs/Errors';
import { shapeIntoMongooseObjectId } from '../libs/config';

class ProductService {
  private readonly productModel;

  constructor() {
    this.productModel = ProductModel;
  }

  /** SPA - API **/

  public async getProductList(): Promise<Product[]> {
    const result = await this.productModel
      .find({ productStatus: 'PROCESS' })
      .lean<Product[]>()
      .exec();

    if (!result.length)
      throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);

    return result;
  }

  public async getSingleProduct(id: string): Promise<Product> {
    id = shapeIntoMongooseObjectId(id);

    const result = await this.productModel
      .findByIdAndUpdate(id, { $inc: { productViews: 1 } }, { new: true })
      .lean<Product>()
      .exec();

    if (!result)
      throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);

    return result;
  }

  /** SSR - Admin Panel **/

public async getAllProducts(): Promise<Product[]> {
    const result = await this.productModel
        .find()
        .lean<Product[]>()
        .exec();

    return result;
}

  public async createNewProduct(input: ProductInput): Promise<Product> {
    try {
      const result = await this.productModel.create(input);
      return result.toObject() as Product;
    } catch (err) {
      console.error('Error, model:createNewProduct', err);
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
    }
  }

  public async updateChosenProduct(
    id: string,
    input: ProductUpdateInput
  ): Promise<Product> {
    id = shapeIntoMongooseObjectId(id);

    const result = await this.productModel
      .findByIdAndUpdate(id, input, { new: true })
      .lean<Product>()
      .exec();

    if (!result)
      throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED);

    return result;
  }

  public async deleteChosenProduct(id: string): Promise<Product> {
    id = shapeIntoMongooseObjectId(id);

    const result = await this.productModel
      .findByIdAndUpdate(id, { productStatus: 'DELETE' }, { new: true })
      .lean<Product>()
      .exec();

    if (!result)
      throw new Errors(HttpCode.NOT_MODIFIED, Message.DELETE_FAILED);

    return result;
  }
}

export default ProductService;
