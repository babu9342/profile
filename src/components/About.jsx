import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiBriefcase, FiCode, FiTarget, FiUser } from "react-icons/fi";
import styles from "./About.module.css";

const blocks = [
  {
    icon: FiUser,
    title: "Who I am",
    text: "Final-year B.Tech Information Technology student at Shree Venkateshwara Hi-Tech Engineering College (2023–2027) with a 9.35 CGPA and a 1-month industry internship at Yardstick Digital Solutions, Coimbatore.",
  },
  {
    icon: FiCode,
    title: "What I build",
    text: "Full-stack web applications, REST APIs, and AI/IoT systems using Java, Spring Boot, Node.js, React, FastAPI, Flask, MySQL, MongoDB, and PostgreSQL.",
  },
  {
    icon: FiTarget,
    title: "What I'm looking for",
    text: "Full Stack Developer and Software Development Engineer (SDE) roles for the 2027 graduating batch where I can build reliable, user-focused products.",
  },
];

const stats = [
  { value: 9.35, decimals: 2, suffix: "", label: "CGPA", note: "B.Tech IT (IV Year)" },
  { value: 17, decimals: 0, suffix: "+", label: "Projects Built", note: "Public GitHub repos" },
  { value: 1, decimals: 0, suffix: "", label: "Internship", note: "Yardstick Digital Solutions" },
  { value: 5, decimals: 0, suffix: "", label: "Hackathons & Seminars", note: "Competitions & awards" },
];

function AnimatedStat({ value, decimals, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value.toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value.toFixed(decimals));
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((value * eased).toFixed(decimals));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value.toFixed(decimals));
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">About</span>
          <h2 className="section-title">Developer Snapshot</h2>
          <p className="section-subtitle">
            Concise overview of my background, engineering focus, and career goals.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.blocks}>
            {blocks.map(({ icon: Icon, title, text }, idx) => (
              <motion.article
                key={title}
                className={`glass-card ${styles.blockCard}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div className={styles.blockHeader}>
                  <span className={styles.iconBox}>
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
              </motion.article>
            ))}

            <div className={`glass-card ${styles.miniFlow}`}>
              <FiBriefcase size={16} aria-hidden="true" />
              <span>B.Tech IT (2023–2027) → Yardstick Internship → 17+ Full-Stack &amp; AI Projects</span>
            </div>
          </div>

          <div className={styles.statsGrid}>
            {stats.map((stat, idx) => (
              <motion.article
                key={stat.label}
                className={`glass-card ${styles.statCard}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <p className={styles.statValue}>
                  <AnimatedStat
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </p>
                <p className={styles.statLabel}>{stat.label}</p>
                <p className={styles.statNote}>{stat.note}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
