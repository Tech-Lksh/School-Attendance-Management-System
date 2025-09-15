const express = require("express");
const router = express.Router();
const { getClassReport, downloadReport } = require("../controllers/reportController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/class", authMiddleware(["admin", "teacher"]), getClassReport);
router.get("/download", authMiddleware(["admin", "teacher"]), downloadReport);

module.exports = router;
