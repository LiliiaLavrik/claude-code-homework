# create-ui-component

## Description
Guides the creation of a new reusable React UI component in this repository, following the same workflow established for the Button component: inspect first, plan and get approval, implement with TypeScript + Tailwind only, verify with lint/build, and summarize the result.

## When to Use
- The user asks to create a new reusable UI primitive (e.g. Input, Card, Badge, Checkbox) intended for use across multiple parts of the app.
- The user asks to extend the component system with something Button-like: variants, sizes, native prop passthrough.

## When Not to Use
- The requested functionality already exists in `src/components/` — extend the existing component instead of creating a duplicate.
- The task is a one-off page/layout change in `App.tsx` that doesn't warrant a standalone component.
- The task involves non-UI code (hooks, data fetching, state management, utilities).
- The task requires a UI library (shadcn/ui, MUI, etc.) — not permitted per `CLAUDE.md`.

## Required Inputs
Before starting, confirm (or ask if missing):
- Component name.
- Whether variants are needed, and which ones.
- Whether sizes are needed, and which ones.
- Whether interactive/visual states (disabled, loading, error, etc.) are needed.
- Whether a demonstration in `App.tsx` is wanted.

## Step-by-Step Workflow
1. **Inspect existing components.** List `src/components/` and check whether a component covering this need already exists. If it does, propose extending it instead of creating a new one.
2. **Propose placement and plan.** State the target file path (`src/components/<Name>.tsx`), the props/variants/sizes/states to implement, and which files will be created or modified. Wait for approval before writing code.
3. **Implement the component:**
   - Location: `src/components/<Name>.tsx`.
   - Language: TypeScript, function component, PascalCase file name.
   - Styling: Tailwind CSS utility classes only — no CSS files, no CSS-in-JS, no new styling libraries.
   - Props: extend the matching native `*HTMLAttributes<HTMLElement>` type so native HTML props pass through automatically.
   - Variants/sizes/states: only define them if required by the task — do not add speculative options beyond what was requested.
   - Accept and merge an optional `className` prop so consumers can extend styling without forking the component.
   - Accessibility: use semantic HTML elements, ensure keyboard/focus behavior and ARIA attributes work via native prop passthrough; don't suppress default accessible behavior.
4. **Update `App.tsx` only if explicitly requested**, to demonstrate the new component's variants/sizes/states.
5. **Validate:**
   - Run `npm run lint`.
   - Run `npm run build`.
   - Fix any errors before proceeding.
6. **Summarize** all created and modified files and why each changed.

## Validation Checks
- `npm run lint` passes with no errors.
- `npm run build` completes successfully (`tsc -b && vite build`).
- No new files outside `src/components/` (and optionally `src/App.tsx`) were created.
- No new dependencies were added to `package.json` without explicit approval.
- Component only implements variants/sizes/states actually requested — nothing speculative.

## Expected Output Format
- A short plan (location, props, variants/sizes/states, files affected) presented **before** any code is written, followed by a pause for approval.
- After approval: the implemented component code, plus `App.tsx` changes only if requested.
- A final summary listing:
  - Files created.
  - Files modified.
  - Confirmation that lint and build both passed.

## Restrictions
- Do NOT install any new npm packages (e.g. `clsx`, `cva`, icon libraries) without explicit user approval.
- Do NOT add a UI/component library (shadcn/ui, MUI, Chakra, etc.).
- Do NOT create component subfolders, CSS Modules, test files, or Storybook stories unless explicitly requested.
- Do NOT modify `App.tsx` unless a demonstration was explicitly requested.
- Do NOT define variants, sizes, or states that were not asked for.
- Do NOT bypass or weaken TypeScript strict compiler options to make code compile.
- Do NOT skip running `npm run lint` and `npm run build` before summarizing.
