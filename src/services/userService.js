const bcrypt = require("bcrypt");
const pool = require("../config/db"); 

async function registerUser(userData) {
  const { fullname, username, email, password } = userData;
  const hashedPassword = await bcrypt.hash(password, 10);
  const query = `
    INSERT INTO users (fullname, username, email, password)
    VALUES ($1, $2, $3, $4)
    RETURNING id, fullname, username, email
  `;

  const values = [fullname, username, email, hashedPassword];

  const result = await pool.query(query, values);

  return result.rows[0];
}

module.exports = {
  registerUser,
};