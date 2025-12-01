import mongoose from "mongoose";
import bcrypt from "bcrypt";

const billingSchema = new mongoose.Schema({
  item: { type: String, required: true },
  qty: { type: String, required: true },
  price: { type: String, required: true, unique: true },
  total: {type: String, required: true}
});


export default mongoose.model("billing_item", billingSchema);
