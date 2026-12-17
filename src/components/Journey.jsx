import { motion } from "framer-motion";
import { journeyTimeline } from "../data/education";
import styles from "./Journey.module.css";

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Journey</span>
          <h2 className="section-title">Education &amp; Experience Timeline</h2>
          <p className="section-subtitle">
            Academic progression, industry internship, and key engineering milestones.
          </p>
        </div>

        <div className={styles.timeline}>
          {journeyTimeline.map((item, idx) => (
            <motion.article
              key={item.id}
              className={`glass-card ${styles.item}`}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.42, delay: idx * 0.08 }}
            >
              <motion.span
                className={styles.dot}
                initial={{ scale: 0.5, opacity: 0.4 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                aria-hidden="true"
              />

              <div className={styles.topRow}>
                <span className={styles.badge}>{item.type}</span>
                <span className={styles.period}>{item.period}</span>
              </div>

              <h3>{item.title}</h3>
              <p className={styles.org}>
                {item.organization} · <span>{item.metric}</span>
              </p>
              <p className={styles.desc}>{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
