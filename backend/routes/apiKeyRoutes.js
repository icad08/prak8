import express from "express";
import { createKey } from "../controllers/apiKeyController.js";
import { authAdmin } from "../middleware/authAdmin.js";
const router = express.Router();
router.post("/", authAdmin, createKey);
export default router;  