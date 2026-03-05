import { Schema, model, models } from 'mongoose';

const OrderSchema = new Schema({
    buyerId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    fileUrl: {
        type: String,
        required: true,
    },
    fileName: {
        type: String,
    },
    printSettings: {
        material: { type: String, required: true },
        color: { type: String, required: true },
        infill: { type: Number, required: true }, // Percentage
        layerHeight: { type: Number, required: true }, // mm
    },
    specs: {
        volume: { type: Number }, // cm3
        estimatedWeight: { type: Number }, // grams
    },
    financials: {
        pricePerGram: { type: Number, required: true },
        materialCost: { type: Number, required: true }, // estimatedWeight * pricePerGram
        totalPrice: { type: Number, required: true },
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'printing', 'shipped', 'delivered', 'cancelled', 'refunded'],
        default: 'pending',
    },
    timeline: [
        {
            status: { type: String },
            timestamp: { type: Date, default: Date.now },
            note: { type: String },
        },
    ],
    paymentInfo: {
        razorpayOrderId: { type: String },
        razorpayPaymentId: { type: String },
        status: { type: String, default: 'pending' }, // pending, paid, failed
    },
    shippingAddress: {
        street: String,
        city: String,
        state: String,
        zip: String,
        country: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Order = models.Order || model('Order', OrderSchema);

export default Order;
