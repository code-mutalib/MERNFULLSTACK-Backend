import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
     orderID: {
          type: String,
          required: true
     },
     customerName: {
          type: String,
          required: true
     },
     mobileNumber: {
          type: Number,
          required: true
     },
     alternateNumber: {
          type: String
     },
     address: {
          type: String,
          required: true
     },
     landmark: {
          type: String,
          required: true
     },
     pincode: {
          type: String,
          required: true
     },
     products: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
          quantity: {
               type: Number,
               required: true,
               min: 1
          }
     }],
     totalAmount: {
          type: Number,
          required: true
     },
     productDetails: [

     ],
     orderStatus: {
          type: String,
          default: "New Order",
          enum: ["New Order", "order-verified", "Dispatched", "order-cancelled","Delivered"]
     },
     feedback: {
          type: String,
          trim: true,
     }
},{timestamps: true})

const Order = mongoose.model("Order", orderSchema)

export default Order