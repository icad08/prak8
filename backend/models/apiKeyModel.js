import { pool as db } from "../config/db.js";

export const ApiKey = {
  create: (api_key_value, user_id, out_of_date) =>
    db.query(
      "INSERT INTO api_key (api_key_value, user_id, out_of_date) VALUES (?,?,?)",
      [api_key_value, user_id, out_of_date]
    ),
  
  findByUser: (user_id) =>
    db.query("SELECT * FROM api_key WHERE user_id=?", [user_id])
};
