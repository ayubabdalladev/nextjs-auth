import mongoose from "mongoose";

// It's a good practice to use environment variables for your database connection string.
// Make sure to create a .env.local file in the root of your project and add your MONGO_URI.
// Example: MONGO_URI=mongodb://localhost:27017/mydatabase

const connectDB = async () => {
  if (mongoose.connections[0].readyState) {
    // Use current db connection
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI!, {
      // useNewUrlParser: true, // These options are deprecated in newer versions of mongoose
      // useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;
