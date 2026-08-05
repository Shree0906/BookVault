import mongoose from "mongoose";

const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    console.log("Database connected successfully.");
  } catch (error) {
    console.error("Failed to connect to the database.", error);
    process.exit(1);
  }
};

export default connectDatabase;