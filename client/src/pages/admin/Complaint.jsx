import React, { useEffect, useState } from "react";
import axios from "axios";

function Complaint() {
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    const res = await axios.get("http://localhost:5000/api/complaint");
    setComplaints(res.data.data);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // ✅ status update
  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/complaint/${id}`, { status });
    fetchComplaints();
  };
  const deleteComplaint = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/complaint/${id}`);
      fetchComplaints(); // refresh list
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="container mt-4">
      <h3>📊 Admin Complaint Panel</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>College</th>
            <th>Type</th>
            <th>Description</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.studentId?.name}</td>
              <td>{c.studentId?.course}</td>
              <td>{c.studentId?.collageId?.name}</td>
              <td>{c.complainttype?.name}</td>
              <td>{c.description}</td>
              <td>{new Date(c.createdAt).toLocaleString()}</td>

              <td>
                <span
                  className={`badge ${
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

              <td>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => updateStatus(c._id, "In Progress")}
                >
                  Process
                </button>

                <button
                  className="btn btn-sm btn-success"
                  onClick={() => updateStatus(c._id, "Resolved")}
                >
                  Resolve
                </button>
                <button
                  className="btn btn-sm btn-danger ms-2"
                  onClick={() => deleteComplaint(c._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Complaint;
