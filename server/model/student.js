const mongoose = require("mongoose");
const collage = require("./collage");
const studentSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    FatherName: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    password: { type: String, required: true },
    address: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
      required: true,
    },
    dob: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
    course: {
      type: String,
      required: true,
    },
    sessionId: {
      type: mongoose.Schema.ObjectId,
      ref: "session",
    },
    collageId: {
      type: mongoose.Schema.ObjectId,
      ref: "Collage",
    },
    picture: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
module.exports = mongoose.model("Student", studentSchema);
