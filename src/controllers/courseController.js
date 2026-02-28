const courseService = require("../services/courseService");

exports.getAll = async (req, res) => {
  const data = await courseService.getAllCourses(req.query);
  res.json(data);
};

exports.create = async (req, res) => {
  const data = await courseService.createCourse(req.body);
  res.json(data);
};
exports.getById = async (req, res) => {
  const data = await courseService.getCourseById(req.params.id);
  res.json(data);
};

exports.update = async (req, res) => {
  const data = await courseService.updateCourse(
    req.params.id,
    req.body
  );
  res.json(data);
};
exports.remove = async (req, res) => {
  const { id } = req.params;

  await courseService.deleteCourse(id);

  res.json({
    message: "Course berhasil dihapus",
  });
};