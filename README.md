# Claude JSX Starter

A minimal Vite + React + Tailwind scaffold pre-wired for the way Claude-exported
JSX artifacts are typically written (Tailwind utility classes, `@/` path alias,
lucide-react icons, recharts charts).

## 1. Install Node.js

You need Node 18+. Check with:
```bash
node -v
```
If missing, install from https://nodejs.org (LTS version).

## 2. Install dependencies

From this folder:
```bash
npm install
```

## 3. Add your exported components

Copy your `.jsx` file(s) into `src/components/`. Example:
```
src/components/RecruiterDashboard.jsx
```

Open `src/App.jsx` and import + render it:
```jsx
import RecruiterDashboard from "./components/RecruiterDashboard";

export default function App() {
  return <RecruiterDashboard />;
}
```

If your component has a **named export** instead of `export default`, adjust
the import accordingly: `import { RecruiterDashboard } from "./components/..."`.

## 4. Run it

```bash
npm run dev
```
Opens automatically at http://localhost:5173

## 5. Fixing "Cannot find module" errors

Claude artifacts sometimes import libraries beyond the defaults included here.
If you see an error like `Cannot find module 'recharts'` or similar, install
the missing package:

```bash
npm install <package-name>
```

Common ones you may need, already included in this starter:
- `lucide-react` — icons
- `recharts` — charts

Common ones NOT included by default (install only if your code imports them):
```bash
npm install d3 lodash mathjs papaparse xlsx three @tanstack/react-table chart.js tone
```

## 6. If your component imports from "@/components/ui/..." (shadcn/ui)

Claude artifacts sometimes use shadcn/ui primitives like:
```jsx
import { Alert, AlertDescription } from "@/components/ui/alert";
```
These aren't plain npm packages — they're source files shadcn generates for you.
Two options:

**Option A — generate them with the shadcn CLI (recommended):**
```bash
npx shadcn@latest init
npx shadcn@latest add alert button card input
```
(swap in whichever components your file actually imports — the error message
in your browser console will tell you which one is missing)

**Option B — strip them out:**
Replace the shadcn component usage with plain HTML + Tailwind classes if you
don't need the extra polish for the hackathon demo. Faster, less setup.

## 7. Multiple screens / components

If you have several exported components you want to flip between (e.g. one
per screen of your flow), the simplest approach for a demo is a basic tab
switcher in `App.jsx`:
```jsx
import { useState } from "react";
import ScreenA from "./components/ScreenA";
import ScreenB from "./components/ScreenB";

export default function App() {
  const [screen, setScreen] = useState("a");
  return (
    <div>
      <button onClick={() => setScreen("a")}>Screen A</button>
      <button onClick={() => setScreen("b")}>Screen B</button>
      {screen === "a" ? <ScreenA /> : <ScreenB />}
    </div>
  );
}
```

## Troubleshooting checklist

- Blank page → open browser dev tools console, the error there almost always
  names the missing import.
- Tailwind classes not applying → confirm your file lives under `src/` (the
  tailwind.config.js content path only scans `src/**/*.{js,jsx,ts,tsx}`).
- Icons not rendering → check the exact icon name matches an export from
  `lucide-react` (names are case-sensitive, e.g. `ArrowRight` not `arrowright`).
