import mongoose from 'mongoose';

const connectdb = async (DBURL) => {
  if (!DBURL) {
    console.log('DBURL is missing in .env file');
    process.exit(1);
  }
  try {
    const instanceDB = await mongoose.connect(DBURL);
    console.log('MongoDB connected Successfully!', instanceDB.connection.host);
  } catch (error) {
    console.log('Error in mongoDB', error);
    process.exit(1);
  }
};

export default connectdb;
