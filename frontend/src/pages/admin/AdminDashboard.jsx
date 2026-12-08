import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FolderKanban,
  Inbox,
  Star,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

import Logo from "../../components/Logo";
import { useUserAuth } from "../../context/UserAuthContext";
import AdminOverview from "./AdminOverview";
import AdminProjects from "./AdminProjects";
import AdminBookings from "./AdminBookings";
import AdminReviews from "./AdminReviews";

const tabs = [
  { id: "overview", label: "Overview", Icon: LayoutDashboard },
  { id: "projects", label: "Projects", Icon: FolderKanban },
  { id: "bookings", label: "Bookings", Icon: Inbox },
  { id: "reviews", label: "Reviews", Icon: Star },
];

export default function AdminDashboard() {
  const { user, logout } = useUserAuth();
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderTab = () => {
    switch (active) {
      case "projects":
        return <AdminProjects />;
      case "bookings":
        return <AdminBookings />;
      case "reviews":
        return <AdminReviews />;
      default:
        return <AdminOverview setActive={setActive} />;
    }
  };

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2.5 px-6 py-6 border-b border-white/10">
        <Logo className="w-9 h-9" />
        <div>
          <p className="font-display font-bold text-white leading-none">
            Lunex<span className="gradient-text">.</span>
          </p>
          <p className="text-slate-500 text-xs mt-1">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => {
              setActive(id);
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              active === id
                ? "bg-gradient-to-r from-primary-600/30 to-accent-500/20 text-white border border-primary-500/30"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          to="/"
          target="_blank"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition"
        >
          <ExternalLink size={18} />
          View Website
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-dark-200 border-r border-white/10 fixed inset-y-0 left-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 z-40"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25 }}
              className="lg:hidden fixed inset-y-0 left-0 w-64 flex flex-col bg-dark-200 border-r border-white/10 z-50"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-dark-200/80 backdrop-blur-xl border-b border-white/10 px-5 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-white p-2 -ml-2 rounded-lg hover:bg-white/10"
            >
              <Menu size={22} />
            </button>
            <h1 className="font-display text-lg font-semibold text-white capitalize">
              {tabs.find((t) => t.id === active)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-white text-sm font-medium">{user?.name}</p>
              <p className="text-slate-500 text-xs">{user?.email}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 grid place-items-center text-white font-semibold text-sm">
              {user?.name?.charAt(0) || "A"}
            </div>
          </div>
        </header>

        {/* Tab content */}
        <main className="p-5 lg:p-8">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderTab()}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
