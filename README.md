# J'DEN Fitness Center

### Local Business Website

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Active-success)](https://jiksa-segni.github.io/FUTURE_FS_03/)
[![HTML5](https://img.shields.io/badge/HTML5-Markup-orange)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Responsive-blue)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Interactions-yellow)](https://developer.mozilla.org/docs/Web/JavaScript)

A professional, mobile-first website for J'DEN Fitness Center, a local gym near Summit Square in Addis Ababa, Ethiopia.

**Live demo:** [j-den.vercel.app](https://j-den.vercel.app/)  
**Github Repository:** [jiksa-segni.github.io/FUTURE_FS_03](https://jiksa-segni.github.io/FUTURE_FS_03/)  
**Project pitch:** [PITCH.md](PITCH.md)

---

## Overview

The website gives prospective members clear information about J'DEN's training programs, opening hours, location, and contact options. It also provides direct call, WhatsApp, and Google Maps actions so visitors can make contact with minimal effort.

## Key Features

- Responsive design for mobile, tablet, and desktop devices
- Dedicated sections for home, training classes, benefits, business information, and contact
- Direct phone and WhatsApp call-to-action buttons
- Inquiry form that generates a structured WhatsApp message
- Google Maps embed and external navigation link
- Mobile navigation and active section highlighting
- Scroll reveal animations with reduced-motion support
- Local business structured data, Open Graph tags, and SEO-friendly metadata
- Lightweight implementation with no framework or database dependency

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Visual design, layout, and responsiveness |
| JavaScript | Navigation, animations, and WhatsApp inquiries |
| Google Maps | Location display and navigation |
| GitHub Pages | Static website hosting |

## Project Structure

```text
FUTURE_FS_03/
├── index.html      # Page structure and website content
├── styles.css      # Theme, layout, and responsive styles
├── script.js       # Navigation and inquiry functionality
├── PITCH.md        # Business and project proposal
├── README.md       # Project documentation
└── assets/         # Gym, class, and reception imagery
```

## Local Preview

No build process or package installation is required.

### Option 1: Open Directly

Open `index.html` in a modern browser.

### Option 2: Run a Local Server

```bash
cd FUTURE_FS_03
python -m http.server 5173
```

Visit `http://127.0.0.1:5173` in your browser.

## Deployment

The project is compatible with GitHub Pages, Netlify, Vercel, and standard static hosting services.

### GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings > Pages**.
3. Select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder.
5. Save and wait for the deployment to complete.

The live URL for this repository is:

`https://jiksa-segni.github.io/FUTURE_FS_03/`

## Content and Configuration

- **Phone and WhatsApp:** Update `251960974023` in `index.html` and `script.js`.
- **Opening hours:** Update the schedule in `index.html`.
- **Map location:** Update the coordinates and map query in `index.html`.
- **Website content:** Update the relevant sections in `index.html`.
- **Theme colors:** Update the variables near the top of `styles.css`.
- **Images:** Replace files in `assets/` while preserving the current file names or updating image paths.

## Business Details

- **Name:** J'DEN Fitness Center
- **Location:** Summit Square, Addis Ababa, Ethiopia
- **Phone:** +251 960 974 023
- **Hours:** Daily, 8:00 AM to 10:00 PM
- **Programs:** Weight training, cardio, and yoga
- **Coordinates:** 9.0015° N, 38.8519° E

## Author

**Jiksa Segni**  
Future Interns - Full Stack Web Development Internship, Task 3

## Repository

[github.com/Jiksa-Segni/FUTURE_FS_03](https://github.com/Jiksa-Segni/FUTURE_FS_03)
