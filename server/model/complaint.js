const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    complainttype: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Complainttype", // 🔥 link
      required: true,
    },
    description: String,

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Complaint", complaintSchema);
