const express = require("express");
const router = express.Router();
const { addTeacher, getTeachers } = require("../controllers/teacherController");
const authMiddleware = require("../middleware/authMiddleware");
const { getTeacherClasses } = require("../controllers/teacherController");

router.post("/", authMiddleware(["admin"]), addTeacher);
router.get("/", authMiddleware(["admin"]), getTeachers);
router.get("/classes", authMiddleware(["teacher"]), getTeacherClasses);

module.exports = router;
