import Order from "../model/orderModel.js"

export const createOrder = async (body) => {
     const {orderID, customerName, mobileNumber, alternateNumber, address, landmark, pincode, products, totalAmount, orderStatus, feedback} = body
     const order1 =  new Order({
          orderID: orderID,
          customerName: customerName,
          mobileNumber: mobileNumber,
          alternateNumber: alternateNumber,
          address: address,
          landmark: landmark,
          pincode: pincode,
          // products: products,
          totalAmount: totalAmount,
          orderStatus: orderStatus,
          feedback: feedback
     })
     try {
          await order1.save()
          console.log("Order Saved successfully!")
     } catch (error) {
          console.log("Error in Services Occured", error)
     }
}