import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, FolderOpen } from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText } from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import Loader from "../components/Loader";
import API from "../api/axios";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    API.get("/projects")
      .then((res) => setProjects(res.data.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "All",
    ...new Set(projects.map((p) => p.category).filter(Boolean)),
  ];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <PageWrapper>
      {/* HERO */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10 text-center">
          <Reveal direction="up">
            <span className="badge mb-5">Our Portfolio</span>
          </Reveal>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            <AnimatedText text="Projects That" />
            <br />
            <AnimatedText
              text="Speak for Themselves"
              highlight={["Themselves"]}
              delay={0.3}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-2xl mx-auto text-slate-400 leading-relaxed"
          >
            Explore a selection of our recent work — each crafted with care,
            precision, and a focus on results.
          </motion.p>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section pt-4">
        <div className="container-x">
          {loading ? (
            <Loader label="Loading projects..." />
          ) : projects.length === 0 ? (
            <Reveal direction="up">
              <div className="text-center py-20">
                <FolderOpen className="w-16 h-16 text-slate-600 mx-auto mb-5" />
                <h3 className="font-display text-xl font-semibold text-white mb-2">
                  No Projects Yet
                </h3>
                <p className="text-slate-500 mb-6">
                  Projects added from the admin panel will appear here.
                </p>
                <Link to="/book-now" className="btn-primary">
                  Start a Project
                </Link>
              </div>
            </Reveal>
          ) : (
            <>
              {/* Filters */}
              {categories.length > 1 && (
                <Reveal direction="up">
                  <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                          filter === cat
                            ? "bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-lg shadow-primary-600/30"
                            : "bg-white/5 text-slate-400 border border-white/10 hover:text-white hover:border-primary-500/40"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </Reveal>
              )}

              {/* Grid */}
              <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                <AnimatePresence mode="popLayout">
                  {filtered.map((project, i) => (
                    <motion.div
                      key={project._id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                    >
                      <ProjectCard project={project} index={i} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      {!loading && projects.length > 0 && (
        <section className="section pt-0">
          <div className="container-x">
            <Reveal direction="scale">
              <div className="relative rounded-3xl overflow-hidden border border-primary-500/20 bg-gradient-to-br from-primary-900/40 via-dark-100 to-accent-900/30 p-10 md:p-14 text-center">
                <div className="absolute top-0 left-1/3 w-80 h-80 bg-primary-600/30 rounded-full blur-3xl" />
                <div className="relative">
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                    Want to See Your Idea Here?
                  </h2>
                  <p className="text-slate-300 max-w-xl mx-auto mb-8">
                    Let's create your next success story together.
                  </p>
                  <Link to="/book-now" className="btn-primary group">
                    Start Your Project
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </PageWrapper>
  );
}
