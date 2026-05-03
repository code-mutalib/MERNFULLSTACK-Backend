import mongoose from "mongoose"

//Defining a Schema
const mobileSchema = new mongoose.Schema({
     name: String,
     model: String,
     price: Number,
     ram: String,
     storage: String
})

//creating a model
const MobileModel = mongoose.model("Mobile", mobileSchema)
export default MobileModel