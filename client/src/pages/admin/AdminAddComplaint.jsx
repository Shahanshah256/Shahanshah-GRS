import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminAddComplaint() {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const [types, setTypes] = useState([]);

  // 🔥 Fetch all types
  const getTypes = async () => {
    const res = await axios.get("http://localhost:5000/api/complainttype");
    setTypes(res.data.data);
  };

  useEffect(() => {
    getTypes();
  }, []);

  // handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/complainttype",
        form,
      );

      alert(res.data.msg);

      setForm({ name: "", description: "" });

      getTypes(); // refresh list
    } catch (err) {
      console.log(err);
    }
  };

  // delete type
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/complainttype/${id}`);
    getTypes();
  };

  return (
    <div className="container">
      <h4 className="mb-4">➕ Add Complaint Type</h4>

      {/* Form */}
      <div className="card p-3 mb-4">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Type Name"
            className="form-control mb-2"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            className="form-control mb-2"
            value={form.description}
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary btn-sm">Add Type</button>
        </form>
      </div>

      {/* List */}
      <div className="card p-3">
        <h5>📋 Complaint Types</h5>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {types.map((t) => (
              <tr key={t._id}>
                <td>{t.name}</td>
                <td>{t.description}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(t._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminAddComplaint;
