# Personal Portfolio

A personal portfolio website showcasing my background, technical interests, selected projects, and development journey in Artificial Intelligence and software engineering.

**Live Website:** [svfo-portfolio.vercel.app](https://svfo-portfolio.vercel.app/)

## Overview

This portfolio is built as a lightweight static website with a modular architecture. It presents selected projects, technical explorations, and interactive elements in a single place.

The codebase is organized into separate CSS and JavaScript modules to keep the application maintainable and easier to extend.

## Features

- **Project Showcase** — Browse selected projects and explore their details.
- **Interactive Terminal** — A terminal-inspired interface for exploring the portfolio.
- **Command Palette** — Navigate portfolio sections through a command interface.
- **Orbit Visualization** — Explore an interactive visualization.
- **Interactive Playground** — Experiment with selected interactive elements.
- **Responsive Layout** — Designed to adapt to different screen sizes.

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Tailwind CSS (CDN)

## Getting Started

This project is a static website and does not require a build process.

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/SV-Ferdinand/Suta-Viriya-Ferdinand-Oey-Portfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Suta-Viriya-Ferdinand-Oey-Portfolio
   ```

3. Start a local development server:

   ```bash
   python3 -m http.server 8000
   ```

4. Open the website:

   ```text
   http://localhost:8000
   ```

**Note:** Run the project through a local server because JavaScript ES Modules do not work reliably when opening `index.html` directly using the `file://` protocol.

## Project Structure

```text
.
├── assets/              # Images and visual assets
├── css/
│   ├── base.css         # Base styles and design tokens
│   ├── components.css   # Reusable component styles
│   ├── layout.css       # Layout and structural styles
│   ├── responsive.css   # Responsive adjustments
│   └── sections.css     # Section-specific styles
├── js/
│   ├── app.js           # Application entry point
│   ├── config/          # Shared configuration
│   ├── core/             # State, routing, and utilities
│   ├── data/             # Portfolio content and project data
│   ├── components/       # Reusable UI components
│   ├── features/         # Main portfolio features
│   └── effects/          # Visual effects and animations
├── index.html
└── README.md
```

## Customization

Most portfolio content is managed in:

```text
js/data/content.js
```

This includes project information, website content, and Orbit visualization data.

Visual assets are stored in:

```text
assets/
```

Global styles and component-specific styles are organized under:

```text
css/
```

## Deployment

The website is deployed using [Vercel](https://vercel.com/).

The production deployment is connected to the GitHub repository.

---

**Built and maintained by Suta Viriya Ferdinand Oey.**
