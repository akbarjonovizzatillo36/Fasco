import mongoose, { Schema } from 'mongoose';
import { View } from '../libs/types/view';

const viewSchema = new Schema<View>(
    {
        viewRefId: {
            type: Schema.Types.ObjectId,
            required: true,
        },
        memberId: {
            type: Schema.Types.ObjectId,
            ref: 'Member',
            required: true,
        },
    },
    { timestamps: true }
);

viewSchema.index({ viewRefId: 1, memberId: 1 }, { unique: true });

export default mongoose.model<View>('View', viewSchema);