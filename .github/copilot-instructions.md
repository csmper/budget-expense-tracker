# Copilot Instructions for Budget Expense Tracker

This guide enables AI coding agents to work productively in the Budget Expense Tracker Angular project. Follow these project-specific conventions and workflows for best results.

## Project Architecture
- **Framework:** Angular 20+ (standalone components, signals, strict typing)
- **Entry Point:** `src/main.ts` bootstraps the app; root component is `App` in `src/app/app.ts`.
- **Routing:** Defined in `src/app/app.routes.ts` (currently empty, add feature routes here).
- **Assets:** Static files are in `public/` and referenced in `angular.json`.
- **Styles:** Global styles in `src/styles.scss`; component styles use SCSS.

## Developer Workflows
- **Start Dev Server:** `npm start` or `ng serve` (see `package.json`)
- **Build:** `npm run build` or `ng build` (outputs to `dist/`)
- **Unit Tests:** `npm test` or `ng test` (Karma/Jasmine)
- **E2E Tests:** `ng e2e` (no default framework, see README)
- **Code Generation:** Use Angular CLI (`ng generate component <name>`) for scaffolding.
- **Debugging:** VS Code launch configs for Chrome (`.vscode/launch.json`)

## Coding Conventions
- **TypeScript:** Strict mode enabled; avoid `any`, prefer `unknown` if needed.
- **Angular:**
  - Use standalone components (no NgModules)
  - Use signals for state management
  - Use `computed()` for derived state
  - Use `input()`/`output()` functions, not decorators
  - Host bindings via `host` object, not decorators
  - Prefer inline templates for small components
  - Use `NgOptimizedImage` for static images
  - Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
  - Prefer reactive forms
  - Avoid `ngClass`/`ngStyle`; use `class`/`style` bindings
- **Services:**
  - Single responsibility
  - Use `providedIn: 'root'` for singletons
  - Use `inject()` for DI

## Integration Points
- **External Links:** See `src/app/app.html` for docs/tutorials links
- **DevTools:** Recommended extension: `angular.ng-template` (see `.vscode/extensions.json`)

## Key Files & Directories
- `src/app/app.ts` — Root component
- `src/app/app.routes.ts` — Routing
- `src/app/app.html` — Main template (currently a placeholder)
- `src/styles.scss` — Global styles
- `public/` — Static assets
- `best-practices.md` — Detailed coding guidelines
- `.editorconfig` — Formatting rules
- `.vscode/launch.json` — Debug configs

## Example Patterns
- **Component State:**
  ```ts
  protected readonly title = signal('budget-expense-tracker');
  ```
- **Service Injection:**
  ```ts
  const myService = inject(MyService);
  ```
- **Template Control Flow:**
  ```html
  @for (item of items) { ... }
  @if (condition) { ... }
  ```

## Additional Notes
- The main template (`app.html`) is a placeholder; replace with your UI.
- Follow `best-practices.md` for up-to-date conventions.
- Do not use deprecated Angular patterns (NgModules, decorators for DI, etc).

---
For questions or unclear conventions, review `best-practices.md` and `README.md` or ask for clarification.