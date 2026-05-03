import { createMobile, readMobile,  } from "../services/mobileService.js"

export const createMobile = async (req, res) => {
     try {
          await createMobile(req.body)
          res.status(201).send({message: "Cloth created successfully!"})
     } catch (error) {
          res.status(400).send({message: "Error creating cloth", error: error.message})
     }
}

export const listMobile = async (req, res) => {
     try {
          const mobiles = readMobile()
          res.status(200).send({message: "List of Cloths", data: mobiles})
     } catch (error) {
          res.status(400).send({message: "Error feching cloths data", error: error.message})
     }
}