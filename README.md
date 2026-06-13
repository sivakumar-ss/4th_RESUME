# Siriyala Siva Kumar — Portfolio

A modern, ATS-friendly portfolio website built with React.js + Vite + Tailwind CSS + Framer Motion.

## Stack
- **React 18** + **Vite**
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — scroll animations, hover effects
- **React Icons** — icon library
- **EmailJS** — contact form (no backend needed)

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open http://localhost:5173

## Customise

### 1. Update your data
Edit `src/data/resume.js` — all sections (profile, skills, projects, experience, education, certifications, achievements) are driven from this single file.

### 2. Set up EmailJS (Contact Form)
1. Sign up at https://emailjs.com (free)
2. Create a Service + Email Template
3. In `src/sections/Contact.jsx`, replace:
   ```js
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
   ```

### 3. Add your profile photo
Replace the initials avatar in `src/sections/Hero.jsx` with:
```jsx
<img src="/your-photo.jpg" alt="Siva Kumar" className="w-44 h-44 rounded-full object-cover shadow-2xl" />
```
Place the image in `public/`.

### 4. Add resume PDF download
Put your resume PDF in `public/Siriyala_SivaKumar_Resume.pdf` and update the download button in `Hero.jsx`:
```jsx
<a href="/Siriyala_SivaKumar_Resume.pdf" download className="btn-ghost">
  ⬇ Download Resume
</a>
```

## Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

## Folder Structure
```
src/
├── components/    # Navbar, Footer (shared)
├── sections/      # Hero, About, Skills, Experience, Projects, Education, Certifications, Contact
├── data/          # resume.js — single source of truth for all content
├── hooks/         # useTypingEffect
└── App.jsx
```
