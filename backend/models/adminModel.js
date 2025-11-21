import { pool as db } from "../config/db.js";


export const Admin = {
findByEmail: (email) => db.query("SELECT * FROM admin WHERE email=?", [email])
};