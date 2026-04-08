// const express = require("express");
// const route = express.Router();
// const collage = require("../model/collage");

// // Get Api
// route.get("/", async (req, res) => {
//   const data = await collage.find();
//   res.json({ msg: "Collage fetch Data", data: data });
// });

// // Post Api
// route.post("/", async (req, res) => {
//   try {
//     const { name, description } = req.body;
//     const data = await new collage({
//       name: name,
//       description: description,
//     });
//     res.json({ msg: "Collage Added Succesfully" });
//     alert("addd colllage ");
//   } catch (err) {
//     console.log(err);

//     alert("Not addd colllage ");
//     res.json({
//       msg: "not Added",
//     });
//   }
// });

// // Patch Api
// route.patch("/:id", async (req, res) => {
//   try {
//     const data = await collage.findByIdAndUpdate(req.params.id, req.body);
//     res.json({
//       msg: "COllage update Succesfully ",
//     });
//   } catch (er) {
//     console.log(er);
//     res.json({ msg: "Collage not update " });
//   }
// });
// // Delet Api
// route.delete("/:id", async (req, res) => {
//   try {
//     const data = await collage.findByIdAndDelete(req.params.id, req.body);
//     res.json({
//       msg: "Collage delete Successfully",
//     });
//   } catch (er) {
//     console.log(er);
//     res.json({
//       msg: "Collage Not delete Successfully",
//     });
//   }
// });

// module.exports = route;

const express = require("express");
const router = express.Router();
const Collage = require("../model/collage");

// ✅ GET all
router.get("/", async (req, res) => {
  try {
    const data = await Collage.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: data,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ POST (SAVE DATA)
router.post("/", async (req, res) => {
  try {
    const { name, description } = req.body;

    const newCollage = new Collage({
      name,
      description,
    });

    const saved = await newCollage.save(); // 🔥 IMPORTANT

    res.status(201).json({
      success: true,
      message: "Collage Added Successfully",
      data: saved,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Not Added",
    });
  }
});

// ✅ UPDATE
router.patch("/:id", async (req, res) => {
  try {
    const updated = await Collage.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json({
      success: true,
      message: "Collage updated Successfully",
      data: updated,
    });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Collage.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Collage deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;
