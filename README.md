# BABU M — Developer Portfolio (React + Vite)

Personal developer portfolio for **BABU M** (Final-Year B.Tech IT Student · CGPA `9.35` · Full Stack Developer) built with **React 18**, **Vite**, **Framer Motion**, **react-icons**, **react-type-animation**, and **CSS Modules**.

- **Live Portfolio:** [babu9342.github.io/profile](https://babu9342.github.io/profile/)
- **GitHub:** [github.com/babu9342](https://github.com/babu9342)
- **LinkedIn:** [linkedin.com/in/babu-m-b9072b317](https://www.linkedin.com/in/babu-m-b9072b317/)
- **Email:** [babumani9342@gmail.com](mailto:babumani9342@gmail.com)

---

## Project Structure

```text
profile/
├── index.html
├── package.json
├── vite.config.js               # Configured with base: "/profile/" for GitHub Pages
├── .env.example                 # Optional Formspree endpoint config
├── public/
│   ├── favicon.svg
│   ├── og-image.png             # Open Graph preview image for LinkedIn/Twitter
│   ├── profile.jpg              # Hero circular profile photo (replace with yours)
│   ├── resume.pdf               # Resume PDF downloaded from Hero CTA
│   └── projects/
│       ├── cropcare.png
│       ├── agri-waste.png
│       ├── underground-cable-fault.png
│       ├── fixlink.png
│       ├── nexaai.png
│       └── budo.png
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── global.css           # Dark/Light theme variables, glass cards, blobs
    ├── data/                    # Edit these files to update portfolio content
    │   ├── projects.js
    │   ├── skills.js
    │   ├── education.js
    │   ├── achievements.js
    │   └── certifications.js
    └── components/
        ├── Navbar.jsx / .module.css
        ├── Hero.jsx / .module.css
        ├── About.jsx / .module.css
        ├── Skills.jsx / .module.css
        ├── Projects.jsx / .module.css
        ├── Journey.jsx / .module.css
        ├── Achievements.jsx / .module.css
        ├── Certifications.jsx / .module.css
        ├── Contact.jsx / .module.css
        ├── Footer.jsx / .module.css
        └── ScrollToTop.jsx / .module.css
```

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

---

## GitHub Pages Deployment

1. Make sure `vite.config.js` has `base: "/profile/"` (already configured).
2. Run:

```bash
npm run deploy
```

This runs `vite build` (`predeploy`) and pushes the `dist/` folder to the `gh-pages` branch via `gh-pages`. In your GitHub repository **Settings → Pages**, ensure the source branch is set to `gh-pages` (`/(root)`).

---

## Replacing Placeholder Assets & Contact Form Config

- **Profile photo:** Replace `public/profile.jpg` with your own square portrait photo.
- **Resume PDF:** Replace `public/resume.pdf` with your latest resume PDF.
- **Project screenshots:** Replace `public/projects/cropcare.png`, `agri-waste.png`, `fixlink.png`, `nexaai.png`, and `budo.png` with live screenshots or GIFs (`underground-cable-fault.png` already uses your hardware/dashboard image).
- **Social preview image:** Replace `public/og-image.png` (`1200×630`) if you want a custom LinkedIn link preview banner.
- **Contact Form (Formspree):** Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<your-form-id>`. Without it, the form validates inputs and opens the visitor's email client via `mailto:`.

---

## All GitHub Repositories (`github.com/babu9342`)

- [cropcare-app](https://github.com/babu9342/cropcare-app) ([Live](https://cropcare-app-frontend.vercel.app))
- [agriwaste-to-wealth](https://github.com/babu9342/agriwaste-to-wealth)
- [UnderGround-Cable-Fault-Prediction](https://github.com/babu9342/UnderGround-Cable-Fault-Prediction)
- [AI-Powered-Multilingual-Smart-Maintemance-and-Repair-Assistance-System](https://github.com/babu9342/AI-Powered-Multilingual-Smart-Maintemance-and-Repair-Assistance-System)
- [chatbot](https://github.com/babu9342/chatbot) ([Live](https://chatbot-babu9342.vercel.app))
- [budo](https://github.com/babu9342/budo) ([Live](https://budo-eight.vercel.app))
- [hotelcrud](https://github.com/babu9342/hotelcrud) ([Live](https://hotelcrud.vercel.app))
- [blog_website](https://github.com/babu9342/blog_website) ([Live](https://blog-website-babu9342.vercel.app))
- [HomeEase](https://github.com/babu9342/HomeEase)
- [blood-donation](https://github.com/babu9342/blood-donation)
- [PROJECT_MANAGEMENT_TOOL](https://github.com/babu9342/PROJECT_MANAGEMENT_TOOL)
- [SOCIAL_MEDIA](https://github.com/babu9342/SOCIAL_MEDIA)
- [E-COMMERCE](https://github.com/babu9342/E-COMMERCE)
- [Tournament-collector](https://github.com/babu9342/Tournament-collector)
- [Personal-finance-management-](https://github.com/babu9342/Personal-finance-management-)
- [optometry-scanner-report-for-mobile-users](https://github.com/babu9342/optometry-scanner-report-for-mobile-users)
- [healthcare-and-assistance-for-patients-with-consultance-of-medical-officers](https://github.com/babu9342/healthcare-and-assistance-for-patients-with-consultance-of-medical-officers)
- [profile](https://github.com/babu9342/profile) · [babu9342](https://github.com/babu9342/babu9342) · [COMMUNICATION_APP](https://github.com/babu9342/COMMUNICATION_APP)
