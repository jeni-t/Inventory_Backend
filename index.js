import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import User from "./models/User.js";
import cors from "cors";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors()); // important
// connect database
connectDB();

app.get("/", (req, res) => {
  res.send("API Running...");
});

// app.post("/api/register", async(req,res)=>{
//   try{
//     const {name, mobile, email, password} = req.body
//     const user = new User({name,mobile,email,password})
//     await user.save()
//     res.json({ success: true, message: "User registered successfully!" });
//   }catch(err){
//     res.status(500).json({ success: false, message: err.message });
//   }
// })


app.use("/api", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(5000, () => console.log("Server running on port 5000"));
