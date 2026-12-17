import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiCheck, FiCopy, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import styles from "./Contact.module.css";

const initialValues = { name: "", email: "", subject: "", message: "" };

function validateField(name, value) {
  const v = value.trim();
  if (name === "name" && v.length < 2) return "Please enter your name (at least 2 characters).";
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
    return "Please enter a valid email address.";
  }
  if (name === "subject" && v.length < 3) return "Please enter a subject (at least 3 characters).";
  if (name === "message" && v.length < 10) return "Please enter a message (at least 10 characters).";
  return "";
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [copied, setCopied] = useState("");

  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    Object.entries(values).forEach(([key, val]) => {
      const err = validateField(key, val);
      if (err) nextErrors[key] = err;
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      showToast("error", "Please fix the highlighted fields before sending.");
      return;
    }

    if (formspreeEndpoint) {
      try {
        setSubmitting(true);
        const res = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("Submission failed");
        setValues(initialValues);
        showToast("success", "Message sent! I will get back to you soon.");
      } catch {
        showToast("error", "Could not send via Formspree. Please email babumani9342@gmail.com directly.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const mailtoBody = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
    const mailtoUrl = `mailto:babumani9342@gmail.com?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(mailtoBody)}`;
    showToast("success", "Opening your email client addressed to babumani9342@gmail.com.");
    window.location.href = mailtoUrl;
  };

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      showToast("error", "Unable to copy to clipboard.");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s build something together</h2>
          <p className="section-subtitle">
            Open to full-time roles, 2027 · Software engineering internships &amp; full-stack collaborations.
          </p>
        </div>

        <div className={styles.grid}>
          <motion.form
            className={`glass-card ${styles.form}`}
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4 }}
          >
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={errors.name ? styles.invalid : ""}
                />
                {errors.name && <span className={styles.error}>{errors.name}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={errors.email ? styles.invalid : ""}
                />
                {errors.email && <span className={styles.error}>{errors.email}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                placeholder="Full Stack Role / Collaboration"
                className={errors.subject ? styles.invalid : ""}
              />
              {errors.subject && <span className={styles.error}>{errors.subject}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className={errors.message ? styles.invalid : ""}
              />
              {errors.message && <span className={styles.error}>{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <FiSend size={16} aria-hidden="true" />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </motion.form>

          <motion.aside
            className={`glass-card ${styles.info}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <div className={styles.availabilityPill}>
              <span className={styles.dot} aria-hidden="true" />
              <span>Open to full-time roles, 2027</span>
            </div>

            <h3>Connect Directly</h3>
            <p className={styles.lead}>
              Reach out via email, phone, LinkedIn, or GitHub anytime.
            </p>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.infoMain}>
                  <FiMail size={16} aria-hidden="true" />
                  <a href="mailto:babumani9342@gmail.com">babumani9342@gmail.com</a>
                </div>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() => handleCopy("babumani9342@gmail.com")}
                  aria-label="Copy email address"
                >
                  {copied === "babumani9342@gmail.com" ? <FiCheck size={14} /> : <FiCopy size={14} />}
                </button>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoMain}>
                  <FiPhone size={16} aria-hidden="true" />
                  <a href="tel:+919342788299">+91 9342788299</a>
                </div>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() => handleCopy("+91 9342788299")}
                  aria-label="Copy phone number"
                >
                  {copied === "+91 9342788299" ? <FiCheck size={14} /> : <FiCopy size={14} />}
                </button>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoMain}>
                  <FiMapPin size={16} aria-hidden="true" />
                  <span>Erode, Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <div className={styles.actionLinks}>
              <a href="mailto:babumani9342@gmail.com" className="btn btn-secondary">
                <FiMail size={16} aria-hidden="true" />
                <span>Email</span>
              </a>
              <a
                href="https://www.linkedin.com/in/babu-m-b9072b317/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaLinkedinIn size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/babu9342"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaGithub size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.aside>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            className={`${styles.toast} ${toast.type === "error" ? styles.toastError : styles.toastSuccess}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
