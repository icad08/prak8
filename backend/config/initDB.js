import { pool } from "./db.js";

export const initDB = async () => {
  try {
    const sql = `
      CREATE TABLE IF NOT EXISTS admin (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE,
        password VARCHAR(255)
      );

      CREATE TABLE IF NOT EXISTS user (
        id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(255),
        last_name VARCHAR(255),
        email VARCHAR(255) UNIQUE
      );

      CREATE TABLE IF NOT EXISTS api_key (
        id INT AUTO_INCREMENT PRIMARY KEY,
        api_key_value VARCHAR(255),
        user_id INT,
        out_of_date DATE,
        status TINYINT DEFAULT 1,
        FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
      );
    `;

    await pool.query(sql);
    console.log("Tables created successfully");
  } catch (err) {
    console.error("Error creating tables:", err);
  }
};

initDB();
