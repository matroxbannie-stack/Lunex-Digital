import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";
import Logo from "./Logo";

const perks = [
  "Track your project requests",
  "Manage your bookings & reviews",
  "Premium support & faster delivery",
];

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex bg-dark relative overflow-hidden">
      <AnimatedBackground dense />

      {/* Left brand panel (desktop) */}
      <div className="hidden lg:flex w-1/2 relative z-10 flex-col justify-between p-12 border-r border-white/10">
        <Link to="/" className="flex items-center gap-2.5 w-fit">
          <Logo className="w-10 h-10" />
          <span className="font-display text-2xl font-bold text-white">
            Lunex<span className="gradient-text">.</span>
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="badge mb-6">
            <Sparkles size={14} /> Welcome to Lunex Digital
          </span>
          <h2 className="font-display text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-6">
            Build something <br />
            <span className="gradient-text">extraordinary</span> with us.
          </h2>
          <p className="text-slate-400 max-w-md leading-relaxed mb-8">
            Join Lunex Digital and bring your ideas to life with premium,
            full-stack web development.
          </p>
          <ul className="space-y-4">
            {perks.map((perk, i) => (
              <motion.li
                key={perk}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="flex items-center gap-3 text-slate-300"
              >
                <CheckCircle2 size={20} className="text-accent-400 shrink-0" />
                {perk}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <p className="text-slate-600 text-sm">
          © {new Date().getFullYear()} Lunex Digital. All rights reserved.
        </p>
      </div>

      {/* Right form panel */}
      <div className="w-full lg:w-1/2 relative z-10 flex items-center justify-center p-5 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Link
            to="/"
            className="lg:hidden inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition"
          >
            <ArrowLeft size={16} /> Back to website
          </Link>

          {/* Mobile logo */}
          <Link
            to="/"
            className="lg:hidden flex items-center gap-2.5 mb-8 w-fit"
          >
            <Logo className="w-10 h-10" />
            <span className="font-display text-2xl font-bold text-white">
              Lunex<span className="gradient-text">.</span>
            </span>
          </Link>

          <div className="glass p-7 sm:p-9">
            <div className="mb-7">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {title}
              </h1>
              {subtitle && (
                <p className="text-slate-400 text-sm mt-2">{subtitle}</p>
              )}
            </div>
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
