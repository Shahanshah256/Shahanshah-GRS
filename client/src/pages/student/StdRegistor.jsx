// new

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const StdRegistor = () => {
  const navigate = useNavigate();
  const [colleges, setColleges] = useState([]);
  const [sessions, setSessions] = useState([]);

  const [data, setData] = useState({
    name: "",
    FatherName: "",
    gender: "",
    password: "",
    address: "",
    mobile: "",
    dob: "",
    city: "",
    pincode: "",
    course: "",
    collageId: "",
    sessionId: "",
    picture: null,
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/college")
      .then((res) => setColleges(res.data.data))
      .catch((err) => console.log(err));

    axios.get("http://localhost:5000/api/session").then((res) => {
      setSessions(res.data.data || []);
    });
  }, []);

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setData({ ...data, picture: e.target.files[0] });
    } else {
      setData({ ...data, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (let key in data) {
      formData.append(key, data[key]);
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/student/register",
        formData,
      );

      localStorage.setItem("studentId", res.data.data._id);
      alert(res.data.message);
      navigate("/StudentDash");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const inputStyle = {
    borderRadius: "10px",
    padding: "10px",
  };

  return (
    <div
      className="container-fluid p-0"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #eef2f3, #dfe9f3)",
      }}
    >
      {/* ===== HEADER ===== */}
      <nav
        className="navbar navbar-dark"
        style={{ background: "#002147", padding: "15px 30px" }}
      >
        <span className="navbar-brand fw-bold fs-4">🎓 KMCLU Registration</span>
      </nav>

      {/* ===== FORM ===== */}
      <div className="container d-flex justify-content-center align-items-center mt-5 mb-5">
        <div
          className="card shadow-lg p-4"
          style={{
            width: "100%",
            maxWidth: "900px",
            borderRadius: "15px",
          }}
        >
          <h3 className="text-center mb-4 text-primary fw-bold">
            Student Registration Form
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Father Name</label>
                <input
                  type="text"
                  name="FatherName"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Gender</label>
                <select
                  name="gender"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-12 mb-3">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Mobile</label>
                <input
                  type="text"
                  name="mobile"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>DOB</label>
                <input
                  type="date"
                  name="dob"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Course</label>
                <input
                  type="text"
                  name="course"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>College</label>
                <select
                  name="collageId"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select College</option>
                  {colleges.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label>Session</label>
                <select
                  name="sessionId"
                  className="form-control"
                  style={inputStyle}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Session</option>
                  {sessions.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-12 mb-3">
                <label>Profile Picture</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn w-100 mt-3"
              style={{
                background: "linear-gradient(90deg, #002147, #0056b3)",
                color: "white",
                padding: "10px",
                borderRadius: "10px",
              }}
            >
              Register Now
            </button>
          </form>
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer
        className="text-center text-light"
        style={{ background: "#002147", padding: "12px" }}
      >
        <small>© 2026 KMCLU | Developed by Shahanshah Chaman 🚀</small>
      </footer>
    </div>
  );
};

export default StdRegistor;
