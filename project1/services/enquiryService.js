import enquiryModel from "../model/enquiryModel.js"

export const createEnquiry = async (body) => {
     const {shopSellerName, doYouHaveGST, GST, doYouHaveShop, shopName, productDetails, mobileNumber, whichProductYouHaveToSell} = body
     const enquiry1 = new enquiryModel({
          shopSellerName: shopSellerName,
          doYouHaveGST: doYouHaveGST,
          GST: GST, 
          doYouHaveShop: doYouHaveShop,
          shopName: shopName,
          productDetails: productDetails,
          mobileNumber: mobileNumber,
          whichProductYouHaveToSell: whichProductYouHaveToSell
     })
     try {
          await enquiry1.save()
          console.log("Enquiry accepted successfully!")
     } catch (error) {
          console.log("Error in accepting enquiry", error)
     }
}

export const fetchEnquiry = async () => {
     try {
          const allEnquiry = await enquiryModel.find({})
          console.log("Enquiries fetched successfully")
          return allEnquiry
     } catch (error) {
          console.log("Error in fetching enquiries", error)
     }
}