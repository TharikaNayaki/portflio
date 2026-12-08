import { motion } from "framer-motion";
import { Award, FileText, Info, Presentation, Trophy } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { ACHIEVEMENTS_PLACEHOLDERS } from "../data/portfolioData";

const ACHIEVEMENT_ICONS = [Award, Trophy, Presentation, FileText];

export default function Achievements() {
  return (
    <section id="achievements" className="section section-divider">
      <div className="container">
        <SectionHeader
          eyebrow="04 / Achievements"
          title="Certifications, Hackathons & Events"
          subtitle="Structured placeholder cards ready for your verified credentials, symposium recognitions, and paper presentations."
        />

        <div className="placeholder-notice">
          <Info size={16} />
          <span>
            Editable placeholders: update <code>ACHIEVEMENTS_PLACEHOLDERS</code> in{" "}
            <code>src/data/portfolioData.js</code> with your real entries.
          </span>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS_PLACEHOLDERS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[idx % ACHIEVEMENT_ICONS.length];
            return (
              <motion.article
                key={item.type}
                className="glass-card achievement-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
              >
                <div className="achievement-icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <div>
                  <span className="achievement-tag">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.84rem", marginBottom: "0.45rem" }}>
                    {item.organization}
                  </p>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
