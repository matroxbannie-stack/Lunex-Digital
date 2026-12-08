import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, index }) {
  const fallback =
    "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&q=80";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="group relative rounded-2xl overflow-hidden border border-white/10 bg-dark-100 hover:border-primary-500/40 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image || fallback}
          alt={project.title}
          onError={(e) => (e.target.src = fallback)}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-100 via-dark-100/40 to-transparent" />

        {/* category badge */}
        {project.category && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-dark-400/80 backdrop-blur text-primary-300 border border-primary-500/30">
            {project.category}
          </span>
        )}

        {/* hover overlay links */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition duration-500 bg-dark-400/60 backdrop-blur-sm">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 grid place-items-center rounded-full bg-primary-600 text-white hover:scale-110 transition"
              title="Live Demo"
            >
              <ExternalLink size={20} />
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 grid place-items-center rounded-full bg-white/10 border border-white/20 text-white hover:scale-110 transition"
              title="Source Code"
            >
              <Github size={20} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-display text-lg font-semibold text-white group-hover:text-primary-300 transition">
            {project.title}
          </h3>
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 group-hover:text-accent-400 transition shrink-0"
            >
              <ArrowUpRight size={20} />
            </a>
          )}
        </div>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {project.technologies?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-slate-300 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
