import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageClasses = () => {
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    className: "",
    teacherId: "",
    studentIds: [],
  });

  const token = localStorage.getItem("token");

  // Fetch teachers, students, and classes
  const fetchData = async () => {
    try {
      const resTeachers = await axios.get("http://localhost:5000/api/teachers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const resStudents = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const resClasses = await axios.get("http://localhost:5000/api/classes", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTeachers(resTeachers.data);
      setStudents(resStudents.data);
      setClasses(resClasses.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Create class
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/classes", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFormData({ className: "", teacherId: "", studentIds: [] });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle student selection (multi-select)
  const toggleStudent = (id) => {
    setFormData((prev) => {
      if (prev.studentIds.includes(id)) {
        return { ...prev, studentIds: prev.studentIds.filter((s) => s !== id) };
      } else {
        return { ...prev, studentIds: [...prev.studentIds, id] };
      }
    });
  };

  return (
    <div className="container mt-4">
      <h2>🏫 Manage Classes</h2>

      {/* Add Class Form */}
      <div className="card p-3 mt-3">
        <h5>Create New Class</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Class Name"
              value={formData.className}
              onChange={(e) =>
                setFormData({ ...formData, className: e.target.value })
              }
              required
            />
          </div>

          <div className="mb-2">
            <select
              className="form-control"
              value={formData.teacherId}
              onChange={(e) =>
                setFormData({ ...formData, teacherId: e.target.value })
              }
              required
            >
              <option value="">Select Teacher</option>
              {teachers.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.name} ({t.email})
                </option>
              ))}
            </select>
          </div>

          <div className="mb-2">
            <label>Select Students:</label>
            <div className="d-flex flex-wrap">
              {students.map((s) => (
                <div key={s._id} className="form-check me-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={formData.studentIds.includes(s._id)}
                    onChange={() => toggleStudent(s._id)}
                  />
                  <label className="form-check-label">{s.name}</label>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-info">
            Create Class
          </button>
        </form>
      </div>

      {/* Classes List */}
      <div className="card p-3 mt-4">
        <h5>Class List</h5>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>#</th>
              <th>Class</th>
              <th>Teacher</th>
              <th>Students</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c, index) => (
              <tr key={c._id}>
                <td>{index + 1}</td>
                <td>{c.className}</td>
                <td>{c.teacher?.name}</td>
                <td>
                  {c.students.map((s) => (
                    <span key={s._id} className="badge bg-secondary me-1">
                      {s.name}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageClasses;
