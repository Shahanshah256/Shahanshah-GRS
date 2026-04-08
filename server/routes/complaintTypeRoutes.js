const express = require("express");
const router = express.Router();
const complaintType = require("../model/complainttype");

// Post Api
router.post("/", async (req, res) => {
  try {
    const { name, description } = req.body;
    const data = await complaintType.findOne({ name: name });
    if (data) {
      return res.json({ msg: "complainttype Already exist" });
    }
    const saveComplait = await new complaintType({
      name: name,
      description: description,
    });
    saveComplait.save();

    res.json({ msg: "save complaint Data" });
  } catch (er) {
    console.log(er);
    res.json({ msg: "Complainttype not matched" });
  }
});
// Get Api
router.get("/", async (req, res) => {
  try {
    const data = await complaintType.find().lean();
    res.json({ msg: "Complainttype  fetched", data: data });
  } catch (er) {
    console.log(er);
    res.json({ msg: "Complainttype not fetched" });
  }
});
// // Patch Api
// router.patch("/:id", async (req, res) => {
//   try {
//     const data = await collage.findByIdAndUpdate(req.params.id, req.body);
//     res.json({
//       msg: "ComplaintType update Succesfully ",
//     });
//   } catch (er) {
//     console.log(er);
//     res.json({ msg: "ComplaitType not update " });
//   }
// });
// // Delet Api
// router.delete("/:id", async (req, res) => {
//   try {
//     const data = await collage.findByIdAndDelete(req.params.id, req.body);
//     res.json({
//       msg: "ComplaintType not delete Successfully",
//     });
//   } catch (er) {
//     console.log(er);
//     res.json({
//       msg: "ComplaintType delete Successfully",
//     });
//   }
// });

// PATCH
router.patch("/:id", async (req, res) => {
  try {
    await complaintType.findByIdAndUpdate(req.params.id, req.body);
    res.json({ msg: "ComplaintType updated Successfully" });
  } catch (er) {
    res.json({ msg: "ComplaintType not updated" });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await complaintType.findByIdAndDelete(req.params.id);
    res.json({ msg: "ComplaintType deleted Successfully" });
  } catch (er) {
    res.json({ msg: "ComplaintType not deleted" });
  }
});

module.exports = router;

// // PATCH
// router.patch("/:id", async (req, res) => {
//   try {
//     await complaintType.findByIdAndUpdate(req.params.id, req.body);
//     res.json({ msg: "ComplaintType updated Successfully" });
//   } catch (er) {
//     res.json({ msg: "ComplaintType not updated" });
//   }
// });

// // DELETE
// router.delete("/:id", async (req, res) => {
//   try {
//     await complaintType.findByIdAndDelete(req.params.id);
//     res.json({ msg: "ComplaintType deleted Successfully" });
//   } catch (er) {
//     res.json({ msg: "ComplaintType not deleted" });
//   }
// });
