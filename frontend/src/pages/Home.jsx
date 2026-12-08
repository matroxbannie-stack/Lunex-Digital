import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText, TypingText } from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ReviewCard from "../components/ReviewCard";
import Loader from "../components/Loader";
import API from "../api/axios";
import { techStack } from "../data/siteData";

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  useEffect(() => {
    API.get("/reviews")
      .then((res) => setReviews(res.data.data.slice(0, 3)))
      .catch(() => setReviews([]))
      .finally(() => setLoadingReviews(false));
  }, []);

  return (
    <PageWrapper>
      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
        <AnimatedBackground dense />

        <div className="container-x relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge mb-6">
                <Sparkles size={14} /> Full-Stack Web Development Agency
              </span>
            </motion.div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-white mb-6">
              <AnimatedText
                text="We Build Digital"
                highlight={[]}
              />
              <br />
              <AnimatedText
                text="Experiences That Scale"
                highlight={["Experiences", "Scale"]}
                delay={0.3}
              />
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-lg sm:text-xl text-slate-400 mb-3 h-8"
            >
              <span className="text-slate-300">We craft </span>
              <TypingText
                phrases={[
                  "MERN Stack Apps.",
                  "Next.js Websites.",
                  "Vue & Angular Apps.",
                  ".NET Solutions.",
                  "WordPress Sites.",
                ]}
                className="gradient-text font-semibold"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="max-w-2xl mx-auto text-slate-400 leading-relaxed mb-9"
            >
              Lunex Digital is a team of passionate engineers and designers
              building premium, high-performance websites & web applications
              that help your business stand out and grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/book-now" className="btn-primary group w-full sm:w-auto">
                Start Your Project
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link to="/projects" className="btn-ghost w-full sm:w-auto">
                View Our Work
              </Link>
            </motion.div>

            {/* trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-500"
            >
              {["No-risk consultation", "On-time delivery", "100% custom code"].map(
                (t) => (
                  <span key={t} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-accent-400" />
                    {t}
                  </span>
                )
              )}
            </motion.div>
          </div>
        </div>

        {/* scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-primary-400" />
          </div>
        </motion.div>
      </section>

      {/* ============ TECH MARQUEE ============ */}
      <section className="py-10 border-y border-white/10 bg-dark-300/50 overflow-hidden">
        <div className="container-x mb-6">
          <p className="text-center text-slate-500 text-sm uppercase tracking-widest">
            Technologies We Master
          </p>
        </div>
        <div className="relative">
          <div className="marquee-track gap-12">
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-3 whitespace-nowrap px-6 py-2"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: tech.color }}
                />
                <span className="font-display text-xl font-semibold text-slate-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
          {/* fade edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-dark to-transparent" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-dark to-transparent" />
        </div>
      </section>

      {/* ============ QUICK LINKS TO OTHER PAGES ============ */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            badge="Explore"
            title="Everything About Lunex, One Click Away"
            subtitle="Each part of our work now has its own dedicated page — take a look around."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { to: "/services", title: "Services", desc: "Full range of development services we offer." },
              { to: "/why-us", title: "Why Lunex", desc: "What sets us apart, in numbers and principles." },
              { to: "/process", title: "Our Process", desc: "How we take an idea from concept to launch." },
              { to: "/projects", title: "Projects", desc: "A look at the work we've shipped for clients." },
              { to: "/reviews", title: "Reviews", desc: "What clients say after working with us." },
              { to: "/about", title: "About Us", desc: "The team and story behind Lunex Digital." },
            ].map((item, i) => (
              <Reveal key={item.to} direction="up" delay={i * 0.08}>
                <Link to={item.to} className="glass p-7 glass-hover group flex flex-col h-full">
                  <h3 className="font-display font-semibold text-white text-lg mb-2 group-hover:text-primary-300 transition">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                    {item.desc}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm text-primary-300">
                    Visit page
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS PREVIEW ============ */}
      <section className="section bg-dark-300/40">
        <div className="container-x">
          <SectionHeading
            badge="Testimonials"
            title="Loved by Clients Worldwide"
            subtitle="Don't just take our word for it — here's what our clients say."
          />
          {loadingReviews ? (
            <Loader label="Loading reviews..." />
          ) : reviews.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <ReviewCard key={review._id} review={review} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500">
              No reviews yet. Be the first to leave one!
            </p>
          )}
          <div className="text-center mt-12">
            <Link to="/reviews" className="btn-ghost group">
              Read All Reviews
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section">
        <div className="container-x">
          <Reveal direction="scale">
            <div className="relative rounded-3xl overflow-hidden border border-primary-500/20 bg-gradient-to-br from-primary-900/40 via-dark-100 to-accent-900/30 p-10 md:p-16 text-center">
              <div className="absolute top-0 left-1/4 w-80 h-80 bg-primary-600/30 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-5">
                  Ready to Build Something{" "}
                  <span className="gradient-text">Amazing?</span>
                </h2>
                <p className="text-slate-300 max-w-2xl mx-auto mb-9 leading-relaxed">
                  Let's turn your idea into a stunning, high-performing digital
                  product. Get a free consultation today.
                </p>
                <Link to="/book-now" className="btn-primary group">
                  Book Your Project Now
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
    </PageWrapper>
  );
}
