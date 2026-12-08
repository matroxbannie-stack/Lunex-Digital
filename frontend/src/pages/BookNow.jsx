import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Loader2,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText } from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import API from "../api/axios";
import { projectTypes, budgetRanges } from "../data/siteData";

export default function BookNow() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    deadline: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.projectType || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await API.post("/bookings", form);
      toast.success(res.data.message || "Request sent successfully!");
      setSuccess(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        deadline: "",
        message: "",
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    { Icon: Mail, label: "Email", value: "hello@lunexdigital.com" },
    { Icon: Phone, label: "Phone", value: "+92 300 000 0000" },
    { Icon: MapPin, label: "Location", value: "Karachi, Pakistan" },
    { Icon: Clock, label: "Response Time", value: "Within 24 hours" },
  ];

  return (
    <PageWrapper>
      {/* HERO */}
      <section className="relative pt-36 pb-12 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10 text-center">
          <Reveal direction="up">
            <span className="badge mb-5">
              <Sparkles size={14} /> Let's Work Together
            </span>
          </Reveal>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            <AnimatedText text="Book Your" />
            <br />
            <AnimatedText
              text="Dream Project"
              highlight={["Dream"]}
              delay={0.3}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-2xl mx-auto text-slate-400 leading-relaxed"
          >
            Tell us about your project and our team will get back to you with a
            tailored plan and quote — completely free.
          </motion.p>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="section pt-6">
        <div className="container-x">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact info sidebar */}
            <Reveal direction="right" className="lg:col-span-2">
              <div className="glass p-8 h-full relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-600/20 rounded-full blur-3xl" />
                <div className="relative">
                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    Get in Touch
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    Prefer to reach out directly? Here's how you can find us.
                  </p>

                  <div className="space-y-6">
                    {contactInfo.map(({ Icon, label, value }) => (
                      <div key={label} className="flex items-center gap-4">
                        <div className="w-11 h-11 shrink-0 grid place-items-center rounded-xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10">
                          <Icon className="w-5 h-5 text-accent-400" />
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs">{label}</p>
                          <p className="text-white text-sm font-medium">
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 pt-8 border-t border-white/10">
                    <h4 className="font-semibold text-white mb-4 text-sm">
                      Why Book With Us?
                    </h4>
                    <ul className="space-y-3">
                      {[
                        "Free consultation & quote",
                        "No obligation to proceed",
                        "Transparent pricing",
                        "Expert technical advice",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-slate-300 text-sm"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-accent-400 shrink-0"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal direction="left" className="lg:col-span-3">
              <div className="glass p-8 md:p-10">
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 grid place-items-center rounded-full bg-gradient-to-br from-green-500/20 to-accent-500/20 border border-green-500/30">
                      <CheckCircle2 className="w-10 h-10 text-green-400" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-3">
                      Request Received!
                    </h3>
                    <p className="text-slate-400 max-w-md mx-auto mb-8">
                      Thank you for reaching out. Our team will review your
                      project details and contact you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="btn-ghost"
                    >
                      Submit Another Request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="input-label">Full Name *</label>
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
                        <label className="input-label">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="input"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="input-label">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+92 300 0000000"
                          className="input"
                        />
                      </div>
                      <div>
                        <label className="input-label">Company (optional)</label>
                        <input
                          type="text"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Your Company"
                          className="input"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="input-label">Project Type *</label>
                        <select
                          name="projectType"
                          value={form.projectType}
                          onChange={handleChange}
                          className="input"
                          required
                        >
                          <option value="">Select a type</option>
                          {projectTypes.map((type) => (
                            <option
                              key={type}
                              value={type}
                              className="bg-dark-100"
                            >
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="input-label">Budget Range</label>
                        <select
                          name="budget"
                          value={form.budget}
                          onChange={handleChange}
                          className="input"
                        >
                          <option value="">Select a range</option>
                          {budgetRanges.map((range) => (
                            <option
                              key={range}
                              value={range}
                              className="bg-dark-100"
                            >
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="input-label">Desired Deadline</label>
                      <input
                        type="text"
                        name="deadline"
                        value={form.deadline}
                        onChange={handleChange}
                        placeholder="e.g. 2 months, ASAP, flexible"
                        className="input"
                      />
                    </div>

                    <div>
                      <label className="input-label">Project Details *</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Describe your project, features you need, target audience, and any references..."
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
                          <Loader2 size={18} className="animate-spin" /> Sending
                          Request...
                        </>
                      ) : (
                        <>
                          Submit Project Request
                          <Send
                            size={17}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </>
                      )}
                    </button>
                    <p className="text-center text-slate-500 text-xs">
                      We respect your privacy. Your details are safe with us.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
