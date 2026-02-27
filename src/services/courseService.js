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
// GET BY ID
exports.getCourseById = async (id) => {
  const result = await db.query(
    "SELECT * FROM courses WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

// UPDATE
exports.updateCourse = async (id, data) => {
  const result = await db.query(
    `UPDATE courses
     SET title=$1,
         description=$2,
         price=$3,
         rating=$4,
         thumbnail=$5,
         mentor=$6,
         mentor_image=$7
     WHERE id=$8
     RETURNING *`,
    [
      data.title,
      data.description,
      data.price,
      data.rating,
      data.thumbnail,
      data.mentor,
      data.mentor_image,
      id,
    ]
  );

  
  return result.rows[0];
};
//DELETE
  exports.deleteCourse = async (id) => {
    const query = "DELETE FROM courses WHERE id = $1";
    await db.query(query, [id]);
  };
  