import mongoose from "mongoose"

const connectdb = async (DBURL, DBNAME) => {
     try {
          const instance = await mongoose.connect(`${DBURL}/${DBNAME}`)
          console.log("MongoDB connected Successfully!", instance.connection.host)
     } catch (error) {
          console.log("MongoDB Connection Failed!", error)
     }
}

export default connectdb;