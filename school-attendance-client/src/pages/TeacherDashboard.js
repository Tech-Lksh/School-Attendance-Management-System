import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

const TeacherDashboard = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [attendance, setAttendance] = useState({});
  const token = localStorage.getItem("token");

  // Fetch teacher's classes
  const fetchClasses = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/teacher/classes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClasses(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]); // ✅ useCallback ensures stable reference

  const toggleAttendance = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/attendance/mark",
        {
          classId: selectedClass._id,
          records: Object.keys(attendance).map((studentId) => ({
            studentId,
            status: attendance[studentId] ? "Present" : "Absent",
          })),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Attendance saved successfully!");
      setAttendance({});
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>👨‍🏫 Teacher Dashboard</h2>

      <div className="card p-3 mt-3">
        <h5>Your Classes</h5>
        <ul className="list-group">
          {classes.map((c) => (
            <li
              key={c._id}
              className={`list-group-item ${
                selectedClass?._id === c._id ? "active" : ""
              }`}
              onClick={() => setSelectedClass(c)}
              style={{ cursor: "pointer" }}
            >
              {c.className} ({c.students.length} Students)
            </li>
          ))}
        </ul>
      </div>

      {selectedClass && (
        <div className="card p-3 mt-4">
          <h5>
            Attendance for: <b>{selectedClass.className}</b>
          </h5>
          <table className="table table-bordered mt-3">
            <thead>
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {selectedClass.students.map((s, index) => (
                <tr key={s._id}>
                  <td>{index + 1}</td>
                  <td>{s.name}</td>
                  <td>
                    <input
                      type="checkbox"
                      checked={attendance[s._id] || false}
                      onChange={() => toggleAttendance(s._id)}
                    />{" "}
                    {attendance[s._id] ? "Present" : "Absent"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn btn-success" onClick={handleSubmit}>
            Save Attendance
          </button>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
