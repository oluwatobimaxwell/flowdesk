## Critical Rules

> **These rules are mandatory. Violating them produces broken, inconsistent code.**

### 1. Use `@chakra-ui/react` for ALL UI
- **Layout**: Use `VStack`, `HStack`, `Flex`, `SimpleGrid`, `Box`, `Container` — NEVER `<div className="flex ...">` or `<div className="grid ...">`
- **Typography**: Use `Heading` and `Text` — NEVER raw `<h1>`–`<h6>`, `<p>`, or `<span>` with text classes
- **Separators**: Use `Divider` — NEVER `<hr>`
- **Everything else**: `Button`, `Card`, `Badge`, `Input`, `Table`, `Modal`, `Alert`, `Skeleton`, `Stat`, etc.
- See the `chakra-ui-react` skill for the full component list

### 2. Pages Are Thin Orchestrators
- A page file should be ~20-30 lines: import components, call hooks, compose JSX
- Break every page into child components in a `components/` folder
- See the `page-structure` skill for the full pattern with examples

### 3. Components Render, Hooks Think
- Extract ALL logic into hooks in a `hooks/` folder — API calls, mutations, form setup, filtering, pagination, debouncing, computed state
- Components should contain only JSX composition, prop passing, and simple event handler wiring
- The only `useState` acceptable inline in a component is a simple UI toggle (e.g. modal open/close)
- If a component has more than one `useState`, one `useEffect`, or any `useApiQuery`/`useApiMutation` — extract to a hook

### 4. Use the `Path` Enum — Never Hardcode Paths
- All route paths are in `src/router/paths.ts` as a `Path` enum
- Use `Path.Login`, `Path.Dashboard`, etc. in `navigate()`, `<Link to={}>`, and route definitions
- When adding a new page, add its path to the enum before `// blacksmith:path`
- Use `buildPath(Path.ResetPassword, { token })` for dynamic segments

### 5. Follow the Page/Feature Folder Structure
```
pages/<page>/
├── <page>.tsx         # Thin orchestrator (default export)
├── routes.tsx         # RouteObject[] using Path enum
├── index.ts           # Re-exports public API
├── components/        # Child components
└── hooks/             # Page-local hooks (UI logic, not API hooks)
```
- See the `page-structure` skill for full conventions

## AI Skills

Detailed skills and conventions are in `.claude/skills/`:

- `.claude/skills/project-overview/SKILL.md` — Project Overview
- `.claude/skills/django/SKILL.md` — Django Backend Conventions
- `.claude/skills/django-rest-advanced/SKILL.md` — Advanced Django REST Framework
- `.claude/skills/api-documentation/SKILL.md` — API Documentation
- `.claude/skills/react/SKILL.md` — React Frontend Conventions
- `.claude/skills/react-query/SKILL.md` — TanStack React Query
- `.claude/skills/page-structure/SKILL.md` — Page & Route Structure
- `.claude/skills/chakra-ui-react/SKILL.md` — Chakra UI React
- `.claude/skills/chakra-ui-forms/SKILL.md` — Chakra UI Forms
- `.claude/skills/chakra-ui-auth/SKILL.md` — Custom Auth System
- `.claude/skills/blacksmith-hooks/SKILL.md` — Custom Hooks & Chakra UI Hooks
- `.claude/skills/ui-design/SKILL.md` — UI/UX Design System
- `.claude/skills/blacksmith-cli/SKILL.md` — Blacksmith CLI
- `.claude/skills/frontend-testing/SKILL.md` — Frontend Testing Conventions
- `.claude/skills/programming-paradigms/SKILL.md` — Programming Paradigms
- `.claude/skills/clean-code/SKILL.md` — Clean Code Principles
- `.claude/skills/ai-guidelines/SKILL.md` — AI Development Guidelines

These files are auto-loaded by Claude Code. Run `blacksmith setup:ai` to regenerate.
