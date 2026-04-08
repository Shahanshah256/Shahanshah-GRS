const express = require("express");
const router = express.Router();
const Admin = require("../model/admin");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// 🔹 Register
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const exist = await Admin.findOne({ email });
    if (exist) {
      return res.json({ msg: "Email already exists" });
    }

    const count = await Admin.countDocuments();
    if (count > 0) {
      return res.json({ msg: "Only one admin allowed" });
    }

    const hash = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      email,
      password: hash,
    });

    await newAdmin.save();

    res.json({ msg: "Admin Registered Successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Error in register" });
  }
});

// 🔹 Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const data = await Admin.findOne({ email });
    if (!data) {
      return res.json({ msg: "Email not found" });
    }

    // const match = await bcrypt.compare(password, data.password);
    // const match = ;
    if (data.password == password) {
      const token = jwt.sign({ id: data._id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      res.json({
        msg: "Login Successful",
        token,
        id: data._id,
        role: "Admin",
      });
    }
    return res.json({ msg: password });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Login failed" });
  }
});

module.exports = router;
