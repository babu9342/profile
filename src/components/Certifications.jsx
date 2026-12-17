import { motion } from "framer-motion";
import { FaBolt, FaHospital, FaSeedling, FaUsers } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { certifications } from "../data/certifications";
import styles from "./Certifications.module.css";

const iconMap = {
  medical: FaHospital,
  bolt: FaBolt,
  seedling: FaSeedling,
  users: FaUsers,
};

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Hackathons &amp; Certifications</span>
          <h2 className="section-title">Hackathons &amp; Participations</h2>
          <p className="section-subtitle">
            Team hackathons and rapid prototyping sprints across healthcare and sustainable tech.
          </p>
        </div>

        <div className={styles.grid}>
          {certifications.map((cert, idx) => {
            const Icon = iconMap[cert.iconKey] || FaUsers;
            return (
              <motion.article
                key={cert.id}
                className={`glass-card ${styles.card}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div className={styles.header}>
                  <span className={styles.iconBox}>
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className={styles.year}>{cert.year}</span>
                </div>

                <h3>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                <p className={styles.desc}>{cert.description}</p>

                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.certLink}
                  >
                    <span>View Certificate</span>
                    <FiExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
