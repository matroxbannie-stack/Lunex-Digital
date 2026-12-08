import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

// Email to promote: pass as argument OR uses ADMIN_EMAIL from .env
const EMAIL = (
  process.argv[2] ||
  process.env.ADMIN_EMAIL ||
  "digitallunex@gmail.com"
).toLowerCase();

const run = async () => {
  await connectDB();

  const user = await User.findOne({ email: EMAIL }).select("+password");

  if (!user) {
    console.log(`\n❌ No account found for: ${EMAIL}`);
    console.log("   → First sign up with this email at /signup (and verify),");
    console.log("     OR run `npm run seed` to create the admin, then run this again.\n");
    process.exit(1);
  }

  user.role = "admin";
  user.isVerified = true;

  // If an admin password is set in .env, (re)set it so you know the password
  if (process.env.ADMIN_PASSWORD) {
    user.password = process.env.ADMIN_PASSWORD;
  }

  await user.save();

  console.log(`\n✅ SUCCESS! "${EMAIL}" is now an ADMIN.`);
  console.log("   Role:     admin");
  console.log("   Verified: yes");
  if (process.env.ADMIN_PASSWORD) {
    console.log(`   Password: ${process.env.ADMIN_PASSWORD}`);
  }
  console.log("\n👉 Now LOG OUT in the browser, then log in again at:");
  console.log("   http://localhost:5173/login");
  console.log("   You'll be taken straight to the Admin Panel.\n");
  process.exit(0);
};

run().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
