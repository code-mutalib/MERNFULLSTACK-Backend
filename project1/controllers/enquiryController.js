import enquiryModel from '../model/enquiryModel.js';
import { createEnquiry, fetchEnquiry } from '../services/enquiryService.js';

export const acceptEnquiry = async (req, res) => {
  try {
    const enquiry = await createEnquiry(req.body);
    const existingGST = enquiryModel.findOne({ GST: req.body.GST });
    if (existingGST) {
      res.status(400).send({ message: 'Same GST is not allowed' });
    }
    res.status(200).send({ status: 'success', message: 'Enquiry accepted' });
    console.log(enquiry);
  } catch (error) {
    console.log('error in contoller', error);
  }
};

export const getEnquiry = async (req, res) => {
  try {
    const enquiry = await fetchEnquiry();
    res.status(200).json(enquiry);
  } catch (error) {
    res.json({ message: 'Error in controller', err: error });
    console.log('Error in controller getEnquiry');
  }
};
