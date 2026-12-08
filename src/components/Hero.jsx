import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>
                {PROFILE.degree} · {PROFILE.college}
              </span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
            </h1>

            <div className="role-rotator" aria-live="polite">
              <span>Crafting as</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  className="role-pill"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32 }}
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="hero-desc">{PROFILE.tagline}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-socials" aria-label="Social links">
              <a
                href={`mailto:${PROFILE.socials.email}`}
                className="social-chip"
                title="Replace with your email in src/data/portfolioData.js"
              >
                <Mail size={15} />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-chip"
                title="Replace with your LinkedIn URL in src/data/portfolioData.js"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="social-chip"
                title="Replace with your GitHub URL in src/data/portfolioData.js"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="hero-visual-card"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Developer profile card"
          >
            <div className="code-window-bar">
              <div className="window-dots" aria-hidden="true">
                <span style={{ background: "#ef4444" }} />
                <span style={{ background: "#f59e0b" }} />
                <span style={{ background: "#10b981" }} />
              </div>
              <span>profile.config.js</span>
            </div>

            <pre className="profile-code">
              <code>
                <span className="code-key">const</span> engineer = {"{\n"}
                {"  "}
                <span className="code-key">name</span>:{" "}
                <span className="code-str">&quot;{PROFILE.name}&quot;</span>,{"\n"}
                {"  "}
                <span className="code-key">program</span>:{" "}
                <span className="code-str">&quot;{PROFILE.degree}&quot;</span>,{"\n"}
                {"  "}
                <span className="code-key">campus</span>:{" "}
                <span className="code-str">&quot;{PROFILE.college}&quot;</span>,{"\n"}
                {"  "}
                <span className="code-key">focus</span>: [{"\n"}
                {"    "}
                <span className="code-str">&quot;AI &amp; Machine Learning&quot;</span>,{"\n"}
                {"    "}
                <span className="code-str">&quot;MERN &amp; Spring Boot&quot;</span>,{"\n"}
                {"    "}
                <span className="code-str">&quot;Algorithmic Problem Solving&quot;</span>
                {"\n"}
                {"  "}],{"\n"}
                {"};"}
              </code>
            </pre>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
