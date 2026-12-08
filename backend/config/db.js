import mongoose from "mongoose";
import dns from "dns";

// Force Node to use Google DNS for SRV lookups.
// Fixes "querySrv ECONNREFUSED" on some ISPs/networks (common in some regions).
try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {
  // ignore if not supported
}

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
