const courseService = require("../services/courseService");

exports.getAll = async (req, res) => {
  const data = await courseService.getAllCourses(req.query);
  res.json(data);
};

exports.create = async (req, res) => {
  try {
    const thumbnail = req.files?.thumbnail?.[0]?.filename;
    const mentorImage = req.files?.mentor_image?.[0]?.filename;

    const data = await courseService.createCourse({
      ...req.body,
      thumbnail: thumbnail ? `/uploads/${thumbnail}` : null,
      mentor_image: mentorImage ? `/uploads/${mentorImage}` : null,
    });

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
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