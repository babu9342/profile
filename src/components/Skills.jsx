import { motion } from "framer-motion";
import {
  FaBootstrap,
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiExpress,
  SiFastapi,
  SiFlask,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiSpringboot,
  SiSqlite,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FiCode, FiDatabase, FiLayers, FiServer, FiTool } from "react-icons/fi";
import { skillGroups } from "../data/skills";
import styles from "./Skills.module.css";

const groupIcons = {
  frontend: FiLayers,
  backend: FiServer,
  database: FiDatabase,
  tools: FiTool,
};

const skillIcons = {
  html5: FaHtml5,
  css3: FaCss3Alt,
  javascript: FaJs,
  react: FaReact,
  typescript: SiTypescript,
  bootstrap: FaBootstrap,
  java: FaJava,
  springboot: SiSpringboot,
  nodejs: FaNodeJs,
  express: SiExpress,
  python: FaPython,
  fastapi: SiFastapi,
  flask: SiFlask,
  rest: FiCode,
  mysql: SiMysql,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  sqlite: SiSqlite,
  git: FaGitAlt,
  github: FaGithub,
  vscode: VscVscode,
  postman: SiPostman,
  docker: FaDocker,
  vercel: SiVercel,
};

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-subtitle">
            Technologies across frontend, backend, databases, and developer tooling.
          </p>
        </div>

        <div className={styles.legend} aria-label="Skill familiarity legend">
          <span><i className={`${styles.dot} ${styles.strong}`} /> Strong</span>
          <span><i className={`${styles.dot} ${styles.comfortable}`} /> Comfortable</span>
          <span><i className={`${styles.dot} ${styles.learning}`} /> Learning</span>
        </div>

        <div className={styles.grid}>
          {skillGroups.map((group, idx) => {
            const GroupIcon = groupIcons[group.iconKey] || FiCode;
            return (
              <motion.article
                key={group.id}
                className={`glass-card ${styles.card}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.groupIcon}>
                    <GroupIcon size={18} aria-hidden="true" />
                  </span>
                  <h3>{group.title}</h3>
                </div>

                <div className={styles.chips}>
                  {group.skills.map((skill) => {
                    const Icon = skillIcons[skill.iconKey] || FiCode;
                    const levelClass = styles[skill.level.toLowerCase()] || styles.strong;
                    return (
                      <span
                        key={skill.name}
                        className={styles.chip}
                        title={`${skill.name} — ${skill.level}`}
                      >
                        <Icon size={16} className={styles.techIcon} aria-hidden="true" />
                        <span>{skill.name}</span>
                        <span className={`${styles.dot} ${levelClass}`} aria-label={skill.level} />
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
