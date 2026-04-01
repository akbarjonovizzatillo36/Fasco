import { Types } from 'mongoose';
import { OrderStatus, OrderItemStatus } from '../enums/order.enum';

export interface OrderItem {
    _id: Types.ObjectId | string;
    itemQuantity: number;
    itemPrice: number;
    orderId: Types.ObjectId | string;
    productId: Types.ObjectId | string;
    createdAt: Date;
    updatedAt: Date;
}

export interface OrderItemInput {
    itemQuantity: number;
    itemPrice: number;
    orderId?: Types.ObjectId | string;
    productId: Types.ObjectId | string;
}

export interface Order {
    _id: Types.ObjectId | string;
    orderTotal: number;
    orderDelivery: number;
    orderStatus: OrderStatus;
    memberId: Types.ObjectId | string;
    createdAt: Date;
    updatedAt: Date;
}

export interface OrderInput {
    orderTotal: number;
    orderDelivery: number;
    orderStatus?: OrderStatus;
    memberId?: Types.ObjectId | string;
}