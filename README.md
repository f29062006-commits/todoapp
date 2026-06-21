# HeartFlow — Heart-Themed To-Do List 💗

A premium, heart-themed To-Do List web app built with **React.js** and **pure CSS** (no Tailwind/Bootstrap). Features glassmorphism cards, a pink/purple/red gradient background with floating heart animation, priority tagging, dark/light mode, and full `localStorage` persistence.

## ✨ Features

- ➕ Add tasks with **priority** (High / Medium / Low)
- ✏️ Edit tasks (double-click text or use the pencil icon)
- 🗑️ Delete tasks
- ❤️ Mark tasks complete — toggles a heart-filled indicator with a heartbeat animation
- 🔍 Instant search
- 🗂️ Filter: All / Active / Completed
- 📊 Live stats: Total, Completed, Pending
- 💾 Persists to `localStorage`
- 🌗 Dark mode / Light mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Glassmorphism UI, gradient background, floating heart particles, smooth hover/press animations

## 🗂️ Project Structure

```
heartflow-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Stats.js
│   │   ├── TaskInput.js
│   │   ├── SearchBar.js
│   │   ├── FilterBar.js
│   │   ├── TaskItem.js
│   │   └── TaskList.js
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   └── generateId.js
│   ├── styles/
│   │   ├── index.css
│   │   └── App.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Install dependencies
```bash
cd heartflow-app
npm install
```

### 2. Run the development server
```bash
npm start
```
Opens at **http://localhost:3000**.

### 3. Build for production
```bash
npm run build
```
Generates an optimized build in `build/`, ready to deploy on Netlify, Vercel, or GitHub Pages.

## 🧠 Implementation Notes

- **State:** Plain React hooks (`useState`, `useEffect`, `useMemo`) — no external libraries.
- **Persistence:** `useLocalStorage` hook syncs `tasks` and the dark-mode flag automatically.
- **Priority:** Each task stores a `priority` field (`High`/`Medium`/`Low`), rendered as a color-coded badge (red/amber/green).
- **Completion indicator:** Completed tasks swap their toggle icon to a filled ❤️ with a heartbeat keyframe animation, and the task text gets struck through.
- **Editing:** Double-click a task or press the pencil icon → inline edit → `Enter` saves, `Esc` cancels.
- **Theming:** Implemented entirely with CSS variables swapped via a `dark` class on `<body>`.
- **Background:** Soft floating heart emojis drift upward behind the glass panel using a CSS keyframe animation — purely decorative and `pointer-events: none`.

## 📦 Tech Stack

- React 18 (Functional Components + Hooks)
- Pure CSS3 (Flexbox, Grid, CSS variables, `backdrop-filter` for glassmorphism)
- LocalStorage Web API

## 🎓 Portfolio / Submission Ready

Clean folder structure, commented code, and a polished UI make this suitable for a college project submission, GitHub portfolio, or LinkedIn showcase.

## 📄 License

Free to use for learning and portfolio purposes.
