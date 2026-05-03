import { createOrder } from "../services/orderService.js"

export const addOrder = async (req, res) => {
     try {
          await createOrder(req.body)
          res.status(201).send({status: "success", message: "Order saved Successfully!"})
     } catch (error) {
          console.log("Error in saveOrder", error)
          res.status(500).send({status: "Failed", message:"Error in controller"})
     }
}