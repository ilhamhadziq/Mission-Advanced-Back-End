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
const jwt = require("jsonwebtoken");

async function loginUser(loginData) {
  const { email, password } = loginData;

  // search by email
  const query = "SELECT * FROM users WHERE email = $1";
  const result = await pool.query(query, [email]);

  if (result.rows.length === 0) {
    throw new Error("Email atau password salah");
  }

  const user = result.rows[0];

  // cek password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Email atau password salah");
  }

  // membuat token
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  // mengebalikkan token
  return {
    token,
    user: {
      id: user.id,
      fullname: user.fullname,
      email: user.email,
    },
  };
}

module.exports = {
  registerUser,
  loginUser,
};