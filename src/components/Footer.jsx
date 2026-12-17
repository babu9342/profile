import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>© 2026 Babu M. All rights reserved.</p>

        <div className={styles.socials}>
          <a
            href="https://github.com/babu9342"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={17} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/babu-m-b9072b317/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={17} aria-hidden="true" />
          </a>
          <a href="mailto:babumani9342@gmail.com" aria-label="Email">
            <FiMail size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
