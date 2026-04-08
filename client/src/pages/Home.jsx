// // // import React from "react";
// // import { useNavigate } from "react-router-dom";

// // const Home = () => {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="container mt-5">
// //       <h2 className="text-center mb-4">Welcome to Dashboard</h2>

// //       <div className="row">
// //         {/* Admin Card */}
// //         <div className="col-md-4">
// //           <div className="card shadow text-center p-3">
// //             <div className="card-body">
// //               <h4 className="card-title">Admin</h4>
// //               <p className="card-text">Manage system, users and settings</p>
// //               <button
// //                 className="btn btn-primary"
// //                 onClick={() => navigate("/Adminlogin")}
// //               >
// //                 Go to Admin
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* User Card */}
// //         <div className="col-md-4">
// //           <div className="card shadow text-center p-3">
// //             <div className="card-body">
// //               <h4 className="card-title">User</h4>
// //               <p className="card-text">Access your account and services</p>
// //               <button
// //                 className="btn btn-success"
// //                 onClick={() => navigate("/student-login")}
// //               >
// //                 Go to User
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Student Card */}
// //         <div className="col-md-4">
// //           <div className="card shadow text-center p-3">
// //             <div className="card-body">
// //               <h4 className="card-title">New Student</h4>
// //               <p className="card-text">View courses and learning dashboard</p>
// //               <button
// //                 className="btn btn-warning"
// //                 onClick={() => navigate("/StdRegistor")}
// //               >
// //                 Go to Student
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;

// import { useNavigate } from "react-router-dom";

// const Home = () => {
//   const navigate = useNavigate();

//   const cardStyle = {
//     borderRadius: "15px",
//     padding: "25px",
//     color: "white",
//     transition: "0.3s",
//     cursor: "pointer",
//     boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
//   };

//   return (
//     <div
//       className="container-fluid d-flex flex-column justify-content-center align-items-center"
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(to right, #eef2f3, #dfe9f3)",
//       }}
//     >
//       {/* Header */}
//       <div className="text-center mb-5">
//         <h1 className="fw-bold text-primary">KMCLU Portal</h1>
//         <p className="text-muted">
//           Khawaja Moinuddin Chishti Language University
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="row w-75">
//         {/* Admin */}
//         <div className="col-md-4 mb-4">
//           <div
//             className="text-center"
//             style={{
//               ...cardStyle,
//               background: "linear-gradient(135deg, #007bff, #00c6ff)",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.transform = "translateY(-10px)")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.transform = "translateY(0px)")
//             }
//           >
//             <h4>Admin Panel</h4>
//             <p>Manage system, users & settings</p>
//             <button
//               className="btn btn-light"
//               onClick={() => navigate("/Adminlogin")}
//             >
//               Login as Admin
//             </button>
//           </div>
//         </div>

//         {/* User */}
//         <div className="col-md-4 mb-4">
//           <div
//             className="text-center"
//             style={{
//               ...cardStyle,
//               background: "linear-gradient(135deg, #28a745, #7bed9f)",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.transform = "translateY(-10px)")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.transform = "translateY(0px)")
//             }
//           >
//             <h4>Student Login</h4>
//             <p>Access your dashboard & services</p>
//             <button
//               className="btn btn-light"
//               onClick={() => navigate("/student-login")}
//             >
//               Login
//             </button>
//           </div>
//         </div>

//         {/* Register */}
//         <div className="col-md-4 mb-4">
//           <div
//             className="text-center"
//             style={{
//               ...cardStyle,
//               background: "linear-gradient(135deg, #ffc107, #ffdd59)",
//               color: "black",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.transform = "translateY(-10px)")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.transform = "translateY(0px)")
//             }
//           >
//             <h4>New Student Register</h4>
//             <p>Register for courses & start learning</p>
//             <button
//               className="btn btn-dark"
//               onClick={() => navigate("/StdRegistor")}
//             >
//               Register Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;

import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const cardStyle = {
    borderRadius: "15px",
    padding: "25px",
    color: "white",
    transition: "0.3s",
    cursor: "pointer",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  };

  return (
    <div
      className="container-fluid p-0"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(to right, #eef2f3, #dfe9f3)",
      }}
    >
      {/* ================= HEADER ================= */}
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{
          background: "linear-gradient(90deg, #002147, #0056b3)",
          padding: "15px 30px",
        }}
      >
        <div className="container-fluid">
          <span className="navbar-brand fw-bold fs-4">🎓 KMCLU Portal</span>

          <div>
            <button className="btn btn-light me-2">Home</button>
            <button className="btn btn-outline-light">Contact</button>
          </div>
        </div>
      </nav>

      {/* ================= MAIN ================= */}
      <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
        {/* Title */}
        <div className="text-center mb-5 mt-4">
          <h1 className="fw-bold text-primary">
            Khawaja Moinuddin Chishti Language University
          </h1>
          <p className="text-muted">Student & Admin Dashboard</p>
        </div>

        {/* Cards */}
        <div className="row w-75">
          {/* Admin */}
          <div className="col-md-4 mb-4">
            <div
              className="text-center"
              style={{
                ...cardStyle,
                background: "linear-gradient(135deg, #007bff, #00c6ff)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-10px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0px)")
              }
            >
              <h4>Admin Panel</h4>
              <p>Manage system, users & settings</p>
              <button
                className="btn btn-light"
                onClick={() => navigate("/Adminlogin")}
              >
                Login as Admin
              </button>
            </div>
          </div>

          {/* Student Login */}
          <div className="col-md-4 mb-4">
            <div
              className="text-center"
              style={{
                ...cardStyle,
                background: "linear-gradient(135deg, #28a745, #7bed9f)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-10px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0px)")
              }
            >
              <h4>Student Login</h4>
              <p>Access your dashboard & services</p>
              <button
                className="btn btn-light"
                onClick={() => navigate("/student-login")}
              >
                Login
              </button>
            </div>
          </div>

          {/* Register */}
          <div className="col-md-4 mb-4">
            <div
              className="text-center"
              style={{
                ...cardStyle,
                background: "linear-gradient(135deg, #ffc107, #ffdd59)",
                color: "black",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-10px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0px)")
              }
            >
              <h4>New Admission</h4>
              <p>Register for courses & start learning</p>
              <button
                className="btn btn-dark"
                onClick={() => navigate("/StdRegistor")}
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer
        className="text-center text-light mt-4"
        style={{
          background: "#002147",
          padding: "15px",
        }}
      >
        <p className="mb-1">
          © {new Date().getFullYear()} KMCLU - All Rights Reserved
        </p>
        <small>Developed by Shahanshah Chaman 🚀</small>
      </footer>
    </div>
  );
};

export default Home;
