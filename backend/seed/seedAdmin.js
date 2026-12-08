import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Project from "../models/Project.js";
import Review from "../models/Review.js";

dotenv.config();

const sampleProjects = [
  {
    title: "ShopEase — E-commerce Platform",
    description:
      "A full-featured MERN e-commerce store with cart, secure checkout, Stripe payments, and an admin dashboard for managing products and orders.",
    category: "MERN Stack",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    liveLink: "https://example.com",
    githubLink: "https://github.com",
    featured: true,
  },
  {
    title: "Nova Corporate Website",
    description:
      "A modern, animated corporate website built with Next.js and TailwindCSS featuring smooth scroll animations and a headless CMS.",
    category: "Next.js",
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    liveLink: "https://example.com",
    githubLink: "https://github.com",
    featured: true,
  },
  {
    title: "TaskFlow — SaaS Dashboard",
    description:
      "A productivity SaaS dashboard with real-time collaboration, built using Vue.js, with role-based access and analytics charts.",
    category: "Vue.js",
    technologies: ["Vue.js", "Node.js", "MongoDB", "Chart.js"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveLink: "https://example.com",
    githubLink: "https://github.com",
    featured: false,
  },
];

const sampleReviews = [
  {
    name: "Ayesha Khan",
    role: "Founder, StyleHub",
    rating: 5,
    message:
      "Lunex Digital delivered our e-commerce store ahead of schedule. The animations and UX are top-notch. Highly recommended!",
    approved: true,
  },
  {
    name: "Bilal Ahmed",
    role: "CEO, TechNova",
    rating: 5,
    message:
      "Professional team with strong full-stack expertise. They handled our MERN project flawlessly and communication was excellent.",
    approved: true,
  },
  {
    name: "Sara Malik",
    role: "Marketing Lead, Brightfy",
    rating: 4,
    message:
      "Beautiful, fast and responsive website. The scroll animations gave our brand a premium feel. Will work with them again.",
    approved: true,
  },
];

const seedData = async () => {
  try {
    await connectDB();

    // ---- Admin (create or fix existing) ----
    const adminEmail = (
      process.env.ADMIN_EMAIL || "admin@lunexdigital.com"
    ).toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";

    let admin = await User.findOne({ email: adminEmail }).select("+password");

    if (admin) {
      // Ensure this account is a proper, ready-to-use admin
      admin.name = process.env.ADMIN_NAME || "Lunex Admin";
      admin.role = "admin";
      admin.isVerified = true;
      admin.password = adminPassword; // reset to the .env password
      await admin.save();
      console.log("✅ Existing admin account updated & ready:");
    } else {
      await User.create({
        name: process.env.ADMIN_NAME || "Lunex Admin",
        email: adminEmail,
        password: adminPassword,
        role: "admin",
        isVerified: true,
      });
      console.log("✅ Admin created:");
    }
    console.log("   Email:   ", adminEmail);
    console.log("   Password:", adminPassword);
    console.log("   Login at: http://localhost:5173/login");

    // ---- Sample projects ----
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(sampleProjects);
      console.log(`✅ Inserted ${sampleProjects.length} sample projects`);
    } else {
      console.log("ℹ️  Projects already exist, skipping sample projects");
    }

    // ---- Sample reviews ----
    const reviewCount = await Review.countDocuments();
    if (reviewCount === 0) {
      await Review.insertMany(sampleReviews);
      console.log(`✅ Inserted ${sampleReviews.length} sample reviews`);
    } else {
      console.log("ℹ️  Reviews already exist, skipping sample reviews");
    }

    console.log("\n🌱 Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
};

seedData();
