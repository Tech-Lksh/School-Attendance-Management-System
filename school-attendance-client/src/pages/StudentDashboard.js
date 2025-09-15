import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

const StudentDashboard = () => {
  const [attendance, setAttendance] = useState([]);
  const [percentage, setPercentage] = useState(0);
  const token = localStorage.getItem("token");

  // Fetch attendance
  const fetchAttendance = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/attendance/student",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAttendance(res.data.records);
      setPercentage(res.data.percentage);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]); // ✅ useCallback ensures stable reference

  return (
    <div className="container mt-4">
      <h2>🎓 Student Dashboard</h2>

      <div className="card p-3 mt-3">
        <h4>📊 Attendance Percentage: {percentage}%</h4>
      </div>

      <div className="card p-3 mt-4">
        <h5>Your Attendance Records</h5>
        <table className="table table-bordered mt-2">
          <thead>
            <tr>
              <th>Date</th>
              <th>Class</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((a, index) => (
              <tr key={index}>
                <td>{new Date(a.date).toLocaleDateString()}</td>
                <td>{a.className}</td>
                <td
                  style={{
                    color: a.status === "Present" ? "green" : "red",
                    fontWeight: "bold",
                  }}
                >
                  {a.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentDashboard;
