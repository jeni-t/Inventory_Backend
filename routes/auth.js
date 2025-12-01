import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Add_item from "../models/Add_item.js";
import Billing_item from "../models/Billing_item.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, mobile, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      mobile,
      email,
      password: hashed,
    });

    await user.save();
    res.json({ success: true, message: "User Registered!" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid password" });
    }

    return res.json({
      success: true,
      message: "Login success",
      user,
    });

  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
});

router.post("/add_item", async (req, res) => {
  try {
    const { rows } = req.body;

    if (!rows || !Array.isArray(rows)) {
      return res.status(400).json({ message: "Invalid data format" });
    }

    // Filter only filled rows (skip empty rows)
    const validRows = rows.filter(r => r.item && r.qty && r.price);

    if (validRows.length === 0) {
      return res.status(400).json({ message: "No valid rows found" });
    }

    // Insert Many
    await Add_item.insertMany(validRows);

    res.json({ message: "Items added successfully" });
  } catch (error) {
    console.log("Error adding items:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/billing_item", async(req,res)=>{
try{
  const {rows} = req.body

   // Filter only filled rows (skip empty rows)
    const validRows = rows.filter(r => r.item && r.qty && r.price);

     if (validRows.length === 0) {
      return res.status(400).json({ message: "No valid rows found" });
    }

  await Billing_item.insertMany(validRows);

    res.json({ message: "billing added successfully" });
  } catch (error) {
    console.log("Error adding items:", error);
    res.status(500).json({ message: "Server error" });
  }    
})


// 👇 VERY IMPORTANT
export default router;
