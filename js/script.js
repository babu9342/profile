const loader = document.getElementById("loader");
const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navLinkItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const typingText = document.getElementById("typingText");
const heroParticles = document.getElementById("heroParticles");
const heroWorkbench = document.getElementById("heroWorkbench");
const backToTop = document.getElementById("backToTop");
const counters = document.querySelectorAll("[data-counter]");
const revealItems = document.querySelectorAll(".reveal");
const surfaceCards = document.querySelectorAll(".surface-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const copyButtons = document.querySelectorAll(".copy-btn");

const roles = [
  "Full Stack Developer",
  "Java Developer",
  "Aspiring Software Engineer",
  "Python Backend Developer",
];

let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = true;

function hideLoader() {
  if (!loader) return;
  loader.classList.add("hidden");
}

window.addEventListener("load", () => {
  setTimeout(hideLoader, 240);
});

setTimeout(hideLoader, 1500);

function runTyping() {
  if (!typingText) return;
  const current = roles[roleIndex];
  typingText.textContent = current.substring(0, charIndex);

  if (!isDeleting && charIndex < current.length) {
    charIndex += 1;
    setTimeout(runTyping, 75);
    return;
  }

  if (isDeleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(runTyping, 42);
    return;
  }

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(runTyping, 1600);
    return;
  }

  isDeleting = false;
  roleIndex = (roleIndex + 1) % roles.length;
  setTimeout(runTyping, 300);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setTimeout(runTyping, 1300);
}

function createHeroParticles(container, count) {
  if (!container) return;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.bottom = `${Math.random() * 45}%`;
    dot.style.animationDelay = `${Math.random() * 8}s`;
    dot.style.animationDuration = `${8 + Math.random() * 6}s`;
    container.appendChild(dot);
  }
}

createHeroParticles(heroParticles, 18);

// Workbench interactive tabs
const workbenchTabs = document.querySelectorAll(".workbench-tab");
const workbenchPanels = document.querySelectorAll(".workbench-panel");

workbenchTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    workbenchTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    workbenchPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === target);
    });
  });
});

// Subtle workbench pointer tilt on desktop
heroWorkbench?.addEventListener("mousemove", (event) => {
  if (window.innerWidth < 1024) return;
  const rect = heroWorkbench.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  heroWorkbench.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
});

heroWorkbench?.addEventListener("mouseleave", () => {
  heroWorkbench.style.transform = "";
});

// Card cursor spotlight
surfaceCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
});

// Mobile navigation
function setMenuOpen(open) {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.contains("open");
  setMenuOpen(!isOpen);
});

navLinkItems.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (!navLinks?.classList.contains("open")) return;
  const target = event.target;
  if (target instanceof Node && !navLinks.contains(target) && !menuToggle?.contains(target)) {
    setMenuOpen(false);
  }
});

// Scroll state: active nav, header state, scroll progress, back-to-top
function updateOnScroll() {
  const scrollY = window.scrollY;
  header?.classList.toggle("scrolled", scrollY > 24);
  backToTop?.classList.toggle("show", scrollY > 450);

  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = pageHeight > 0 ? (scrollY / pageHeight) * 100 : 0;
  document.documentElement.style.setProperty("--scroll-progress", `${progress}%`);

  let currentId = "home";
  sections.forEach((section) => {
    const top = section.offsetTop - 150;
    if (scrollY >= top) {
      currentId = section.getAttribute("id") || currentId;
    }
  });

  navLinkItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", updateOnScroll, { passive: true });
updateOnScroll();

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animated counters (supports integers and decimals)
function animateCounter(el) {
  if (el.dataset.counted === "1") return;
  el.dataset.counted = "1";

  const target = Number(el.dataset.counter || "0");
  const decimals = Number(el.dataset.decimals || "0");
  const suffix = el.dataset.suffix || "";
  const duration = 900;
  const start = performance.now();

  function step(now) {
    const elapsed = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - elapsed, 3);
    const current = target * eased;
    el.textContent = `${current.toFixed(decimals)}${suffix}`;

    if (elapsed < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
    }
  }

  requestAnimationFrame(step);
}

// Staggered reveal per grid row
document
  .querySelectorAll(".skills-dashboard, .projects-grid, .achievement-grid, .cert-grid, .stats-grid, .timeline")
  .forEach((grid) => {
    grid.querySelectorAll(".reveal").forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
    });
  });

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      entry.target.querySelectorAll("[data-counter]").forEach(animateCounter);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.08 }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Ensure fast jumps via navbar links or End key also reveal skipped elements above the viewport
function revealAboveViewport() {
  const triggerBottom = window.innerHeight * 0.95;
  revealItems.forEach((item) => {
    if (item.classList.contains("in-view")) return;
    if (item.getBoundingClientRect().top <= triggerBottom) {
      item.classList.add("in-view");
      item.querySelectorAll("[data-counter]").forEach(animateCounter);
      revealObserver.unobserve(item);
    }
  });
}

window.addEventListener("scroll", revealAboveViewport, { passive: true });
revealAboveViewport();

// Project filtering
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter || "all";

    filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      const matches = filter === "all" || categories.includes(filter);
      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        card.classList.add("in-view");
      }
    });
  });
});

// Copy-to-clipboard buttons
copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      const original = button.textContent;
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = original;
      }, 1600);
    } catch {
      button.textContent = "Copy failed";
    }
  });
});

// Contact form validation & mailto handoff (no fake server submit)
const fields = {
  name: {
    input: document.getElementById("contactName"),
    error: document.getElementById("nameError"),
    validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."),
  },
  email: {
    input: document.getElementById("contactEmail"),
    error: document.getElementById("emailError"),
    validate: (val) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? "" : "Please enter a valid email address."),
  },
  subject: {
    input: document.getElementById("contactSubject"),
    error: document.getElementById("subjectError"),
    validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters)."),
  },
  message: {
    input: document.getElementById("contactMessage"),
    error: document.getElementById("messageError"),
    validate: (val) => (val.trim().length >= 10 ? "" : "Please enter a message (at least 10 characters)."),
  },
};

Object.values(fields).forEach(({ input, error, validate }) => {
  input?.addEventListener("input", () => {
    if (!input.classList.contains("is-invalid")) return;
    const msg = validate(input.value);
    input.classList.toggle("is-invalid", Boolean(msg));
    if (error) error.textContent = msg;
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  let hasError = false;
  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input) return;
    const msg = validate(input.value);
    input.classList.toggle("is-invalid", Boolean(msg));
    if (error) error.textContent = msg;
    if (msg) hasError = true;
  });

  if (hasError) {
    if (formStatus) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please correct the highlighted fields before continuing.";
    }
    return;
  }

  const name = fields.name.input.value.trim();
  const email = fields.email.input.value.trim();
  const subject = fields.subject.input.value.trim();
  const message = fields.message.input.value.trim();

  const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoUrl = `mailto:babumani9342@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

  if (formStatus) {
    formStatus.className = "form-status success";
    formStatus.textContent = "Opening your email client to send this message to babumani9342@gmail.com...";
  }

  window.location.href = mailtoUrl;
});
