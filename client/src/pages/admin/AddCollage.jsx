import React, { useEffect, useState } from "react";
import axios from "axios";

function AddCollege() {
  const [college, setCollege] = useState({
    name: "",
    description: "",
  });

  const [colleges, setColleges] = useState([]);

  //  Fetch all colleges
  const fetchColleges = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/college");
      setColleges(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  //  Handle input
  const handleChange = (e) => {
    setCollege({ ...college, [e.target.name]: e.target.value });
  };

  //  Add College
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/college",
        college,
      );

      alert(res.data.message);
      setCollege({ name: "", description: "" });
      fetchColleges(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  //  Delete College
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/api/admin/college/${id}`,
      );

      alert(res.data.message);
      fetchColleges();
    } catch (err) {
      console.log(err);

      alert("Delete failed", err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row">
        {/*  Add College Form */}
        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>Add College</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>College Name</label>
                <input
                  type="text"
                  name="name"
                  value={college.name}
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Description</label>
                <textarea
                  name="description"
                  value={college.description}
                  className="form-control"
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button className="btn btn-primary w-100">Add College</button>
            </form>
          </div>
        </div>

        {/* ✅ College List */}
        <div className="col-md-8">
          <div className="card p-3 shadow">
            <h4>All Colleges</h4>

            <table className="table table-bordered mt-3">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {colleges.map((c, index) => (
                  <tr key={c._id}>
                    <td>{index + 1}</td>
                    <td>{c.name}</td>
                    <td>{c.description}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(c._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {colleges.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No Colleges Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddCollege;
