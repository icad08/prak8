import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDB } from "./config/initDB.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import apiKeyRoutes from "./routes/apiKeyRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

initDB();

app.use("/admin", adminRoutes);
app.use("/users", userRoutes);
app.use("/apikey", apiKeyRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));