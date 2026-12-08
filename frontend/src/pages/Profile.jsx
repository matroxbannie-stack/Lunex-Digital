import { Link, useNavigate, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LogOut,
  Mail,
  BadgeCheck,
  Rocket,
  Star,
  FolderOpen,
  ArrowRight,
} from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import Reveal from "../components/Reveal";
import { useUserAuth } from "../context/UserAuthContext";

export default function Profile() {
  const { user, logout } = useUserAuth();
  const navigate = useNavigate();

  // Admins belong in the admin panel, not the user dashboard
  if (user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const avatar =
    user?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || "User"
    )}&background=7c3aed&color=fff&bold=true&size=128`;

  const quickLinks = [
    { Icon: Rocket, title: "Book a Project", desc: "Start a new website request", to: "/book-now", color: "from-primary-600 to-primary-400" },
    { Icon: FolderOpen, title: "Our Projects", desc: "Browse our portfolio", to: "/projects", color: "from-accent-600 to-accent-400" },
    { Icon: Star, title: "Leave a Review", desc: "Share your experience", to: "/reviews", color: "from-amber-600 to-amber-400" },
  ];

  return (
    <PageWrapper>
      <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10">
          {/* Header card */}
          <Reveal direction="up">
            <div className="glass p-8 md:p-10 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary-600/20 rounded-full blur-3xl" />
              <div className="relative flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 blur-md opacity-50" />
                  <img
                    src={avatar}
                    alt={user?.name}
                    className="relative w-24 h-24 rounded-full object-cover border-4 border-dark-100"
                  />
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h1 className="font-display text-3xl font-bold text-white flex items-center justify-center sm:justify-start gap-2">
                    {user?.name}
                    {user?.isVerified && (
                      <BadgeCheck className="w-6 h-6 text-accent-400" />
                    )}
                  </h1>
                  <p className="text-slate-400 flex items-center justify-center sm:justify-start gap-2 mt-2">
                    <Mail size={16} /> {user?.email}
                  </p>
                  <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-300 border border-primary-500/20 capitalize">
                    {user?.authProvider === "google" ? "Google Account" : "Member"}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition text-sm font-medium"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          </Reveal>

          {/* Welcome message */}
          <Reveal direction="up" delay={0.1}>
            <div className="mt-8 mb-6">
              <h2 className="font-display text-xl font-semibold text-white">
                Welcome back, {user?.name?.split(" ")[0]} 👋
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                What would you like to do today?
              </p>
            </div>
          </Reveal>

          {/* Quick links */}
          <div className="grid sm:grid-cols-3 gap-5">
            {quickLinks.map((link, i) => {
              const Icon = link.Icon;
              return (
                <Reveal key={link.title} direction="up" delay={0.15 + i * 0.1}>
                  <Link
                    to={link.to}
                    className="glass p-6 glass-hover group block h-full"
                  >
                    <div
                      className={`w-12 h-12 grid place-items-center rounded-xl bg-gradient-to-br ${link.color} mb-4`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-display font-semibold text-white mb-1 flex items-center justify-between">
                      {link.title}
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition" />
                    </h3>
                    <p className="text-slate-400 text-sm">{link.desc}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
