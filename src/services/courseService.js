const db = require("../config/db");

exports.getAllCourses = async (queryParams = {}) => {
  const { search, sort, mentor, rating } = queryParams;

  let baseQuery = "SELECT * FROM courses";
  let conditions = [];
  let values = [];

  // SEARCH (ILIKE)
  if (search) {
    values.push(`%${search}%`);
    conditions.push(`title ILIKE $${values.length}`);
  }

  // FILTER: mentor
  if (mentor) {
    values.push(mentor);
    conditions.push(`mentor = $${values.length}`);
  }

  // FILTER: rating
  if (rating) {
    values.push(rating);
    conditions.push(`rating = $${values.length}`);
  }

  // WHERE
  if (conditions.length > 0) {
    baseQuery += " WHERE " + conditions.join(" AND ");
  }

  // SORT 
  const allowedSort = ["price", "rating", "title"];
  if (sort && allowedSort.includes(sort)) {
    baseQuery += ` ORDER BY ${sort}`;
  }

  const result = await db.query(baseQuery, values);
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
