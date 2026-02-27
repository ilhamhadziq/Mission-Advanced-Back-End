const db = require("../config/db");

// GET
exports.getAllCourses = async () => {
  const result = await db.query("SELECT * FROM courses");
  return result.rows;
};

// POST
exports.createCourse = async (data) => {
  const result = await db.query(
    `INSERT INTO courses 
    (title, description, price, rating, thumbnail, mentor, mentor_image)
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *`,
    [
      data.title,
      data.description,
      data.price,
      data.rating,
      data.thumbnail,
      data.mentor,
      data.mentor_image,
    ]
  );
  return result.rows[0];
};