# Dev. Naza. — Personal Portfolio

A personal developer portfolio showcasing my work, technical skills, engineering approach, and experience as a Frontend Engineer.

## Screenshot

<p align="center">
    <img src="public/screenshot/portfolio-preview.png" width="96%" alt="Homepage Screenshot" />
</p>

**Live Website:** [devnaza.netlify.app](https://devnaza.netlify.app/)

## Overview

Dev. Naza. is a responsive, engineering-focused portfolio built to present my work, demonstrate my frontend development capabilities, and provide a simple way for recruiters, developers, and potential collaborators to connect with me.

The redesign focuses on a clean editorial aesthetic, thoughtful interactions, accessible interfaces, and a consistent experience across screen sizes.

## Features

- **Responsive Design:** Adaptable layouts for mobile, tablet, and desktop screens.
- **Project Showcase:** Selected projects with descriptions, technologies, source code, and live demonstrations.
- **Technical Toolkit:** Categorized presentation of core technologies and supporting tools.
- **Engineering Approach:** An overview of my development principles and problem-solving practices.
- **Experience & Education:** Professional background and academic qualifications.
- **Scroll Animations:** Subtle entrance animations powered by Framer Motion.
- **Reduced Motion Support:** Respects users' operating-system motion preferences.
- **Contact Form:** Functional email communication through EmailJS.
- **Social Integration:** Direct links to GitHub, LinkedIn, and DEV Community.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI development |
| TypeScript | Static typing and maintainability |
| Vite | Development server and production build |
| Tailwind CSS 4 | Utility-first styling |
| Framer Motion | Interface and scroll animations |
| Lucide React | Interface icons |
| React Icons | Technology and brand icons |
| EmailJS | Contact form integration |
| ESLint | Code quality and linting |

## Project Structure

```text
devnaza/
├── public/
│   ├── favicon.svg
│   ├── logo.svg
│   ├── logo-mark.svg
│   └── ...
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── sections/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/anthonyakachukwu/devnaza
   ```

2. Navigate into the project directory:

   ```bash
   cd devnaza
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and configure the EmailJS credentials:

   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL provided by Vite in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Runs TypeScript checks and creates a production build |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Previews the production build locally |

## Environment Variables

The contact form requires the following EmailJS environment variables:

| Variable | Description |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service identifier |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template identifier |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |

Configure these variables in your local `.env` file and your deployment provider's environment settings.

**Note:** Never commit your private environment configuration to version control.

## Deployment

The portfolio is deployed on Netlify.

**Production URL:** [https://devnaza.netlify.app](https://devnaza.netlify.app/)

To generate a production build locally:

```bash
npm run build
```

The generated files are available in the `dist/` directory.

## Connect With Me

**Anthony Akachukwu** — Frontend Engineer

- **Portfolio:** [devnaza.netlify.app](https://devnaza.netlify.app/)
- **GitHub:** [github.com/AnthonyAkachukwu](https://github.com/AnthonyAkachukwu)
- **LinkedIn:** [linkedin.com/in/anthony-akachukwu](https://www.linkedin.com/in/anthony-akachukwu/)
- **DEV Community:** [dev.to/anthonyakachukwu](https://dev.to/anthonyakachukwu)
- **Email:** [simplyanthony007@gmail.com](mailto:simplyanthony007@gmail.com)

---

Built with curiosity, intention, and a commitment to thoughtful engineering.