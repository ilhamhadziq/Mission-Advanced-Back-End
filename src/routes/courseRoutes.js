const express = require("express");
const router = express.Router();
const controller = require("../controllers/courseController");
const verifyToken = require("../middlewares/authMiddleware");

router.use(verifyToken);
router.get("/course", controller.getAll);
router.post("/course", controller.create);
router.get("/course/:id", controller.getById);
router.put("/course/:id", controller.update);
router.delete("/course/:id", controller.remove);


module.exports = router;