const express = require("express");
const router = express.Router();
const controller = require("../controllers/courseController");
const verifyToken = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

router.use(verifyToken);
router.get("/course", controller.getAll);
router.post(
  "/course",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "mentor_image", maxCount: 1 },
  ]),
  controller.create
);
router.get("/course/:id", controller.getById);
router.put("/course/:id", controller.update);
router.delete("/course/:id", controller.remove);
router.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "File tidak ditemukan. Pastikan key bernama 'image'",
    });
  }

  res.json({
    success: true,
    message: "Upload berhasil",
    file: req.file.filename,
    path: `/uploads/${req.file.filename}`,
  });
});

module.exports = router;