import data from "../data.json" with {type : "json"}

export const all = (req, res) => {
     const apiData = data.map((data) => data)
     res.send(apiData)
}

export const find = (req, res) => {
     const id = Number(req.params.id)
     // console.log(id)
     const products = data.find((product) => product.id === id)
     // console.log(products)
     res.send(products)
}

export const update = (req, res) => {
     const id = Number(req.params.id)
     const {title, price, description, category} = req.body

     const product = data.find((item) => item.id === id)
     console.log("Before update", product)

     if(!product){
          return res.status(404).json({message : "Product not found"})
     }

     if(title !== undefined) product.title = title
     if(price !== undefined) product.price = price
     if(description !== undefined) product.description = description
     if(category !== undefined) product.category = category

     res.status(200).json({message: "Product updated successfully!", product})
     console.log(product)
}

export const deleteit = (req, res) => {
     const id = Number(req.params.id)
     const productIndex = data.findIndex((item) => item.id === id)

     if(productIndex === -1){
          return res.status(404).json({message : "product not found"})
     }

     const deleteProduct = data.splice(productIndex, 1)
     res.status(200).json({
          message : "Product is deleted successfully!",
          product : deleteProduct[0]
     })
}
