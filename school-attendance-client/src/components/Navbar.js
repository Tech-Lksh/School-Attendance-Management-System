import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ role }) => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="font-bold text-xl">School Attendance</div>
      <ul className="flex space-x-4">
        {role === "admin" && (
          <>
            <li><Link to="/admin">Dashboard</Link></li>
            <li><Link to="/admin/users">Manage Users</Link></li>
          </>
        )}
        {role === "teacher" && <li><Link to="/teacher">Dashboard</Link></li>}
        {role === "student" && <li><Link to="/student">Dashboard</Link></li>}
        <li><Link to="/" onClick={() => localStorage.clear()}>Logout</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
