# CLAUDE.md

## Project Context

This is a minimal React + TypeScript starter built with Vite and Tailwind CSS. The project currently contains the default Vite template markup in `src/App.tsx` (hero section, docs/social links) — no custom components have been built yet. The goal is to keep the codebase small, readable, and free of unnecessary abstractions as features are implemented incrementally.

## Tech Stack

- **Build tool:** Vite 8
- **Framework:** React 19
- **Language:** TypeScript ~6.0 (strict-leaning config, bundler module resolution)
- **Styling:** Tailwind CSS 4 via `@tailwindcss/vite` plugin (no config file needed — CSS-first setup, imported in `src/index.css`)
- **Linting:** oxlint (plugins: `react`, `typescript`, `oxc`) — not ESLint
- **Package manager:** npm (`package-lock.json` present)
- **UI libraries:** None. No shadcn/ui, no component library — plain React + Tailwind only.

## File Structure

```
.
├── index.html              # Vite entry HTML
├── public/                  # Static assets served as-is (favicon, icons.svg sprite)
├── src/
│   ├── main.tsx             # React root, mounts <App /> in <StrictMode>
│   ├── App.tsx               # Root component (currently default Vite demo content)
│   ├── App.css               # Component-scoped styles for App.tsx
│   ├── index.css             # Global styles + `@import "tailwindcss"`
│   └── assets/               # Imported images/SVGs (hero.png, react.svg, vite.svg)
├── vite.config.ts           # Vite config: react() + tailwindcss() plugins
├── tsconfig.json             # Project references only
├── tsconfig.app.json         # App source TS config (strict-leaning)
├── tsconfig.node.json        # TS config for Vite config file itself
├── .oxlintrc.json            # oxlint rules
└── package.json
```

## Code Conventions

- TypeScript strict-ish settings are enabled: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `verbatimModuleSyntax`, `erasableSyntaxOnly`. Write code that satisfies these (no unused vars/params, use `import type` for type-only imports).
- Target is `ES2023` with `DOM` lib, JSX transform is `react-jsx` (no need to `import React` in every file).
- Components are function components using the `function App() { ... }` style with named default export at the bottom of the file.
- Styling is done with Tailwind utility classes; plain CSS files (`App.css`, `index.css`) are used only for global/base styles, not component-level styling once Tailwind is in use.
- Linting is via `oxlint` (`npm run lint`), not ESLint/Prettier — follow its configured rules (`react/rules-of-hooks`, `react/only-export-components`).
- File naming: PascalCase for component files (`App.tsx`), camelCase for non-component TS files.

## Best Practices

- Keep components small and colocated with what they render; don't split files prematurely.
- Prefer Tailwind utility classes over new custom CSS whenever possible.
- Run `npm run build` (`tsc -b && vite build`) before considering a change complete — it both type-checks and bundles.
- Run `npm run lint` to catch React/TypeScript issues via oxlint.
- Keep dependencies minimal.

## Collaboration Rules

- Always explain the implementation plan before coding.
- Keep the UI as close to the Figma design as possible.
- Do not redesign layouts unless requested.
- Do not install new libraries without approval.
- Prefer reusable components.
- Explain important technical decisions.

## What to Do

- Use Tailwind CSS classes for all new styling.
- Use TypeScript for every new file (`.tsx` for components, `.ts` for plain modules).
- Keep the folder structure flat and simple until complexity actually requires more structure.
- Add new components under `src/components/` once they're introduced.
- Verify changes with `npm run build` and `npm run lint`.

## What NOT to Do

- Do NOT add shadcn/ui, MUI, Chakra, or any other UI/component library.
- Do NOT add ESLint/Prettier configs — the project uses oxlint.
- Do NOT introduce a state management library (Redux, Zustand, etc.) unless explicitly requested.
- Do NOT remove or bypass the existing TypeScript strict compiler options to silence errors.
- Do NOT restructure the folder layout speculatively (e.g. `features/`, `hooks/`, `lib/`) before there's an actual need.
- Do NOT commit `node_modules`, `dist`, or other build artifacts (already covered by `.gitignore`).
