import dns from 'node:dns'

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from './routes/authRoutes.js';
import adminRouter from './routes/adminRoutes.js';
import userRouter from './routes/userRoutes.js';

dns.setServers(['8.8.8.8','8.8.4.4'])

dotenv.config();

const app = express();

await connectDB()

app.use(cors());
app.use(express.json())

app.use("/api/auth",router)
app.use("/api/admin",adminRouter);
app.use("/api/user",userRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Running On ${PORT}`);
});