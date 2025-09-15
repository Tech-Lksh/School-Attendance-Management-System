import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Reports = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch report data
  const fetchReport = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reports/class", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div className="container mt-4">
      <h2>📊 Attendance Reports</h2>

      {/* Graph */}
      <div className="card p-3 mt-3">
        <h5>Class-wise Attendance</h5>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="className" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="present" fill="#4CAF50" name="Present" />
            <Bar dataKey="absent" fill="#F44336" name="Absent" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Download Report */}
      <div className="mt-3">
        <a
          href="http://localhost:5000/api/reports/download"
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          📥 Download Report (Excel)
        </a>
      </div>
    </div>
  );
};

export default Reports;
