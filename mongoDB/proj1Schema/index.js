import express from "express"
import mongoose from "mongoose"



//Define a Schema 
const userSchema = new mongoose.Schema({
     name: String,
     email: String,
     password: String,
     age: Number
})

//create a model
const User = mongoose.model("User", userSchema)

//create or insert data
let createUser = async () => {
     let user1 = new User({
          name: "Sayyed Furqan",
          email: "furqan@gmail.com",
          password: 'sdFurqan@123',
          age: 21
     })
     try {
          await user1.save()
          console.log("user created successfully!")
     } catch (error) {
          console.log("Error is Found", error)
     }
}

// createUser()

//read data 
let readUser = async () => {
     try{
          const data = await User.find({name: "John Doe"})
          console.log(data)
     }catch(error){
          console.log()
     }
}
// readUser()

//Update data
let insertUser = async () => {
     try{
          const data = await User.insertOne({
               name: "sonu",
               email: "sonu.dev@gmail.com",
               password: "sonu@123",
               age: 21
          })
          console.log(data)
     }catch(error){
          console.log("Error has occured", error)
     }
}
// insertUser()

//delete user
const deleteUser = async () => {
     try{
          const data = await User.deleteOne({name: "sonu"})
          console.log(data)
     }catch(error){
          console.log("Error has occured", error)
     }
}
// deleteUser()