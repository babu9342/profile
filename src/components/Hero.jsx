import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaJava, FaLinkedinIn, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import styles from "./Hero.module.css";

const techChips = [
  { label: "Java & Spring Boot", icon: FaJava, delay: 0 },
  { label: "Node.js", icon: FaNodeJs, delay: 0.4 },
  { label: "React", icon: FaReact, delay: 0.8 },
  { label: "Python", icon: FaPython, delay: 1.2 },
];

export default function Hero() {
  const resumeHref = `${import.meta.env.BASE_URL}resume.pdf`;
  const profileSrc = `${import.meta.env.BASE_URL}profile.jpg`;

  return (
    <section className={styles.hero} id="home">
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <span className={styles.welcome}>Welcome to my portfolio</span>

          <h1 className={styles.name}>Babu M</h1>

          <div className={styles.typingRow}>
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                1800,
                "Spring Boot Developer",
                1800,
                "AI Project Builder",
                1800,
              ]}
              wrapper="span"
              speed={52}
              deletionSpeed={65}
              repeat={Infinity}
              className={styles.typingText}
            />
          </div>

          <p className={styles.impactLine}>
            I build real-world apps with Java, Spring Boot, React and AI.
          </p>
          <p className={styles.metaLine}>
            Final-year B.Tech IT · CGPA 9.35 · Ex-Yardstick Digital Solutions Intern
          </p>

          <div className={styles.ctaRow}>
            <a href={resumeHref} download className="btn btn-primary">
              <FiDownload size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a href="#projects" className="btn btn-secondary">
              <span>View Projects</span>
              <FiArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.socials}>
            <a
              href="https://github.com/babu9342"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="GitHub profile"
            >
              <FaGithub size={18} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/babu-m-b9072b317/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="LinkedIn profile"
            >
              <FaLinkedinIn size={18} aria-hidden="true" />
            </a>
            <a
              href="mailto:babumani9342@gmail.com"
              className={styles.socialBtn}
              aria-label="Send email to Babu M"
            >
              <FiMail size={18} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.chips}>
            {techChips.map(({ label, icon: Icon, delay }) => (
              <motion.span
                key={label}
                className={styles.chip}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay,
                }}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={styles.visualCol}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        >
          <div className={styles.avatarRingWrap}>
            <div className={styles.avatarRing} aria-hidden="true" />
            <img
              src={profileSrc}
              alt="Babu M — Full Stack Developer"
              className={styles.avatarImg}
              width="210"
              height="210"
            />
          </div>

          <aside className={`glass-card ${styles.codeCard}`} aria-label="Developer profile card">
            <div className={styles.codeHeader}>
              <div className={styles.dots} aria-hidden="true">
                <span className={styles.dotRed} />
                <span className={styles.dotYellow} />
                <span className={styles.dotGreen} />
              </div>
              <span className={styles.fileName}>babu.js</span>
            </div>
            <pre className={styles.codeBody}>
              <code>
                <span className={styles.key}>const</span>{" "}
                <span className={styles.var}>developer</span> = {"{\n"}
                {"  "}<span className={styles.prop}>name</span>:{" "}
                <span className={styles.str}>&quot;Babu M&quot;</span>,{"\n"}
                {"  "}<span className={styles.prop}>role</span>:{" "}
                <span className={styles.str}>&quot;Full Stack Developer&quot;</span>,{"\n"}
                {"  "}<span className={styles.prop}>stack</span>: [
                <span className={styles.str}>&quot;Java&quot;</span>,{" "}
                <span className={styles.str}>&quot;Spring Boot&quot;</span>,{" "}
                <span className={styles.str}>&quot;React&quot;</span>],{"\n"}
                {"  "}<span className={styles.prop}>cgpa</span>:{" "}
                <span className={styles.num}>9.35</span>,{"\n"}
                {"  "}<span className={styles.prop}>available</span>:{" "}
                <span className={styles.bool}>true</span>
                {"\n};"}
              </code>
            </pre>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
