import express from "express";
import protect from "../Middlewares/AuthMiddleware.js";
import { addCourse, addHackathon } from "../Controllers/IntegrationController.js";


const router = express.Router()

router.post("/addHackathon", protect, addHackathon)
router.post("/addCourse", protect, addCourse)

export default router;