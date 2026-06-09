/*
 * Hero.jsx — Hero Section (First Viewport)
 *
 * The very first section a visitor sees. Purpose: introduce the developer,
 * communicate value proposition, and drive the primary CTA (CV download)
 * and secondary CTA (contact).
 *
 * Where used: App.jsx — rendered as the first section after Navbar
 * Calls: Button component, useInView hook for scroll animation
 *
 * States: (stateless — no data fetching needed)
 */

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { useInView } from "../../hooks/useInView";
import Button from "../ui/Button";

const socialLinks = [
  { label: "GitHub", href: "", icon: faGithub },
  { label: "LinkedIn", href: "", icon: faLinkedinIn },
  { label: "Twitter", href: "", icon: faXTwitter },
];

export default function Hero() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <section
      id="hero"
      ref={ref}
      className="h-[calc(100vh-64px)] md:h-[calc(100vh-80px)] flex items-center"
    >
      <div className="section-container w-full">
        <div
          className={`max-w-3xl transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* === Name === */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-slate-100 leading-tight tracking-tight">
            Abdo
            <span className="block mt-2 text-slate-100">
              Full-Stack Developer
            </span>
          </h1>

          {/* === Tagline === */}
          <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed">
            I build performant, accessible, and beautiful web applications with
            modern technologies. Passionate about clean code, great UX, and
            turning complex problems into simple solutions.
          </p>

          {/* === CTA Buttons === */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={() => alert("CV download will be available here.")}
            >
              Download CV
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get In Touch
            </Button>
          </div>

          {/* === Social Links === */}
          <div className="mt-10 flex items-center gap-4">
            <span className="text-xs text-slate-500 uppercase tracking-widest">
              Find me on
            </span>
            <span className="h-px w-8 bg-slate-700" aria-hidden="true" />
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-9 w-9 rounded-lg bg-surface-alt text-slate-400 hover:bg-primary-600 hover:text-white hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                  aria-label={`Visit ${link.label}`}
                >
                  <FontAwesomeIcon icon={link.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
