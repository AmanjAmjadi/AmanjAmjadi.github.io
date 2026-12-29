# Amanj Amjadi — Portfolio

Personal portfolio website for **Amanj Amjadi**, Senior Flutter Developer.

## 🌐 Live Site

Hosted at: `https://AmanjAmjadi.github.io` (or your custom domain)

## 🚀 GitHub Pages Deployment

This is a **static HTML/CSS/JS portfolio** — no build step needed. Just push to the `main` branch and enable GitHub Pages.

### Steps to Deploy:

1. **Push this repo to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git remote add origin https://github.com/AmanjAmjadi/AmanjAmjadi.github.io.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository → **Settings** → **Pages**
   - Source: `Deploy from a branch`
   - Branch: `main` / `root`
   - Click **Save**

3. **Your site will be live at:**
   `https://AmanjAmjadi.github.io`

> **Tip:** For a custom domain (e.g. `amanjamjadi.dev`), add a `CNAME` file with your domain name and configure your DNS.

## 📁 File Structure

```
my_portfolio/
├── index.html       ← Main portfolio page
├── style.css        ← All styles (dark theme, animations)
├── script.js        ← Interactions (particles, typewriter, etc.)
├── Amanj_Amjadi_CV.pdf       ← Downloadable CV
└── README.md        ← This file
```

## ✏️ Customization Checklist

- [ ] Add a real profile photo (replace the `AA` initials in the About section)
- [ ] Add real app screenshots to project cards
- [ ] Update Play Store / App Store links for published apps
- [ ] Add LinkedIn URL to socials
- [ ] Add GitHub repository links to projects
- [ ] Update contact phone number visibility preference
- [ ] Add more projects as needed

## 🛠 Tech Stack

- Pure HTML5, CSS3, Vanilla JS — zero dependencies
- Google Fonts (Inter + Fira Code)
- CSS custom properties for the design system
- IntersectionObserver for scroll animations
- Canvas API for the particle background
