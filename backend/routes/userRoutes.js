import express from "express";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "../controllers/userController.js";
import { authAdmin } from "../middleware/authAdmin.js";

const router = express.Router();

router.get("/", authAdmin, getUsers);
router.post("/", authAdmin, createUser);
router.put("/:id", authAdmin, updateUser);
router.delete("/:id", authAdmin, deleteUser);

export default router;