import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool as db } from "../config/db.js";
import dotenv from "dotenv";

dotenv.config();

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const [rows] = await db.query("SELECT * FROM admin WHERE email = ?", [email]);
    if (rows.length === 0) return res.status(404).json({ message: "Admin not found" });

    const admin = rows[0];
    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: admin.id, email: admin.email }, 
      process.env.JWT_SECRET || "supersecret123", 
      { expiresIn: '1d' }
    );

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const registerAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and Password are required" });
    }

    const [existing] = await db.query("SELECT * FROM admin WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await db.query("INSERT INTO admin (email, password) VALUES (?, ?)", [email, hashedPassword]);

    res.status(201).json({ message: "Admin registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};