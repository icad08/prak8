import { pool as db } from "../config/db.js";

export const User = {
  findAll: () => db.query("SELECT * FROM user"),
  create: (first, last, email) =>
    db.query(
      "INSERT INTO user (first_name, last_name, email) VALUES (?,?,?)",
      [first, last, email]
    ),
  update: (id, first, last, email) =>
    db.query(
      "UPDATE user SET first_name=?, last_name=?, email=? WHERE id=?",
      [first, last, email, id]
    ),
  delete: (id) => db.query("DELETE FROM user WHERE id=?", [id])
};
