import { motion } from "framer-motion";
import { BrainCircuit, Code2, Cpu } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROFILE } from "../data/portfolioData";

const FOCUS_ICONS = [BrainCircuit, Code2, Cpu];

export default function About() {
  return (
    <section id="about" className="section section-divider">
      <div className="container">
        <SectionHeader
          eyebrow="01 / About Me"
          title="Curious Mind, Engineering Rigor"
          subtitle="Combining foundational computer science with practical AI/ML and full-stack software development."
        />

        <div className="about-grid">
          <motion.div
            className="glass-card about-panel"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="focus-list">
            {PROFILE.interests.map((item, idx) => {
              const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  className="glass-card focus-item"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="focus-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
