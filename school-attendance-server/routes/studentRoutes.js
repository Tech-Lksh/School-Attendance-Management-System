const express = require("express");
const router = express.Router();
const { addStudent, getStudents } = require("../controllers/studentController");
const authMiddleware = require("../middleware/authMiddleware");

// Protected routes
router.post("/", authMiddleware(["admin"]), addStudent);
router.get("/", authMiddleware(["admin"]), getStudents);

module.exports = router;
