import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Zap, Star } from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText } from "../components/AnimatedText";
import Reveal, { StaggerContainer, StaggerItem } from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import CountUp from "../components/CountUp";
import { features, stats } from "../data/siteData";

export default function WhyUs() {
  return (
    <PageWrapper>
      {/* HERO */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10 text-center">
          <Reveal direction="up">
            <span className="badge mb-5">Why Lunex</span>
          </Reveal>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            <AnimatedText text="Your Partner in" />
            <br />
            <AnimatedText
              text="Digital Success"
              highlight={["Digital", "Success"]}
              delay={0.3}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-2xl mx-auto text-slate-400 leading-relaxed"
          >
            We don't just write code — we build relationships and products
            that drive real business value. Here's what sets us apart.
          </motion.p>
        </div>
      </section>

      {/* STATS */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} direction="up" delay={i * 0.1}>
                <div className="glass p-8 text-center glass-hover">
                  <div className="font-display text-4xl md:text-5xl font-bold gradient-text">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-slate-400 text-sm mt-2">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES + CODE CARD */}
      <section className="section bg-dark-300/40 relative overflow-hidden">
        <div className="blob w-[30rem] h-[30rem] bg-primary-600/10 top-0 right-0" />
        <div className="container-x relative">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeading
                badge="What Sets Us Apart"
                title="Built Different, Built Better"
                subtitle="Every engagement is backed by the same core principles."
                center={false}
              />
              <StaggerContainer className="space-y-5">
                {features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <StaggerItem key={f.title}>
                      <div className="flex gap-4 group">
                        <div className="w-12 h-12 shrink-0 grid place-items-center rounded-xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10 group-hover:scale-110 transition">
                          <Icon className="w-6 h-6 text-primary-300" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white mb-1">
                            {f.title}
                          </h3>
                          <p className="text-slate-400 text-sm leading-relaxed">
                            {f.desc}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>

            {/* Visual card */}
            <Reveal direction="left">
              <div className="relative">
                <div className="glass p-8 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-600/30 rounded-full blur-3xl" />
                  <div className="flex items-center gap-3 mb-6">
                    <Code2 className="w-8 h-8 text-accent-400" />
                    <span className="font-display text-xl font-semibold text-white">
                      Clean. Scalable. Fast.
                    </span>
                  </div>
                  <div className="space-y-3 font-mono text-sm">
                    {[
                      { c: "text-fuchsia-400", t: "const lunex = {" },
                      { c: "text-accent-400 pl-4", t: 'quality: "premium",' },
                      { c: "text-accent-400 pl-4", t: 'delivery: "on-time",' },
                      { c: "text-accent-400 pl-4", t: "support: 24/7," },
                      { c: "text-fuchsia-400", t: "};" },
                    ].map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 }}
                        className={line.c}
                      >
                        {line.t}
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="glass p-4 text-center">
                      <Zap className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">Lightning Fast</p>
                    </div>
                    <div className="glass p-4 text-center">
                      <Star className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">Premium Quality</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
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
