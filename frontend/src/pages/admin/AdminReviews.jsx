import { useEffect, useState } from "react";
import { Check, X, Trash2, Star, Clock, Eye } from "lucide-react";
import toast from "react-hot-toast";
import API from "../../api/axios";
import Loader from "../../components/Loader";
import { StarDisplay } from "../../components/StarRating";

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all | pending | approved

  const fetchReviews = () => {
    setLoading(true);
    API.get("/reviews/all")
      .then((res) => setReviews(res.data.data))
      .catch(() => toast.error("Failed to load reviews"))
      .finally(() => setLoading(false));
  };

  useEffect(fetchReviews, []);

  const toggleApprove = async (id) => {
    try {
      const res = await API.put(`/reviews/${id}/approve`);
      setReviews((prev) =>
        prev.map((r) => (r._id === id ? res.data.data : r))
      );
      toast.success(
        res.data.data.approved ? "Review approved & published" : "Review hidden"
      );
    } catch {
      toast.error("Failed to update review");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this review?")) return;
    try {
      await API.delete(`/reviews/${id}`);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      toast.success("Review deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const filtered = reviews.filter((r) => {
    if (filter === "pending") return !r.approved;
    if (filter === "approved") return r.approved;
    return true;
  });

  const pendingCount = reviews.filter((r) => !r.approved).length;

  if (loading) return <Loader label="Loading reviews..." />;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Customer Reviews
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {reviews.length} total · {pendingCount} pending approval
          </p>
        </div>
        <div className="flex gap-2">
          {[
            { id: "all", label: "All" },
            { id: "pending", label: `Pending (${pendingCount})` },
            { id: "approved", label: "Approved" },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                filter === f.id
                  ? "bg-primary-600 text-white"
                  : "bg-white/5 text-slate-400 border border-white/10 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass p-12 text-center">
          <Star className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No reviews in this category.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((r) => (
            <div
              key={r._id}
              className={`glass p-5 border ${
                r.approved ? "border-green-500/20" : "border-amber-500/20"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={
                      r.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        r.name
                      )}&background=7c3aed&color=fff&bold=true`
                    }
                    alt={r.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="min-w-0">
                    <p className="text-white font-medium text-sm truncate">
                      {r.name}
                    </p>
                    {r.role && (
                      <p className="text-slate-500 text-xs truncate">{r.role}</p>
                    )}
                  </div>
                </div>
                <span
                  className={`shrink-0 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    r.approved
                      ? "bg-green-500/20 text-green-300"
                      : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {r.approved ? (
                    <>
                      <Eye size={11} /> Live
                    </>
                  ) : (
                    <>
                      <Clock size={11} /> Pending
                    </>
                  )}
                </span>
              </div>

              <StarDisplay rating={r.rating} size={14} />

              <p className="text-slate-300 text-sm leading-relaxed mt-3 mb-4">
                "{r.message}"
              </p>

              <p className="text-slate-600 text-xs mb-4">
                {new Date(r.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleApprove(r._id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition ${
                    r.approved
                      ? "bg-amber-500/10 border border-amber-500/20 text-amber-300 hover:bg-amber-500/20"
                      : "bg-green-500/10 border border-green-500/20 text-green-300 hover:bg-green-500/20"
                  }`}
                >
                  {r.approved ? (
                    <>
                      <X size={14} /> Unpublish
                    </>
                  ) : (
                    <>
                      <Check size={14} /> Approve
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleDelete(r._id)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-xs transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
