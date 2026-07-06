import express from "express";
import { runAutomation } from "../controllers/automationController.js";

const router = express.Router();

router.post("/apply", runAutomation);

export default router;