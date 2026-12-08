import { motion } from "framer-motion";
import { Brain, Database, Layers, Terminal } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { SKILL_GROUPS } from "../data/portfolioData";

const GROUP_ICONS = [Terminal, Layers, Database, Brain];

export default function Skills() {
  return (
    <section id="skills" className="section section-divider">
      <div className="container">
        <SectionHeader
          eyebrow="02 / Technical Skills"
          title="Languages, Frameworks & Stack"
          subtitle="Core technologies I use across full-stack engineering, database systems, and machine learning projects."
        />

        <div className="skills-groups">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[index % GROUP_ICONS.length];
            return (
              <motion.div
                key={group.title}
                className="glass-card skill-group-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-group-head">
                  <div className="focus-icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <h3>{group.title}</h3>
                </div>

                <div className="skill-pills">
                  {group.items.map((skill) => (
                    <span key={skill} className="skill-pill">
                      <span className="skill-dot" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
