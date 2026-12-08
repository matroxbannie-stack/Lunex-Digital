import { useEffect, useState } from "react";
import {
  FolderKanban,
  Inbox,
  Star,
  Clock,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import API from "../../api/axios";
import Loader from "../../components/Loader";

export default function AdminOverview({ setActive }) {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get("/projects"),
      API.get("/bookings"),
      API.get("/reviews/all"),
    ])
      .then(([proj, book, rev]) => {
        const bookings = book.data.data;
        setStats({
          projects: proj.data.count,
          bookings: bookings.length,
          newBookings: bookings.filter((b) => b.status === "new").length,
          reviews: rev.data.count,
          pendingReviews: rev.data.data.filter((r) => !r.approved).length,
        });
        setRecentBookings(bookings.slice(0, 5));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading dashboard..." />;

  const cards = [
    {
      label: "Total Projects",
      value: stats.projects,
      Icon: FolderKanban,
      color: "from-primary-600 to-primary-400",
      tab: "projects",
    },
    {
      label: "Total Bookings",
      value: stats.bookings,
      sub: `${stats.newBookings} new`,
      Icon: Inbox,
      color: "from-accent-600 to-accent-400",
      tab: "bookings",
    },
    {
      label: "Total Reviews",
      value: stats.reviews,
      sub: `${stats.pendingReviews} pending`,
      Icon: Star,
      color: "from-amber-600 to-amber-400",
      tab: "reviews",
    },
    {
      label: "New Inquiries",
      value: stats.newBookings,
      Icon: TrendingUp,
      color: "from-fuchsia-600 to-fuchsia-400",
      tab: "bookings",
    },
  ];

  const statusColors = {
    new: "bg-blue-500/20 text-blue-300",
    contacted: "bg-amber-500/20 text-amber-300",
    "in-progress": "bg-purple-500/20 text-purple-300",
    completed: "bg-green-500/20 text-green-300",
    closed: "bg-slate-500/20 text-slate-300",
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="font-display text-2xl font-bold text-white">
          Welcome back 👋
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Here's what's happening with Lunex Digital today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map(({ label, value, sub, Icon, color, tab }) => (
          <button
            key={label}
            onClick={() => setActive(tab)}
            className="glass p-6 text-left glass-hover group"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 grid place-items-center rounded-xl bg-gradient-to-br ${color}`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition" />
            </div>
            <p className="font-display text-3xl font-bold text-white">{value}</p>
            <p className="text-slate-400 text-sm mt-1">{label}</p>
            {sub && (
              <p className="text-accent-400 text-xs mt-1 font-medium">{sub}</p>
            )}
          </button>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="glass p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-lg font-semibold text-white flex items-center gap-2">
            <Clock size={18} className="text-accent-400" />
            Recent Bookings
          </h3>
          <button
            onClick={() => setActive("bookings")}
            className="text-primary-300 text-sm hover:text-primary-200 transition flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </button>
        </div>

        {recentBookings.length === 0 ? (
          <p className="text-slate-500 text-sm text-center py-8">
            No bookings yet.
          </p>
        ) : (
          <div className="space-y-3">
            {recentBookings.map((b) => (
              <div
                key={b._id}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {b.name}
                  </p>
                  <p className="text-slate-500 text-xs truncate">
                    {b.projectType} · {b.email}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 ml-3 ${
                    statusColors[b.status] || statusColors.new
                  }`}
                >
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
