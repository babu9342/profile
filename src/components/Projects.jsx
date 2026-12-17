import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiCheckCircle, FiLayers, FiX } from "react-icons/fi";
import { projectFilters, projects } from "../data/projects";
import styles from "./Projects.module.css";

function ProjectThumbnail({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={styles.thumbWrap} style={{ background: project.gradient }}>
      {!imgFailed ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className={styles.thumbImg}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className={styles.fallbackThumb}>
          <span>{project.title}</span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter));

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Six flagship projects across full-stack web, AI assistants, IoT telemetry, and real-time gaming. Click any card for full details.
          </p>
        </div>

        <div className={styles.filters} role="tablist" aria-label="Filter projects by category">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`${styles.filterBtn} ${activeFilter === filter ? styles.filterActive : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28 }}
                className={`glass-card ${styles.card}`}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                aria-label={`View details for ${project.title}`}
              >
                <ProjectThumbnail project={project} />

                <div className={styles.body}>
                  <div className={styles.titleRow}>
                    <h3>{project.title}</h3>
                    <span className={styles.subtitle}>{project.subtitle}</span>
                  </div>

                  <p className={styles.desc}>{project.shortDescription}</p>

                  <p className={styles.impact}>
                    <FiLayers size={14} aria-hidden="true" />
                    <span>{project.impact}</span>
                  </p>

                  <div className={styles.tags}>
                    {project.tech.map((t) => (
                      <span key={t} className={styles.tag}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionBtn}
                    >
                      <FaGithub size={15} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.actionBtn} ${styles.liveBtn}`}
                      >
                        <span>Live Demo</span>
                        <FiArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className={styles.footerCta}>
          <a
            href="https://github.com/babu9342?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <FaGithub size={17} aria-hidden="true" />
            <span>View all on GitHub</span>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              className={`glass-card ${styles.modal}`}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <FiX size={20} />
              </button>

              <div className={styles.modalMedia}>
                <ProjectThumbnail project={selectedProject} />
              </div>

              <div className={styles.modalContent}>
                <span className={styles.modalCategory}>
                  {selectedProject.categories.join(" · ")}
                </span>
                <h3 id="project-modal-title">{selectedProject.title}</h3>
                <p className={styles.modalDesc}>{selectedProject.fullDescription}</p>

                <div className={styles.modalSection}>
                  <h4>Key Features</h4>
                  <ul className={styles.featureList}>
                    {selectedProject.features.map((feat) => (
                      <li key={feat}>
                        <FiCheckCircle size={15} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.modalSection}>
                  <h4>Tech Stack</h4>
                  <div className={styles.tags}>
                    {selectedProject.tech.map((t) => (
                      <span key={t} className={styles.tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.modalLinks}>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <FaGithub size={16} aria-hidden="true" />
                    <span>View Source on GitHub</span>
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <span>Open Live Demo</span>
                      <FiArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
