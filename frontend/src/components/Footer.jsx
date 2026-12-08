import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Instagram } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-dark-300 overflow-hidden">
      {/* glow */}
      <div className="blob w-[30rem] h-[30rem] bg-primary-600/10 -bottom-40 left-1/4" />

      <div className="container-x relative py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <Logo className="w-9 h-9" />
              <span className="font-display text-xl font-bold text-white">
                Lunex<span className="gradient-text">.</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              We build premium, scalable websites & web apps that help businesses
              grow. Full-stack development done right.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin, href: "#" },
                { Icon: Github, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Instagram, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-primary-600/20 hover:border-primary-500/40 transition"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5">Company</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Projects", path: "/projects" },
                { name: "Reviews", path: "/reviews" },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-slate-400 hover:text-primary-300 transition inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition" />
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5">Services</h4>
            <ul className="space-y-3 text-sm">
              {[
                "MERN Development",
                "Next.js Apps",
                "WordPress",
                ".NET Solutions",
                "UI/UX Design",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-slate-400 hover:text-primary-300 transition"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5">Get in Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-slate-400">
                <Mail size={17} className="text-accent-400 mt-0.5 shrink-0" />
                <a href="mailto:hello@lunexdigital.com" className="hover:text-white transition">
                  hello@lunexdigital.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <Phone size={17} className="text-accent-400 mt-0.5 shrink-0" />
                <a href="tel:+923000000000" className="hover:text-white transition">
                  +92 300 000 0000
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin size={17} className="text-accent-400 mt-0.5 shrink-0" />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
            <Link to="/book-now" className="btn-primary text-sm mt-6 py-2.5 px-6">
              Start a Project
            </Link>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {year} Lunex Digital. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Crafted with <span className="text-primary-400">♥</span> by Lunex Digital
          </p>
        </div>
      </div>
    </footer>
  );
}
