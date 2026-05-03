import express from "express"
import {acceptEnquiry, getEnquiry} from "../controllers/enquiryController.js"

const enquiryRouter = express.Router()

enquiryRouter.post("/enquiry", acceptEnquiry)
enquiryRouter.get("/getEnquiry", getEnquiry)

export default enquiryRouter