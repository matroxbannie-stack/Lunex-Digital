import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -8 }}
      className="group card-spotlight glass-hover p-7 h-full"
    >
      {/* Icon */}
      <div className="relative w-14 h-14 mb-5">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 opacity-20 group-hover:opacity-40 blur-md transition" />
        <div className="relative w-14 h-14 grid place-items-center rounded-xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10 group-hover:border-primary-500/40 transition">
          <Icon className="w-7 h-7 text-primary-300 group-hover:text-accent-400 transition" />
        </div>
      </div>

      <h3 className="font-display text-lg font-semibold text-white mb-2.5">
        {service.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">
        {service.desc}
      </p>

      <ul className="space-y-2">
        {service.points?.map((point) => (
          <li
            key={point}
            className="flex items-center gap-2 text-sm text-slate-300"
          >
            <Check size={15} className="text-accent-400 shrink-0" />
            {point}
          </li>
        ))}
      </ul>

      {/* hover line */}
      <div className="mt-6 h-px w-full bg-gradient-to-r from-primary-500/0 via-primary-500/40 to-accent-400/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
}
