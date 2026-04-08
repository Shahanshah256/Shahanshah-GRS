import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentDash() {
  const [student, setStudent] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  // complaint type dropdown
  const [types, setTypes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/complainttype")
      .then((res) => setTypes(res.data.data));
  }, []);
  // new section for complaints
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({
    complainttype: "",
    description: "",
  });
  useEffect(() => {
    const id = localStorage.getItem("studentId");

    axios
      .get(`http://localhost:5000/api/complaint/student/${id}`)
      .then((res) => {
        if (res.data.success) {
          setComplaints(res.data.data);
        }
      })
      .catch((err) => console.log(err));
  }, []);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const id = localStorage.getItem("studentId");

    try {
      const res = await axios.post("http://localhost:5000/api/complaint", {
        ...form,
        studentId: id,
      });

      if (res.data.success) {
        alert("Complaint Submitted");
        setComplaints([...complaints, res.data.data]);
        setForm({ complainttype: "", description: "" });
      }
    } catch (err) {
      console.log(err);
    }
  };
  // ennnnd of complaints section
  useEffect(() => {
    const id = localStorage.getItem("studentId");

    if (!id) {
      console.log("No studentId found");
      return;
    }

    axios
      .get(`http://localhost:5000/api/student/${id}`) // ✅ FIX
      .then((res) => {
        if (res.data.success) {
          setStudent(res.data.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // ✅ Loading fix (important)
  if (!student) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container-fluid bg-light min-vh-100">
      {/* Navbar */}
      <div className="bg-dark text-white p-3 d-flex justify-content-between">
        <h5>🎓 Student Dashboard</h5>
        <h6>{student.name}</h6>
      </div>

      <div className="container mt-4">
        {/* Profile Card */}
        <div className="card shadow p-4 mb-4">
          <div className="d-flex align-items-center gap-4">
            <img
              src={
                student.picture
                  ? `http://localhost:5000/uploads/${student.picture}`
                  : "https://via.placeholder.com/100"
              }
              alt="profile"
              width="100"
              height="100"
              className="rounded-circle"
            />

            <div>
              <h4>{student.name}</h4>
              <p className="text-muted">{student.course}</p>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => setShowProfile(!showProfile)}
              >
                {showProfile ? "Hide Profile" : "View Profile"}
              </button>
            </div>
          </div>

          {/* Profile Details */}
          {showProfile && (
            <div className="mt-4 border-top pt-3">
              <div className="row">
                <div className="col-md-6">
                  <p>
                    <b>Father Name:</b> {student.FatherName}
                  </p>
                  <p>
                    <b>Gender:</b> {student.gender}
                  </p>
                  <p>
                    <b>Mobile:</b> {student.mobile}
                  </p>
                  <p>
                    <b>DOB:</b> {student.dob}
                  </p>
                </div>

                <div className="col-md-6">
                  <p>
                    <b>City:</b> {student.city}
                  </p>
                  <p>
                    <b>Pincode:</b> {student.pincode}
                  </p>
                  <p>
                    <b>Address:</b> {student.address}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Academic Info */}
        <div className="row">
          <div className="col-md-6">
            <div className="card shadow p-3">
              <h5>📘 Course</h5>
              <p>{student.course}</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow p-3">
              <h5>🏫 College</h5>
              <p>
                <b>College:</b> {student.collageId?.name || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Complaints Section */}
        {/* Complaint Form */}
        <div className="card shadow p-4 mt-4">
          <h5>📝 Raise Complaint</h5>

          <form onSubmit={handleSubmit}>
            <div className="mb-2">
              <select
                name="complainttype"
                onChange={handleChange}
                className="form-control"
              >
                <option>Select Type</option>
                {types.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-2">
              <textarea
                name="description"
                className="form-control"
                placeholder="Enter complaint"
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <button className="btn btn-danger btn-sm">Submit Complaint</button>
          </form>
        </div>
        {/* complaints section end*/}
        {/* Complaint List */}
        {/* Complaint List */}
        <div className="card shadow p-4 mt-4">
          <h5>📊 Complaint Status</h5>

          <table className="table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c, i) => (
                <tr key={i}>
                  {/* <td>{c.complainttype}</td> */}
                  <td>{c.complainttype?.name}</td>
                  <td>{c.description}</td>
                  <td>
                    <span
                      className={`badge 
              ${
                c.status === "Pending"
                  ? "bg-warning"
                  : c.status === "In Progress"
                    ? "bg-primary"
                    : "bg-success"
              }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* end of complaints section */}
      </div>
    </div>
  );
}

export default StudentDash;
