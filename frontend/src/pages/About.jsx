import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Linkedin,
  Github,
  Twitter,
  Target,
  Eye,
  Heart,
  ArrowRight,
  Quote,
} from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText } from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import CountUp from "../components/CountUp";
import { founders, stats } from "../data/siteData";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To empower businesses with cutting-edge, scalable digital solutions that drive real growth and deliver exceptional user experiences.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To become a globally trusted web development partner known for premium quality, innovation, and client success.",
  },
  {
    icon: Heart,
    title: "Our Values",
    desc: "Transparency, quality, and a relentless commitment to our clients. We treat every project like it's our own.",
  },
];

export default function About() {
  return (
    <PageWrapper>
      {/* HERO */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10 text-center">
          <Reveal direction="up">
            <span className="badge mb-5">About Lunex Digital</span>
          </Reveal>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            <AnimatedText text="Crafting Digital" />
            <br />
            <AnimatedText
              text="Excellence Since Day One"
              highlight={["Excellence"]}
              delay={0.3}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-2xl mx-auto text-slate-400 leading-relaxed"
          >
            We're a passionate team of developers and designers on a mission to
            build web experiences that make brands shine and businesses thrive.
          </motion.p>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <Reveal direction="right">
              <div>
                <span className="badge mb-4">Our Story</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                  From a Shared Vision to a{" "}
                  <span className="gradient-text">Trusted Agency</span>
                </h2>
                <div className="space-y-4 text-slate-400 leading-relaxed">
                  <p>
                    Lunex Digital was founded by two friends and engineers who
                    shared a single belief: that great software is a blend of
                    powerful engineering and beautiful design.
                  </p>
                  <p>
                    What started as a passion for building things has grown into
                    a full-service web development agency. We specialize in the
                    entire modern web stack — from MERN and Next.js to .NET and
                    WordPress — delivering products that are fast, scalable, and
                    a joy to use.
                  </p>
                  <p>
                    Today, we partner with startups and businesses around the
                    world, turning ambitious ideas into polished digital
                    realities.
                  </p>
                </div>
                <Link to="/book-now" className="btn-primary group mt-8">
                  Work With Us
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal direction="left">
              <div className="grid grid-cols-2 gap-5">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`glass p-7 text-center glass-hover ${
                      i % 2 === 1 ? "translate-y-6" : ""
                    }`}
                  >
                    <div className="font-display text-4xl font-bold gradient-text">
                      <CountUp end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-slate-400 text-sm mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="section bg-dark-300/40">
        <div className="container-x">
          <SectionHeading
            badge="What Drives Us"
            title="Built on Strong Foundations"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} direction="up" delay={i * 0.12}>
                  <div className="glass p-8 h-full glass-hover group text-center">
                    <div className="w-16 h-16 mx-auto mb-6 grid place-items-center rounded-2xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10 group-hover:scale-110 transition">
                      <Icon className="w-8 h-8 text-primary-300" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white mb-3">
                      {v.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="section relative overflow-hidden">
        <div className="blob w-[35rem] h-[35rem] bg-primary-600/10 top-20 -left-40" />
        <div className="container-x relative">
          <SectionHeading
            badge="Meet the Team"
            title="The Founders Behind Lunex"
            subtitle="Two minds, one vision — driving every project with expertise and passion."
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {founders.map((founder, i) => (
              <Reveal key={founder.name} direction="up" delay={i * 0.15}>
                <div className="group relative glass p-8 glass-hover h-full">
                  {/* glow */}
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary-500/60 to-transparent" />

                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 blur-md opacity-40 group-hover:opacity-70 transition" />
                      <img
                        src={founder.avatar}
                        alt={founder.name}
                        className="relative w-28 h-28 rounded-full object-cover border-4 border-dark-100"
                      />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {founder.name}
                    </h3>
                    <p className="text-accent-400 font-medium text-sm mb-4">
                      {founder.role}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">
                      {founder.bio}
                    </p>

                    {/* skills */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                      {founder.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* socials */}
                    <div className="flex gap-3">
                      {[
                        { Icon: Linkedin, href: founder.socials.linkedin },
                        { Icon: Github, href: founder.socials.github },
                        { Icon: Twitter, href: founder.socials.twitter },
                      ].map(({ Icon, href }, idx) => (
                        <a
                          key={idx}
                          href={href}
                          className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-primary-600/20 hover:border-primary-500/40 transition"
                        >
                          <Icon size={16} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="section">
        <div className="container-x">
          <Reveal direction="scale">
            <div className="relative max-w-3xl mx-auto text-center glass p-10 md:p-14">
              <Quote className="w-12 h-12 text-primary-500/30 mx-auto mb-6" />
              <p className="font-display text-2xl md:text-3xl text-white leading-relaxed mb-6">
                "We believe technology should be{" "}
                <span className="gradient-text">beautiful, fast, and built to last.</span>{" "}
                That's the standard we hold for every line of code."
              </p>
              <p className="text-slate-400">— The Lunex Digital Team</p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
