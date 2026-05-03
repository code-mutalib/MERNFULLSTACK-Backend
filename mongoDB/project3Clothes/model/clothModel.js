import mongoose from "mongoose"

//creating Schema
const clothSchema = new mongoose.Schema({
     name: String,
     category: String,
     type: String,
     color: String,
     size: [],
     prize: Number
})

//creating model
const ClothModel = mongoose.model("Cloths", clothSchema)
export default ClothModel;