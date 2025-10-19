import express from "express";
import protect from '../Middlewares/AuthMiddleware.js'
import { convertToATSResume, createResume, deleteResume, getResume, updateResume } from "../Controllers/ResumeController.js";

const router = express.Router()

router.post("/createResume", protect, createResume)
router.put("/updateResume", protect, updateResume)
router.get("/readResume", protect, getResume)
router.post("/deleteResume", protect, deleteResume)
router.get("/getAtsResume", protect, convertToATSResume)


export default router;