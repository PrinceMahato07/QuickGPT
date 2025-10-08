import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({                                                     //   yeh hum transaction ke liye schema define kr rahe hai jisse hum credits ko purchase kr paye  
    userId: {type: mongoose.Schema.Types.ObjectId, ref:"User", required: true},
    planId: {type: String, required: true },
    amount: {type: Number, required: true },
    credits: {type: Number, required: true },
    isPaid: {type: Boolean, default: false },
}, {timestamps: true});

transactionSchema.index({ userId: 1, isPaid: 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);             //  yaha hum Transaction nam ka model banaye hai 

export default Transaction;