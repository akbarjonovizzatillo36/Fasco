import { Types } from 'mongoose';

export interface View {
    _id: Types.ObjectId | string;
    viewRefId: Types.ObjectId | string;
    memberId: Types.ObjectId | string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ViewInput {
    viewRefId: Types.ObjectId | string;
    memberId: Types.ObjectId | string;
}