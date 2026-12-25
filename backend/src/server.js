import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./config/db/connectToDB.js";
import userRoutes from "./routes/userRoutes.js";
const app = express();

connectDB();
app.use(
  cors({
    origin: process.env.mode == "development" ? true : process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Running...");
});

app.use("/api/v1/auth", userRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is Running on Port ${PORT}...`);
});
