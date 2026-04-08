import React from "react";
import { Outlet, Link, useNavigate, NavLink } from "react-router-dom";

const AdminDash = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div
        className="bg-dark text-white p-3"
        style={{ width: "250px", height: "100vh" }}
      >
        <h4 className="text-center mb-4">Admin Panel</h4>

        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="/admin/dashboard" className="nav-link text-white">
              Dashboard
            </Link>
          </li>

          {/* <li className="nav-item mb-2">
            <Link to="Student" className="nav-link text-white">
              Student
            </Link>
          </li> */}
          <li className="nav-item mb-2">
            <Link to="add-college" className="nav-link text-white">
              College
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="complaint" className="nav-link text-white">
              Complaint
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="add-complaint-type" className="nav-link text-white">
              Add Complaint
            </Link>
          </li>
          <NavLink
            to="session"
            className={({ isActive }) =>
              isActive
                ? "nav-link bg-primary text-white"
                : "nav-link text-white"
            }
          >
            Session
          </NavLink>
          <li className="nav-item mb-2">
            <Link to="settings" className="nav-link text-white">
              Settings
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="w-100">
        {/* Navbar */}
        <div className="bg-light p-3 shadow d-flex justify-content-between align-items-center">
          <h5 className="m-0">Admin Dashboard</h5>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => navigate("/admin-login")}
          >
            Logout
          </button>
        </div>

        {/* Page Content */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminDash;
