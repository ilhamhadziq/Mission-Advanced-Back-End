const courseService = require("../services/courseService");

exports.getAll = async (req, res) => {
  const data = await courseService.getAllCourses();
  res.json(data);
};

exports.create = async (req, res) => {
  const data = await courseService.createCourse(req.body);
  res.json(data);
};