const transporter = require("../config/email");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const pool = require("../config/db"); 

async function registerUser(userData) {
  const { fullname, username, email, password } = userData;
  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationToken = uuidv4();
  const query = `
    INSERT INTO users (fullname, username, email, password,verification_token)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, fullname, username, email, is_verified, verification_token
  `;

  const values = [fullname, username, email, hashedPassword,verificationToken,];

  const result = await pool.query(query, values);
  await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: email,
  subject: "Verifikasi Email Akun EduCourse",
  text: `Halo ${fullname},

  Terima kasih sudah mendaftar.

  Silakan verifikasi email kamu dengan klik link berikut:
  http://localhost:5000/api/users/verify-email?token=${verificationToken}

  Jika kamu tidak merasa mendaftar, abaikan email ini.
  `,
  });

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

  if (!user.is_verified) {
    throw new Error("Email belum diverifikasi");
  }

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