const express = require("express");
const router = express.Router();
const { markAttendance } = require("../controllers/attendanceController");
const authMiddleware = require("../middleware/authMiddleware");
const { getStudentAttendance } = require("../controllers/attendanceController");

router.post("/mark", authMiddleware(["teacher"]), markAttendance);

router.get("/student", authMiddleware(["student"]), getStudentAttendance);

module.exports = router;
