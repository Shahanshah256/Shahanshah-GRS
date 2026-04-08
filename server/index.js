// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const connectDB = require("./config/db");
// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // ✅ ROUTES
// app.use("/api/admin", require("./routes/adminRoutes"));
// app.use("/api/student", require("./routes/studentRoutes")); //  ek hi route
// app.use("/api/admin/college", require("./routes/collageRoutes"));
// app.use("/api/session", require("./routes/sessionRoutes"));
// app.use("/api/complainttype", require("./routes/comlaintTyperoutes"));
// app.use("/api/complaint", require("./routes/complaintRoutes"));

// //  STATIC FILE (image)
// app.use("/uploads", express.static("uploads"));

// //  SERVER START
// app.listen(process.env.PORT || 5000, () => {
//   console.log(`Server running on port ${process.env.PORT || 5000}`);
// });

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/student", require("./routes/studentRoutes"));
app.use("/api/admin/college", require("./routes/collageRoutes"));
app.use("/api/session", require("./routes/sessionRoutes"));
app.use("/api/complainttype", require("./routes/complaintTypeRoutes")); // ✅ fix name
app.use("/api/complaint", require("./routes/complaintRoutes"));

// STATIC
app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
