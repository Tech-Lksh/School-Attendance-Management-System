const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());



const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

const teacherRoutes = require("./routes/teacherRoutes");
app.use("/api/teachers", teacherRoutes);

const classRoutes = require("./routes/classRoutes");
app.use("/api/classes", classRoutes);

const attendanceRoutes = require("./routes/attendanceRoutes");
app.use("/api/attendance", attendanceRoutes);

const reportRoutes = require("./routes/reportRoutes");
app.use("/api/reports", reportRoutes);


// Connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));
