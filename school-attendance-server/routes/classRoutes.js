const express = require("express");
const router = express.Router();
const { createClass, getClasses } = require("../controllers/classController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware(["admin"]), createClass);
router.get("/", authMiddleware(["admin"]), getClasses);

module.exports = router;
