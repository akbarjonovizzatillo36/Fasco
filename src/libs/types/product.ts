import { Types } from 'mongoose';
import { ProductCollection, ProductSize, ProductStatus } from '../enums/product.enum';

export interface Product {
  _id: Types.ObjectId | string; 
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productSize: ProductSize;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  productBrand?: string;
  productSalePrice?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductInput {
  productStatus?: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productSize?: ProductSize;
  productDesc?: string;
  productImages?: string[];
  productViews?: number;
  productBrand?: string;
  productSalePrice?: number;
}

export interface ProductUpdateInput {
  _id?: Types.ObjectId | string; 
  productStatus?: ProductStatus;
  productCollection?: ProductCollection;
  productName?: string;
  productPrice?: number;
  productLeftCount?: number;
  productSize?: ProductSize;
  productDesc?: string;
  productImages?: string[];
  productViews?: number;
  productBrand?: string;
  productSalePrice?: number;
}