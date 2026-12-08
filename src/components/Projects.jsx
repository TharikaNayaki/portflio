import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Car, FolderGit2, Sparkles, TrendingUp } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROJECTS } from "../data/portfolioData";

const PROJECT_ICONS = {
  carbnb: Car,
  bookmyroom: Building2,
  "amazon-popularity": TrendingUp,
  "pulseworks-ai": Sparkles,
};

const CATEGORIES = ["All", "Full-Stack", "Backend / Full-Stack", "AI & ML"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section section-divider">
      <div className="container">
        <SectionHeader
          eyebrow="03 / Featured Projects"
          title="Selected Engineering & ML Work"
          subtitle="Full-stack web platforms and machine learning applications built across React, Node.js, Spring Boot, and Python."
        />

        <div className="project-filters" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-tab ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const Icon = PROJECT_ICONS[project.id] || FolderGit2;
            return (
              <motion.article
                key={project.id}
                layout
                className="glass-card project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <div className="project-top">
                  <div className="project-icon-box" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="project-badge">{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p style={{ color: "var(--violet-bright)", fontSize: "0.88rem", marginBottom: "0.65rem" }}>
                  {project.subtitle}
                </p>
                <p>{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="project-stack">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <span className="project-link-placeholder">
                    <FolderGit2 size={14} />
                    <span>{project.repoPlaceholder}</span>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
