import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROFILE } from "../data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !email.includes("@") || !message) {
      setFeedback({
        type: "error",
        text: "Please enter your name, a valid email address, and a message.",
      });
      return;
    }

    setFeedback({
      type: "success",
      text: `Thanks, ${name}! Your message is validated locally — connect a form service (e.g., Formspree or EmailJS) before deploying.`,
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section section-divider">
      <div className="container">
        <SectionHeader
          eyebrow="05 / Contact"
          title="Let's Connect"
          subtitle="Open to internships, full-stack & AI/ML collaborations, and software engineering opportunities."
        />

        <div className="contact-grid">
          <motion.div
            className="glass-card contact-info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <h3 style={{ margin: "0 0 0.65rem", fontFamily: "var(--font-display)", fontSize: "1.35rem" }}>
              Direct Channels
            </h3>
            <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Update the placeholder links below in <code>src/data/portfolioData.js</code>{" "}
              with your real email, LinkedIn, and GitHub URLs.
            </p>

            <div className="contact-links-list">
              <div className="contact-link-item">
                <div className="contact-link-left">
                  <Mail size={18} style={{ color: "var(--violet-bright)", flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <span className="contact-link-label">Email (Placeholder)</span>
                    <span className="contact-link-val">{PROFILE.socials.email}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-secondary"
                  style={{ padding: "0.42rem 0.78rem", fontSize: "0.8rem" }}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-left">
                  <Linkedin size={18} style={{ color: "var(--blue)", flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <span className="contact-link-label">LinkedIn (Placeholder)</span>
                    <span className="contact-link-val">{PROFILE.socials.linkedin}</span>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-left">
                  <Github size={18} style={{ color: "var(--violet-bright)", flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <span className="contact-link-label">GitHub (Placeholder)</span>
                    <span className="contact-link-val">{PROFILE.socials.github}</span>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="glass-card contact-form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h3 style={{ margin: "0 0 1.15rem", fontFamily: "var(--font-display)", fontSize: "1.35rem" }}>
              Send a Message
            </h3>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Share details about an opportunity or collaboration..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Send Message</span>
              </button>

              {feedback.text && (
                <div className={`form-feedback ${feedback.type}`} role="status" aria-live="polite">
                  {feedback.text}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
