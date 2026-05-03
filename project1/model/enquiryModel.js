import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema({
     shopSellerName: {
          type: String,
          required: true
     },
     doYouHaveGST: {
          type: Boolean,
          required: true
     },
     GST:{
          type: String,
          required: true,
          unique: true
     },
     doYouHaveShop: {
          type: Boolean,
          required: true
     },
     shopName: {
          type: String
     },
     productDetails: {
          type: String,
          required: true
     },
     mobileNumber: {
          type: Number,
          required: true,
          unique: true
     },
     whichProductYouHaveToSell: {
          type: String,
          required: true
     }
},{timestamps: true})

const enquiryModel = mongoose.model("enquiry", enquirySchema)

export default enquiryModel