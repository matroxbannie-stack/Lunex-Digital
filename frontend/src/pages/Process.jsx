import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText } from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { processSteps } from "../data/siteData";

export default function Process() {
  return (
    <PageWrapper>
      {/* HERO */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10 text-center">
          <Reveal direction="up">
            <span className="badge mb-5">Our Process</span>
          </Reveal>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            <AnimatedText text="How We Bring" />
            <br />
            <AnimatedText
              text="Ideas to Life"
              highlight={["Ideas"]}
              delay={0.3}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-2xl mx-auto text-slate-400 leading-relaxed"
          >
            A proven, transparent workflow that keeps you involved at every
            step, from the first conversation to launch day and beyond.
          </motion.p>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="relative">
            <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-px bg-gradient-to-r from-primary-500/0 via-primary-500/40 to-accent-400/0" />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, i) => (
                <Reveal key={step.no} direction="up" delay={i * 0.12}>
                  <div className="relative glass p-7 h-full glass-hover group">
                    <div className="font-display text-5xl font-bold text-white/5 group-hover:text-primary-500/20 transition absolute top-4 right-5">
                      {step.no}
                    </div>
                    <div className="w-12 h-12 grid place-items-center rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 text-white font-bold mb-5">
                      {step.no}
                    </div>
                    <h3 className="font-display font-semibold text-white text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY THIS PROCESS WORKS */}
      <section className="section bg-dark-300/40">
        <div className="container-x">
          <SectionHeading
            badge="Why It Works"
            title="Structured, Yet Flexible"
            subtitle="Every project is different, but the fundamentals of a smooth delivery stay the same."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Clear Milestones", desc: "You always know what stage your project is at and what comes next." },
              { title: "Regular Check-ins", desc: "Short, frequent updates instead of long silences between calls." },
              { title: "Room to Adjust", desc: "Feedback is built into the process, not squeezed in at the end." },
            ].map((item, i) => (
              <Reveal key={item.title} direction="up" delay={i * 0.1}>
                <div className="glass p-7 h-full glass-hover">
                  <h3 className="font-display font-semibold text-white text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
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
                  Ready to Start the{" "}
                  <span className="gradient-text">First Step?</span>
                </h2>
                <p className="text-slate-300 max-w-2xl mx-auto mb-9 leading-relaxed">
                  Tell us about your project and we'll walk you through exactly
                  how we'd approach it.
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
