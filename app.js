import express from "express";
import mongoose from "mongoose";
import userRoutes from "./Routes/userRoutes.js";

const app = express();
const PORT = 5000;

app.use(express.json());

//DB connection//
const connectDB = async () => {
  try {
    await mongoose
      .connect("mongodb://127.0.0.1:27017/first_app")
      .then(() => console.log("Connected!"));
  } catch (error) {
    console.error(`error:${error}`);
    
  }
};
connectDB();

//route
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
