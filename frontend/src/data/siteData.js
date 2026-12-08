import {
  Code2,
  Layers,
  Globe,
  ShoppingCart,
  Smartphone,
  Database,
  Palette,
  Rocket,
  ShieldCheck,
  Gauge,
  Headphones,
  Sparkles,
} from "lucide-react";

// ---- Tech stack (used across Services / Home) ----
export const techStack = [
  { name: "MERN Stack", desc: "MongoDB · Express · React · Node", color: "#22c55e" },
  { name: "Next.js", desc: "SSR & full-stack React framework", color: "#ffffff" },
  { name: "Vue.js", desc: "Progressive frontend framework", color: "#42b883" },
  { name: "Angular", desc: "Enterprise SPA framework", color: "#dd0031" },
  { name: "TypeScript", desc: "Typed, scalable JavaScript", color: "#3178c6" },
  { name: ".NET", desc: "Robust enterprise backends", color: "#7c3aed" },
  { name: "WordPress", desc: "CMS & custom themes/plugins", color: "#06b6d4" },
  { name: "Node.js", desc: "High-performance APIs", color: "#68a063" },
];

// ---- Core services (Services page) ----
export const services = [
  {
    icon: Layers,
    title: "MERN Stack Development",
    desc: "End-to-end web apps with MongoDB, Express, React & Node.js — fast, scalable and production-ready.",
    points: ["Custom REST & GraphQL APIs", "Real-time features", "Secure authentication"],
  },
  {
    icon: Rocket,
    title: "Next.js Applications",
    desc: "Blazing-fast, SEO-friendly websites & apps with server-side rendering and static generation.",
    points: ["SEO optimized", "Server components", "Edge performance"],
  },
  {
    icon: Code2,
    title: "Vue & Angular Apps",
    desc: "Modern single-page applications built with Vue.js and Angular for dynamic, interactive experiences.",
    points: ["Component architecture", "State management", "Reusable UI systems"],
  },
  {
    icon: Database,
    title: ".NET Enterprise Solutions",
    desc: "Robust, secure and scalable backends and enterprise systems powered by the .NET ecosystem.",
    points: ["C# / ASP.NET Core", "Enterprise APIs", "Database design"],
  },
  {
    icon: Globe,
    title: "WordPress Development",
    desc: "Custom WordPress themes, plugins and high-converting business & e-commerce websites.",
    points: ["Custom themes", "WooCommerce", "Speed optimization"],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    desc: "Complete online stores with payments, inventory, dashboards and a seamless shopping experience.",
    points: ["Stripe / PayPal", "Admin dashboards", "Cart & checkout"],
  },
  {
    icon: Palette,
    title: "UI/UX & Web Design",
    desc: "Pixel-perfect, conversion-focused interfaces with smooth animations and a premium feel.",
    points: ["Figma to code", "Design systems", "Micro-interactions"],
  },
  {
    icon: Smartphone,
    title: "Responsive & PWA",
    desc: "Mobile-first websites and progressive web apps that look stunning on every device.",
    points: ["Mobile-first", "Cross-browser", "Installable PWAs"],
  },
];

// ---- Why choose us ----
export const features = [
  {
    icon: Sparkles,
    title: "Premium Design",
    desc: "Every project is crafted with attention to detail, smooth animations and a modern aesthetic.",
  },
  {
    icon: Gauge,
    title: "Performance First",
    desc: "Optimized, lightning-fast websites that rank well and keep visitors engaged.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Scalable",
    desc: "Best practices in security and architecture so your product grows without limits.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    desc: "Clear communication and ongoing support — we're partners, not just a vendor.",
  },
];

// ---- Process steps ----
export const processSteps = [
  {
    no: "01",
    title: "Discovery & Planning",
    desc: "We understand your goals, audience and requirements to craft the perfect strategy.",
  },
  {
    no: "02",
    title: "Design & Prototype",
    desc: "We design intuitive, beautiful interfaces and validate them before development.",
  },
  {
    no: "03",
    title: "Development",
    desc: "Our engineers build your product with clean, scalable and well-tested code.",
  },
  {
    no: "04",
    title: "Launch & Support",
    desc: "We deploy, optimize and provide ongoing support to keep you ahead.",
  },
];

// ---- Stats ----
export const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 40, suffix: "+", label: "Happy Clients" },
  { value: 8, suffix: "+", label: "Technologies" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

// ---- Founders (About page) ----
export const founders = [
  {
    name: "CH Hassan",
    role: "Co-Founder & CEO",
    bio: "A visionary full-stack engineer and the driving force behind Lunex Digital's technical excellence. Hassan leads architecture, strategy and ensures every product is built to the highest standard.",
    avatar:
      "https://ui-avatars.com/api/?name=CH+Hassan&background=7c3aed&color=fff&size=256&bold=true",
    skills: ["Full-Stack Architecture", "MERN", "Cloud & DevOps", "Strategy"],
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
  {
    name: "Muhammad Subhan",
    role: "Co-Founder & CTO",
    bio: "A creative technologist passionate about design and engineering. Subhan oversees front-end innovation, UI/UX and brings premium, animated experiences to life for every client.",
    avatar:
      "https://ui-avatars.com/api/?name=Muhammad+Subhan&background=06b6d4&color=fff&size=256&bold=true",
    skills: ["Frontend Engineering", "UI/UX Design", "Next.js", "Animations"],
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
];

// ---- Project type options (Book Now form) ----
export const projectTypes = [
  "MERN Stack Web App",
  "Next.js Website",
  "Vue.js Application",
  "Angular Application",
  ".NET Enterprise Solution",
  "WordPress Website",
  "E-Commerce Store",
  "UI/UX Design",
  "Other",
];

export const budgetRanges = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
];
