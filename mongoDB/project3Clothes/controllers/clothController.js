import { createCloths, readCloth } from "../services/clothService.js"

export const createcloth = async (req, res) => {
     try {
          await createCloths(req.body)
          res.status(201).send({message: "Cloth created successfully!"})
     } catch (error) {
          res.status(400).send({message: "Error creating cloth", error: error.message})
     }
}

export const listcloth = async (req, res) => {
     try {
          const cloths = readCloth()
          res.status(200).send({message: "List of Cloths", data: cloths})
     } catch (error) {
          res.status(400).send({message: "Error feching cloths data", error: error.message})
     }
}