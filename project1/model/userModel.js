import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
     firstName: {
          type: String,
          required: true,
          trim: true
     },
     lastName: {
          type: String,
          required: true,
          trim: true
     },
     mobileNumber: {
          type: String,
          required: true,
          unique: true,
          trim: true
     },
     email: {
          type: String,
          required: true,
          unique: true,
          trim: true,
          lowercase: true
     },
     
},{timestamps: true})