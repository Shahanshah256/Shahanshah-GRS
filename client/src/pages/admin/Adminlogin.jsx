import axios from "axios";
import { useState } from "react";
import { data, useNavigate } from "react-router-dom";

const Adminlogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    console.log(formData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        formData,
      );
      // console.log(res);

      if (res.data.msg === "Login Successful") {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("id", res.data.id);
        localStorage.setItem("role", res.data.role);

        navigate("/AdminDash");
      } else {
        alert(res.data.msg);
        console.log(res.data);
      }
    } catch (err) {
      console.log(err);
      alert("Server Error ");
    }
    //  finally {
    //   setLoading(false);
    // }
  };
  // Dummy login check (replace with backend API)

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Admin Login</h3>

        {error && <p className="text-danger text-center">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter admin email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <p className="text-center mt-3">
          Back to Home?{" "}
          <span
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => navigate("/Home")}
          >
            Click here
          </span>
        </p>
      </div>
    </div>
  );
};
export default Adminlogin;
