// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// // Admin
// import Adminlogin from "./pages/admin/Adminlogin";
// import AdminDash from "./pages/admin/AdminDash";

// // Student
// import Stdlogin from "./pages/student/Stdlogin";
// import StdRegistor from "./pages/student/StdRegistor";
// import StudentDash from "./pages/student/StudentDash";
// import AddCollege from "./pages/admin/addcollage";
// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <Routes>
//           {/* <Route path="/Home" element={<Home />} /> */}
//           <Route path="/" element={<Home />} />
//           <Route path="/Adminlogin" element={<Adminlogin />} />
//           <Route path="/AdminDash" element={<AdminDash />}>
//             <Route path="/AddCollage" element={<AddCollege />} />
//           </Route>
//           <Route path="/AdminDash/StudentDash" element={<StudentDash />} />
//           <Route path="/Stdlogin" element={<Stdlogin />} />
//           <Route path="/StdRegistor" element={<StdRegistor />} />
//           <Route path="/StudentDash" element={<StudentDash />} />
//         </Routes>
//         {/* Student */}
//         <Routes></Routes>
//       </BrowserRouter>
//     </>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Admin
import Adminlogin from "./pages/admin/Adminlogin";
import AdminDash from "./pages/admin/AdminDash";
import AddCollege from "./pages/admin/addcollage";

// Student
import Stdlogin from "./pages/student/Stdlogin";
import StdRegistor from "./pages/student/StdRegistor";
import StudentDash from "./pages/student/StudentDash";
import Complaint from "./pages/admin/Complaint";
import Session from "./pages/student/Session";
import AdminAddComplaint from "./pages/admin/AdminAddComplaint";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Admin Login */}
        <Route path="/Adminlogin" element={<Adminlogin />} />

        {/*  Admin  */}
        <Route path="/AdminDash" element={<AdminDash />}>
          {/* Default page */}
          <Route index element={<h3>Welcome Admin</h3>} />
          {/* Complaints */}
          import AdminComplaint from "./AdminComplaint";
          <Route path="add-complaint-type" element={<AdminAddComplaint />} />
          {/* Correct nested routes */}
          <Route path="add-college" element={<AddCollege />} />
          <Route path="student" element={<StudentDash />} />
          <Route path="session" element={<Session />} />
          <Route path="complaint" element={<Complaint />} />
        </Route>

        {/* Student */}
        <Route path="/student-login" element={<Stdlogin />} />
        <Route path="/StdRegistor" element={<StdRegistor />} />
        <Route path="/StudentDash" element={<StudentDash />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
