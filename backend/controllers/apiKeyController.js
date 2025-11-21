import crypto from "crypto";
import { ApiKey } from "../models/apiKeyModel.js";

export const createKey = async (req, res) => {
  const { user_id, out_of_date } = req.body;

  if (!user_id || !out_of_date) {
    return res.status(400).json({ message: "user_id dan out_of_date wajib diisi" });
  }

  const api_key_value = crypto.randomBytes(32).toString("hex");

  await ApiKey.create(api_key_value, user_id, out_of_date);

  res.json({
    message: "API Key created",
    api_key_value
  });
};
