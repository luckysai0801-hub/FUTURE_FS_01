# FUTURE_FS_01 — Sunkari Sai Likhit Portfolio Website

> **Future Interns | Full Stack Web Development Internship — Task 1**
> A modern, responsive personal portfolio built with pure HTML5, CSS3 and Vanilla JavaScript.

---

## 📋 Project Overview

This is a professional portfolio website for **Sunkari Sai Likhit**, a B.Tech Data Science student and aspiring Full Stack Web Developer. It showcases skills, projects, and provides an integrated contact form using EmailJS — all without a backend or framework.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌗 **Dark / Light Mode** | Toggle with one click; preference stored in `localStorage` |
| 📱 **Fully Responsive** | Desktop → Laptop → Tablet → Mobile, no horizontal scroll |
| 📬 **Working Contact Form** | EmailJS integration, real-time validation, success/error states |
| 🎞️ **Smooth Animations** | Fade-up / fade-left / fade-right via `IntersectionObserver` |
| 🔗 **Smooth Scrolling** | Offset-aware smooth scrolling accounting for fixed navbar |
| ♿ **Accessible** | Semantic HTML, ARIA labels, focus-visible rings, reduced-motion support |
| 📄 **Resume Link** | Opens PDF in new browser tab |
| 🚀 **SEO Optimised** | Title, meta description, OG tags, semantic markup, alt attributes |

---

## 🗂️ Folder Structure

```
FUTURE_FS_01/
│
├── index.html                  # Main HTML file (single page)
│
├── css/
│   └── style.css               # All styles (tokens, components, responsive)
│
├── js/
│   └── script.js               # All JS modules (theme, navbar, form, animations)
│
├── assets/
│   ├── images/
│   │   ├── hero-illustration.png
│   │   ├── project1.png
│   │   ├── project2.png
│   │   └── project3.png
│   ├── icons/
│   │   └── favicon.svg
│   ├── animations/             # (reserved for future Lottie or CSS animations)
│   └── resume/
│       └── resume.pdf          # ← Add your actual PDF resume here
│
└── README.md
```

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Styling — custom properties, grid, flexbox, animations |
| **Vanilla JavaScript** | Interactivity, theme toggle, form handling |
| **[EmailJS](https://www.emailjs.com/)** | Client-side email delivery (no backend) |
| **Google Fonts – Poppins** | Typography |
| **IntersectionObserver API** | Scroll-triggered animations |

---

## ⚙️ Installation & Local Setup

No build step required — open directly in a browser.

```bash
# 1. Clone or download the project
git clone https://github.com/luckysai0801-hub/FUTURE_FS_01.git

# 2. Navigate into the project folder
cd FUTURE_FS_01

# 3. Open in your browser
# Windows:
start index.html
# macOS:
open index.html
# Or use Live Server in VS Code (recommended)
```

> **Recommended**: Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension and click **"Go Live"** for hot-reload during development.

---

## 📧 EmailJS Setup (Contact Form)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Add an **Email Service** (Gmail, Outlook, etc.) → copy the **Service ID**
3. Create an **Email Template** → copy the **Template ID**
4. Go to **Account → API Keys** → copy your **Public Key**
5. Open `js/script.js` and replace the three placeholders:

```js
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← Replace
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← Replace
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← Replace
```

**Template variables to use in EmailJS:**
- `{{from_name}}` — sender's name
- `{{reply_to}}` — sender's email
- `{{message}}` — message body
- `{{to_name}}` — your name (Sunkari Sai Likhit)

---

## 📄 Resume Setup

Place your resume PDF at:

```
assets/resume/resume.pdf
```

Both the **Hero** button and the **Resume section** button link to this path.

---

## 🌐 Deployment

### GitHub Pages (Free)
```bash
# Push to GitHub, then go to:
# Settings → Pages → Branch: main → Folder: / (root) → Save
```

### Netlify (Free + Drag-and-Drop)
1. Zip the project folder
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag and drop the zip file

### Vercel (Free)
```bash
npx vercel --prod
```

---

## 🔮 Future Improvements

- [ ] Add a blog/articles section using a headless CMS (e.g., Contentful)
- [ ] Integrate a Lottie animation in the hero section
- [ ] Add project detail pages or a lightbox modal
- [ ] Add a skills progress bar visualisation
- [ ] Implement lazy loading for all below-fold images
- [ ] Add PWA support with a service worker and `manifest.json`
- [ ] Add Google Analytics / Plausible for visitor tracking
- [ ] Automate resume PDF update workflow

---

## 📝 Customisation Guide

| What to change | Where |
|---|---|
| Your name / bio / email | `index.html` — search for `sailikhit` |
| GitHub / LinkedIn URLs | `index.html` — all `href` attributes |
| Color palette | `css/style.css` — `:root` CSS variables |
| Project info | `index.html` — `#projects` section |
| EmailJS keys | `js/script.js` — top of `ContactForm` module |
| Resume PDF | `assets/resume/resume.pdf` |

---

## 👤 Author

**Sunkari Sai Likhit**
- GitHub: [@luckysai0801-hub](https://github.com/luckysai0801-hub)
- LinkedIn: [linkedin.com/in/sunkari-sai-likhit-0603103b4](https://www.linkedin.com/in/sunkari-sai-likhit-0603103b4/)

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---

*Built with ❤️ for Future Interns Full Stack Web Development Internship — Task 1*
