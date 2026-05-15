# Hearth Prototype

High-fidelity, clickable web prototype for **Hearth** — an AI-native personal finance product for people with variable income.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Structure

```
src/
  styles/
    tokens.css        Design tokens (colors, type, spacing, motion)
    global.css        Resets, typography classes, button + card primitives
  components/
    Icons.jsx         Stroke-based icon set + Hearth flame mark
    Sidebar.jsx       Persistent left nav for screens 3-7
    AppLayout.jsx     Sidebar + top context strip (screens 3-7)
    OnboardingShell.jsx  Centered onboarding frame (screens 1-2)
  screens/
    IncomeType.jsx    Screen 1 — Onboarding: How does income reach you?
  App.jsx             Routes
  main.jsx            Entry point
```

## Routes

- `/onboarding/income-type` — Screen 1 (built)
- `/onboarding/range` — Screen 2 (placeholder)
- `/home` `/pipeline` `/scenarios` `/goals` `/insights` `/digest` `/settings` — placeholders
