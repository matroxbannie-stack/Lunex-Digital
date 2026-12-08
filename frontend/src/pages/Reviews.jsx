import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageSquarePlus, Loader2, Star } from "lucide-react";
import toast from "react-hot-toast";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText } from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ReviewCard from "../components/ReviewCard";
import Loader from "../components/Loader";
import { StarInput, StarDisplay } from "../components/StarRating";
import API from "../api/axios";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    role: "",
    rating: 5,
    message: "",
  });

  const fetchReviews = () => {
    API.get("/reviews")
      .then((res) => setReviews(res.data.data))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  };

  useEffect(fetchReviews, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast.error("Please fill in your name and review.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await API.post("/reviews", form);
      toast.success(res.data.message || "Review submitted! Awaiting approval.");
      setForm({ name: "", role: "", rating: 5, message: "" });
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // average rating
  const avg =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : 0;

  return (
    <PageWrapper>
      {/* HERO */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10 text-center">
          <Reveal direction="up">
            <span className="badge mb-5">Client Reviews</span>
          </Reveal>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            <AnimatedText text="What Our Clients" />
            <br />
            <AnimatedText text="Say About Us" highlight={["Us"]} delay={0.3} />
          </h1>

          {!loading && reviews.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="inline-flex items-center gap-4 glass px-6 py-3 mt-2"
            >
              <span className="font-display text-3xl font-bold gradient-text">
                {avg}
              </span>
              <div className="text-left">
                <StarDisplay rating={Math.round(avg)} size={16} />
                <p className="text-slate-500 text-xs mt-1">
                  Based on {reviews.length} review
                  {reviews.length !== 1 ? "s" : ""}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* REVIEWS GRID */}
      <section className="section pt-4">
        <div className="container-x">
          {loading ? (
            <Loader label="Loading reviews..." />
          ) : reviews.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <ReviewCard key={review._id} review={review} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Star className="w-14 h-14 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-500">
                No reviews yet — be the first to share your experience!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SUBMIT FORM */}
      <section className="section bg-dark-300/40">
        <div className="container-x">
          <SectionHeading
            badge="Share Your Experience"
            title="Leave Us a Review"
            subtitle="Worked with us? We'd love to hear your feedback. Your review will appear after approval."
          />

          <Reveal direction="up">
            <div className="max-w-2xl mx-auto glass p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-11 h-11 grid place-items-center rounded-xl bg-gradient-to-br from-primary-600 to-accent-500">
                  <MessageSquarePlus className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Write a Review
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">
                      Role / Company
                    </label>
                    <input
                      type="text"
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      placeholder="CEO at Company"
                      className="input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Your Rating *
                  </label>
                  <StarInput
                    value={form.rating}
                    onChange={(rating) => setForm({ ...form, rating })}
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Your Review *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your experience working with Lunex Digital..."
                    className="input resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full group disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      Submit Review
                      <Send
                        size={17}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
