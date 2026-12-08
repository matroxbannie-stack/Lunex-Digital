import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { StarDisplay } from "./StarRating";

export default function ReviewCard({ review, index = 0 }) {
  const avatar =
    review.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      review.name
    )}&background=7c3aed&color=fff&bold=true`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="relative glass glass-hover p-7 h-full flex flex-col"
    >
      <Quote className="absolute top-6 right-6 w-9 h-9 text-primary-500/20" />

      <StarDisplay rating={review.rating} size={16} />

      <p className="text-slate-300 leading-relaxed mt-4 mb-6 flex-1">
        “{review.message}”
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-white/10">
        <img
          src={avatar}
          alt={review.name}
          className="w-11 h-11 rounded-full object-cover border-2 border-primary-500/30"
        />
        <div>
          <p className="font-semibold text-white text-sm">{review.name}</p>
          {review.role && (
            <p className="text-slate-500 text-xs">{review.role}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
