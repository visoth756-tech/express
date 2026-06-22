import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONG0_URL);

    console.log("Mongoose Connect")
  } catch (error) {
    console.log(error)
  }
}

export default connectDB;