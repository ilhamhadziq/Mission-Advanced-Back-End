const express = require("express");
const router = express.Router();
const controller = require("../controllers/courseController");

router.get("/course", controller.getAll);
router.post("/course", controller.create);

module.exports = router;