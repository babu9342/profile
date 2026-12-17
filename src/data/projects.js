export const projectFilters = ["All", "Full Stack", "AI", "IoT", "Games"];

export const projects = [
  {
    id: "cropcare",
    title: "CropCare",
    subtitle: "Crop Disease Reporting Platform",
    categories: ["Full Stack"],
    image: `${import.meta.env.BASE_URL}projects/cropcare.png`,
    gradient: "linear-gradient(135deg, #064e3b 0%, #3b82f6 100%)",
    shortDescription:
      "Full-stack Spring Boot and MySQL platform for reporting crop diseases and remedies with district-wise alerts.",
    impact: "Role-based access for Farmer & Admin workflows with Nominatim geolocation",
    fullDescription:
      "Built a full-stack web application using Java 21, Spring Boot, and MySQL for farmers to report crop diseases and receive verified solutions. Secured with Spring Security role-based authentication, an admin verification workflow, district-wise outbreak alerts, and automatic location detection using Nominatim.",
    features: [
      "Farmer and Admin role-based access control via Spring Security",
      "Report submission and admin verification workflow",
      "District-wise outbreak alerts and automatic location detection with Nominatim",
      "Deployed frontend on Vercel with containerized Spring Boot backend",
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "MySQL", "Nominatim"],
    githubUrl: "https://github.com/babu9342/cropcare-app",
    liveUrl: "https://cropcare-app-frontend.vercel.app",
  },
  {
    id: "agri-waste",
    title: "Agri Waste to Wealth",
    subtitle: "Sustainable Agritech Marketplace",
    categories: ["Full Stack"],
    image: `${import.meta.env.BASE_URL}projects/agri-waste.png`,
    gradient: "linear-gradient(135deg, #14532d 0%, #8b5cf6 100%)",
    shortDescription:
      "Node.js web application connecting farmers and companies to convert agricultural waste into organic products.",
    impact: "Role-based portals for Farmers, Companies, and Admins with session auth",
    fullDescription:
      "Built a Node.js and Express.js web application that bridges farmers and companies by facilitating agricultural waste collection and conversion into usable organic products. Features separate portals for farmers, companies, and administrators with MySQL persistence and bcryptjs authentication.",
    features: [
      "Farmer portal to submit and track agricultural waste listings",
      "Company portal to request available waste materials",
      "Admin dashboard to approve and manage submissions",
      "Password hashing with bcryptjs and session management via express-session",
    ],
    tech: ["Node.js", "Express.js", "Handlebars", "MySQL", "JavaScript"],
    githubUrl: "https://github.com/babu9342/agriwaste-to-wealth",
    liveUrl: "",
  },
  {
    id: "cable-fault",
    title: "Underground Cable Fault Prediction",
    subtitle: "IoT & ML Anomaly Detection",
    categories: ["IoT", "AI"],
    image: `${import.meta.env.BASE_URL}projects/underground-cable-fault.png`,
    gradient: "linear-gradient(135deg, #0f172a 0%, #06b6d4 100%)",
    shortDescription:
      "ESP32 IoT sensor system and Flask dashboard using Isolation Forest AI to detect underground cable faults live.",
    impact: "Real-time 4-sensor fault classification & Murray Loop distance estimation",
    fullDescription:
      "Built an ESP32-based IoT monitoring system with current, temperature, vibration, and voltage sensors to monitor underground cable health in real time. Applies the Murray Loop formula to calculate fault distance, streams telemetry to a Python Flask backend classified by Isolation Forest (scikit-learn), and visualizes live severity on a Chart.js dashboard.",
    features: [
      "ESP32 telemetry from current, temperature, vibration, and voltage sensors",
      "Murray Loop formula calculation for fault distance estimation",
      "Isolation Forest ML classification in Python Flask backend",
      "Live Chart.js web dashboard and hardware alert mechanism",
    ],
    tech: ["ESP32", "IoT", "Python", "Flask", "Isolation Forest", "Chart.js"],
    githubUrl: "https://github.com/babu9342/UnderGround-Cable-Fault-Prediction",
    liveUrl: "",
  },
  {
    id: "fixlink",
    title: "FixLink AI",
    subtitle: "Multilingual Smart Maintenance",
    categories: ["AI", "Full Stack"],
    image: `${import.meta.env.BASE_URL}projects/fixlink.png`,
    gradient: "linear-gradient(135deg, #312e81 0%, #06b6d4 100%)",
    shortDescription:
      "Multilingual AI maintenance platform connecting residents with repair professionals across 4 languages.",
    impact: "Supports English, Tamil, Tanglish & Hindi with safety-first fault escalation",
    fullDescription:
      "FixLink is a full-stack maintenance and repair assistance platform built with FastAPI, React, and MongoDB. Residents describe issues in English, Tamil, Tanglish, or Hindi; the AI confirms intent and either provides safe step-by-step self-repair guidance or routes hazardous faults directly to registered repair professionals.",
    features: [
      "Multilingual issue understanding across English, Tamil, Tanglish, and Hindi",
      "Safety guardrails preventing DIY steps for high-risk electrical/gas faults",
      "Resident and registered technician dashboards with complaint routing",
      "FastAPI backend with MongoDB and 43 passing automated tests",
    ],
    tech: ["Python", "FastAPI", "React", "MongoDB"],
    githubUrl:
      "https://github.com/babu9342/AI-Powered-Multilingual-Smart-Maintemance-and-Repair-Assistance-System",
    liveUrl: "",
  },
  {
    id: "nexaai",
    title: "NexaAI Multi-Model Chatbot",
    subtitle: "Unified MERN AI Workspace",
    categories: ["AI", "Full Stack"],
    image: `${import.meta.env.BASE_URL}projects/nexaai.png`,
    gradient: "linear-gradient(135deg, #1e1b4b 0%, #ec4899 100%)",
    shortDescription:
      "MERN AI workspace unifying OpenAI, Gemini, and DeepSeek with SSE streaming and automatic failover.",
    impact: "Zero client-exposed secrets with automatic 3-provider failover chain",
    fullDescription:
      "NexaAI is a production-style multi-model AI assistant built with MongoDB, Express.js, React + Vite, and Node.js. It unifies OpenAI, Google Gemini, and DeepSeek behind real-time Server-Sent Events (SSE) streaming, automatic provider fallback, document and image analysis, voice interaction, and live web search citations.",
    features: [
      "Unified OpenAI, Google Gemini, and DeepSeek provider integration",
      "Automatic failover chain with visible fallback status banner",
      "Real-time SSE streaming with Stop and Continue Generating controls",
      "Document/image analysis, voice interaction, and custom personas",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "SSE"],
    githubUrl: "https://github.com/babu9342/chatbot",
    liveUrl: "https://chatbot-babu9342.vercel.app",
  },
  {
    id: "budo",
    title: "BUDO Ludo PWA",
    subtitle: "Real-Time Multiplayer Game",
    categories: ["Games", "Full Stack"],
    image: `${import.meta.env.BASE_URL}projects/budo.png`,
    gradient: "linear-gradient(135deg, #4c1d95 0%, #06b6d4 100%)",
    shortDescription:
      "Mobile-first multiplayer Ludo PWA supporting 2–8 players with server-authoritative turns via Socket.IO.",
    impact: "Supports 2–8 players in real time with tamper-proof server dice & PostgreSQL",
    fullDescription:
      "BUDO is a mobile-first real-time multiplayer Ludo web application and Progressive Web App built with React 18, Vite, Redux Toolkit, Node.js, Socket.IO, and PostgreSQL. Features dynamic 2, 4, 6, and 8-player board layouts, cryptographically fair server-side dice rolls, strict move validation, and private match rooms.",
    features: [
      "Dynamic 2, 4, 6, and 8-player board layouts",
      "Server-authoritative dice generation and move validation",
      "Private match rooms with direct invite sharing",
      "Installable PWA with Web App Manifest and Service Worker",
    ],
    tech: ["React", "Redux Toolkit", "Node.js", "Socket.IO", "PostgreSQL"],
    githubUrl: "https://github.com/babu9342/budo",
    liveUrl: "https://budo-eight.vercel.app",
  },
];
