import ClothModel from "../model/clothModel.js"

export const createCloths = async () => {
     const cloth1 = new ClothModel({
          name: "Classic Cotton T-Shirt",
          category: "Tops",
          type: "T-shirt",
          color: "Nacy blue",
          size: ["S", "M", "L", "XL"],
          prize: 1900
     })
     try {
          await cloth1.save()
          console.log("Data created Successfully!")
     } catch (error) {
          console.log("Error has been Found", error)
     }
}


export const readCloth = async () => {
     try {
          const result = await ClothModel.findOne({name : "Classic Cotton T-Shirt"})
          console.log(result)
     } catch (error) {
          console.log("Error has occured!", error)
     }
}

export const insertCloth = async () => {
     try {
          const result = await ClothModel.insertOne({
               name: "Slim Fit Denim Jeans",
               category: "Bottoms",
               type: "Jeans",
               color: "Light Wash",
               size: ["28x30", "30x32", "32x32", "34x34"],
               price: 45.50
          })
     } catch (error) {
          console.log("Failed to insert data!")
     }
}

export const updateCloth = async () => {
     try {
          const result = await ClothModel.findByIdAndUpdate("694badb0befbfa8372433450", {
               name: "Classic Cotton Shirt",
               category: "Tops",
               type: "shirt",
               color: "blue",
               size: ["S", "M", "L", "XL"],
               prize: 1000
          },{new: true})
     } catch (error) {
          console.log("Failed to insert data!")
     }
}

export const deleteCloth = async () => {
     try {
          const result = await ClothModel.deleteOne({name : "Slim Fit Denim Jeans"})
          console.log(result)
     } catch (error) {
          console.log("Error has occured", error)
     }
}