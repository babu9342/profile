import { motion } from "framer-motion";
import { FaAward, FaCode, FaRobot, FaSeedling } from "react-icons/fa";
import { achievements } from "../data/achievements";
import styles from "./Achievements.module.css";

const iconMap = {
  award: FaAward,
  code: FaCode,
  robot: FaRobot,
  seedling: FaSeedling,
};

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Achievements</span>
          <h2 className="section-title">Awards &amp; Engineering Highlights</h2>
          <p className="section-subtitle">
            Recognition and technical milestones across cybersecurity, full-stack systems, and AI/IoT.
          </p>
        </div>

        <div className={styles.grid}>
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.iconKey] || FaAward;
            return (
              <motion.article
                key={item.id}
                className={`glass-card ${styles.card}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.iconBox}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className={styles.metric}>{item.metric}</span>
                </div>
                <h3>{item.title}</h3>
                <p className={styles.subtitle}>{item.subtitle}</p>
                <p className={styles.desc}>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
