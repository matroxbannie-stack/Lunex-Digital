import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      // Not required for Google sign-in users
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    avatar: {
      type: String,
      default: "",
    },
    // Google OAuth
    googleId: {
      type: String,
      default: null,
    },
    authProvider: {
      type: String,
      enum: ["email", "google"],
      default: "email",
    },
    // Email verification
    isVerified: {
      type: Boolean,
      default: false,
    },
    verifyOtp: {
      type: String,
      select: false,
    },
    verifyOtpExpire: {
      type: Date,
      select: false,
    },
    // Password reset
    resetOtp: {
      type: String,
      select: false,
    },
    resetOtpExpire: {
      type: Date,
      select: false,
    },
  },
  { timestamps: true }
);

// Hash password before saving (only if modified and present)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false;
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate a 6-digit OTP, store its hash + expiry, return the plain OTP
userSchema.methods.generateOtp = function (type = "verify", minutes = 10) {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const hashed = crypto.createHash("sha256").update(otp).digest("hex");
  const expire = Date.now() + minutes * 60 * 1000;

  if (type === "verify") {
    this.verifyOtp = hashed;
    this.verifyOtpExpire = expire;
  } else {
    this.resetOtp = hashed;
    this.resetOtpExpire = expire;
  }
  return otp;
};

// Verify an OTP against the stored hash + expiry
userSchema.methods.checkOtp = function (otp, type = "verify") {
  const hashed = crypto.createHash("sha256").update(String(otp)).digest("hex");
  if (type === "verify") {
    return (
      this.verifyOtp === hashed &&
      this.verifyOtpExpire &&
      this.verifyOtpExpire > Date.now()
    );
  }
  return (
    this.resetOtp === hashed &&
    this.resetOtpExpire &&
    this.resetOtpExpire > Date.now()
  );
};

const User = mongoose.model("User", userSchema);
export default User;
