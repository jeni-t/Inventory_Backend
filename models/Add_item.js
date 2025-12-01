import mongoose from "mongoose";
import bcrypt from "bcrypt";

const addSchema = new mongoose.Schema({
  item: { type: String, required: true },
  qty: { type: String, required: true },
  price: { type: String, required: true, unique: true },
});


export default mongoose.model("add_item", addSchema);
