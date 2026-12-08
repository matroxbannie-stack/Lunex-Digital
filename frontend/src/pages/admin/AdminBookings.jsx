import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  Mail,
  Phone,
  Building2,
  Calendar,
  DollarSign,
  X,
  Inbox,
} from "lucide-react";
import toast from "react-hot-toast";
import API from "../../api/axios";
import Loader from "../../components/Loader";

const STATUSES = ["new", "contacted", "in-progress", "completed", "closed"];

const statusColors = {
  new: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  contacted: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  "in-progress": "bg-purple-500/20 text-purple-300 border-purple-500/30",
  completed: "bg-green-500/20 text-green-300 border-green-500/30",
  closed: "bg-slate-500/20 text-slate-300 border-slate-500/30",
};

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  const fetchBookings = () => {
    setLoading(true);
    API.get("/bookings")
      .then((res) => setBookings(res.data.data))
      .catch(() => toast.error("Failed to load bookings"))
      .finally(() => setLoading(false));
  };

  useEffect(fetchBookings, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}`, { status });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status } : b))
      );
      if (selected?._id === id) setSelected({ ...selected, status });
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this booking?")) return;
    try {
      await API.delete(`/bookings/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      setSelected(null);
      toast.success("Booking deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const filtered =
    filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  if (loading) return <Loader label="Loading bookings..." />;

  return (
    <div>
      {/* Header + filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Project Bookings
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {bookings.length} total request{bookings.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                filter === s
                  ? "bg-primary-600 text-white"
                  : "bg-white/5 text-slate-400 border border-white/10 hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass p-12 text-center">
          <Inbox className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No bookings found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => (
            <div
              key={b._id}
              onClick={() => setSelected(b)}
              className="glass p-5 glass-hover cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 grid place-items-center text-white font-semibold">
                  {b.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-medium truncate">{b.name}</p>
                  <p className="text-slate-500 text-xs truncate">
                    {b.projectType}
                    {b.budget && ` · ${b.budget}`}
                  </p>
                  <p className="text-slate-600 text-xs mt-1">
                    {new Date(b.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <select
                  value={b.status}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => updateStatus(b._id, e.target.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border capitalize cursor-pointer bg-dark-200 ${
                    statusColors[b.status]
                  }`}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-dark-100 text-white">
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(b._id);
                  }}
                  className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-dark-100 border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-dark-100 flex items-center justify-between p-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 grid place-items-center text-white font-semibold">
                      {selected.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white">
                        {selected.name}
                      </h3>
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-medium border capitalize mt-1 ${
                          statusColors[selected.status]
                        }`}
                      >
                        {selected.status}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  {[
                    { Icon: Mail, label: "Email", value: selected.email, link: `mailto:${selected.email}` },
                    { Icon: Phone, label: "Phone", value: selected.phone || "—", link: selected.phone ? `tel:${selected.phone}` : null },
                    { Icon: Building2, label: "Company", value: selected.company || "—" },
                    { Icon: DollarSign, label: "Budget", value: selected.budget || "—" },
                    { Icon: Calendar, label: "Deadline", value: selected.deadline || "—" },
                  ].map(({ Icon, label, value, link }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-9 h-9 shrink-0 grid place-items-center rounded-lg bg-white/5 border border-white/10">
                        <Icon size={16} className="text-accent-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-500 text-xs">{label}</p>
                        {link ? (
                          <a
                            href={link}
                            className="text-white text-sm hover:text-primary-300 transition break-all"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-white text-sm break-all">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <p className="text-slate-500 text-xs mb-2">Project Type</p>
                    <p className="text-primary-300 text-sm font-medium">
                      {selected.projectType}
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-500 text-xs mb-2">Project Details</p>
                    <p className="text-slate-300 text-sm leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10">
                      {selected.message}
                    </p>
                  </div>

                  {/* Status selector */}
                  <div>
                    <p className="text-slate-500 text-xs mb-2">Update Status</p>
                    <div className="flex flex-wrap gap-2">
                      {STATUSES.map((s) => (
                        <button
                          key={s}
                          onClick={() => updateStatus(selected._id, s)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border capitalize transition ${
                            selected.status === s
                              ? statusColors[s]
                              : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <a
                      href={`mailto:${selected.email}`}
                      className="flex-1 btn-primary text-sm"
                    >
                      <Mail size={16} /> Reply via Email
                    </a>
                    <button
                      onClick={() => handleDelete(selected._id)}
                      className="px-4 py-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
