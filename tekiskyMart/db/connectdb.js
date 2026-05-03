import mongoose from "mongoose";

const connectdb = async (DBURL, DBNAME) => {
  try {
    const instancedb = await mongoose.connect(`${DBURL}${DBNAME}`);
    console.log("MongoDb connected Successfully!", instancedb.connection.host);
  } catch (error) {
    console.log("Error in connceting MongoDB", error);
  }
};

export default connectdb;
