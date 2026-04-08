import React, { useEffect, useState } from "react";
import axios from "axios";

function Session() {
  const [session, setSession] = useState({
    name: "",
    description: "",
  });

  const [sessions, setSessions] = useState([]);

  //  Fetch all sessions
  const fetchSessions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/session");
      setSessions(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setSession({ ...session, [e.target.name]: e.target.value });
  };

  //  Add session
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/session",
        session,
      );

      alert(res.data.message);

      setSession({ name: "", description: "" });
      fetchSessions(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  //  Delete session
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this session?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/api/session/${id}`);

      alert(res.data.message);
      fetchSessions();
    } catch (err) {
      alert("Delete failed", err);
    }
  };

  return (
    <div className="container">
      <div className="row mt-4">
        {/*  Add Form */}
        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>Add Session</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Session Name</label>
                <input
                  type="text"
                  name="name"
                  value={session.name}
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Description</label>
                <textarea
                  name="description"
                  value={session.description}
                  className="form-control"
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button className="btn btn-primary w-100">Add Session</button>
            </form>
          </div>
        </div>

        {/* Session List */}
        <div className="col-md-8">
          <div className="card p-3 shadow">
            <h4>All Sessions</h4>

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
                {sessions.map((s, index) => (
                  <tr key={s._id}>
                    <td>{index + 1}</td>
                    <td>{s.name}</td>
                    <td>{s.description}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(s._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {sessions.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No Sessions Found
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

export default Session;
