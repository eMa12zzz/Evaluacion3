/*
CAMPOS:
    customerId: String
    quantity: Number
    puchaseDate: Date
    total: Number
    paymentStatus: String
    transactionId: String
*/

import mongoose, { Schema, mongoose } from "mongoose";

const ticketSchema = new Schema({
    customerId: {type:mongoose.Types.ObjectId,
        ref:"clients"
    },
    quantity: { type: Number},
    purchaseDate: { type: Date},
    total: { type: Number},
    paymentStatus: { type: String},
    transactionId: { type: String}
},
{
    timestamps: true,
    strict: false
});

export default mongoose.model("tickets", ticketSchema);