const express = require("express");
const router = express.Router();
const Complaint = require("../model/complaint");

// ✅ CREATE Complaint
// router.post("/", async (req, res) => {
//   try {
//     const { complainttype, description, status } = req.body;

//     const newComplaint = new Complaint({
//       complainttype,
//       description,
//       status,
//     });

//     // const saved = await newComplaint.save();

//     // res.status(201).json({
//     //   success: true,
//     //   message: "Complaint created successfully",
//     //   data: saved,
//     // });

//     const saved = await newComplaint.save();
//     // console.log(saved);
//     // 🔥 populate after save
//     const populatedComplaint = await Complaint.findById(saved._id).populate(
//       "complainttype",
//     );

//     res.status(201).json({
//       success: true,
//       message: "Complaint created successfully",
//       data: populatedComplaint, // ✅ ab name aayega
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// });

router.post("/", async (req, res) => {
  try {
    const { complainttype, description, status, studentId } = req.body;

    const newComplaint = new Complaint({
      complainttype,
      description,
      status,
      studentId, // ✅ FIX (VERY IMPORTANT)
    });

    const saved = await newComplaint.save();

    const populatedComplaint = await Complaint.findById(saved._id).populate(
      "complainttype",
    );

    res.status(201).json({
      success: true,
      message: "Complaint created successfully",
      data: populatedComplaint,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ✅ GET ALL Complaints (with populate 🔥)
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("complainttype")
      // .populate("studentId")
      .populate({
        path: "studentId",
        populate: {
          path: "collageId", // ✅ college populate
        },
      })
      // reference data
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: complaints,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ✅ GET Student Complaints
router.get("/student/:id", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      studentId: req.params.id,
    })
      .populate("complainttype")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: complaints,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ UPDATE Complaint
router.put("/:id", async (req, res) => {
  try {
    const updated = await Complaint.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate("complainttype");

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.json({
      success: true,
      message: "Complaint updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ✅ DELETE Complaint
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Complaint.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
module.exports = router;
