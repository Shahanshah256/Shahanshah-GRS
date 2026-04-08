const express = require("express");
const router = express.Router();
const Student = require("../model/student");
const multer = require("multer");

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ================= REGISTER =================
router.post("/register", upload.single("picture"), async (req, res) => {
  try {
    const newStudent = new Student({
      ...req.body,
      picture: req.file?.filename,
    });

    const saved = await newStudent.save();

    res.json({
      success: true,
      message: "Student registered",
      data: saved,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= LOGIN (NEW ADD) =================
router.post("/login", async (req, res) => {
  try {
    const { mobile, password } = req.body;

    // match mobile + password
    const student = await Student.findOne({ mobile, password })
      // .populate("sessionId")  ya populate nahi karna kyuki login ke time pe session aur collage ki details ki jarurat nahi hoti
      .populate("collageId");

    if (!student) {
      return res.status(401).json({
        success: false,
        message: "Invalid mobile or password",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ================= GET SINGLE =================

router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate("collageId"); // optional

    res.json({
      success: true,
      data: student,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// ================= UPDATE =================
router.put("/:id", async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate("sessionId")
      .populate("collageId");

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ================= DELETE =================
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
