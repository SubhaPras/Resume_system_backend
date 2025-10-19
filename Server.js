import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./Config/DataBase.js";
import UserRoutes from "./Routes/UserRoutes.js"
import ResumeRoutes from "./Routes/ResumeRoutes.js"
import IntegrationRoutes from "./Routes/IntegrationRoutes.js"

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Connect DB
connectDB();

app.use('/api/user', UserRoutes)
app.use('/api/resume', ResumeRoutes)
app.use('/api/integrate', IntegrationRoutes)

app.get("/", (req, res) => {
  res.send("Working");
});


app.listen(3000, () => console.log("Server is running at http://localhost:3000"));
