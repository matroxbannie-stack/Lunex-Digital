import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
    },
    company: {
      type: String,
      default: "",
      trim: true,
    },
    projectType: {
      type: String, // e.g. "MERN App", "WordPress", ".NET", etc.
      required: [true, "Project type is required"],
    },
    budget: {
      type: String,
      default: "",
    },
    deadline: {
      type: String,
      default: "",
    },
    message: {
      type: String,
      required: [true, "Project details are required"],
    },
    status: {
      type: String,
      enum: ["new", "contacted", "in-progress", "completed", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
