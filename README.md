# AR ChemLab 🧪

> Visualize molecules in augmented reality — directly from your browser.

A hackathon-ready web prototype that lets students place and explore 3D molecular structures in AR. Built with **React + Vite + Tailwind CSS + model-viewer**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

## 📦 Deploy

Works out of the box on **Vercel** or **Netlify** — just connect your repo.

```bash
# Production build
npm run build
# Preview locally
npm run preview
```

## 🧬 Features

- **Landing page** — Hero with CTA, feature highlights
- **3D Viewer** — Interactive `<model-viewer>` with auto-rotate, zoom, pan
- **AR support** — "View in AR" button on supported devices (graceful fallback)
- **Molecule selector** — Switch between Water, Methane, Ammonia, Benzene
- **Concept cards** — Geometry, bond angle, and educational explanation
- **Toggle controls** — Show/hide labels, info card, exploded view placeholder
- **Quiz** — 3 multiple-choice questions per molecule with scoring

## ➕ Adding New Models

Edit `src/data/models.js` and add an entry to the array. The app picks it up automatically — no other code changes needed. You can add molecules, organs (e.g. human heart), or any 3D model with a GLB file. See the commented-out example in that file.

## 🗂️ Project Structure

```
src/
├── data/
│   └── models.js          # Extensible model data (molecules, anatomy, etc.)
├── components/
│   ├── Navbar.jsx
│   ├── MoleculeSelector.jsx
│   ├── MoleculeInfo.jsx
│   ├── ViewerControls.jsx
│   └── Quiz.jsx
├── pages/
│   ├── LandingPage.jsx
│   └── ViewerPage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## ⚠️ Note on 3D Models

The prototype uses placeholder GLB models from the model-viewer sample library. Replace the `modelUrl` values in `models.js` with actual molecular GLB files for production use.

## 🛠️ Tech Stack

| Layer     | Tech               |
|-----------|---------------------|
| Framework | React 19 + Vite 8  |
| Styling   | Tailwind CSS 4     |
| 3D / AR   | model-viewer 4.0   |
| Routing   | React Router 7     |

---

*Built for a 24-hour hackathon. Speed, clarity, and demo value over complexity.*
