---
name: fe-design-pipeline
description: Use when the user asks to build, create, generate, design, or scaffold a front-end or full-stack application - websites, landing pages, dashboards, SaaS apps, e-commerce, portfolios, or any UI/UX work. Triggers on "build", "create", "generate", "design", "make a website/app/page/dashboard/landing", "front-end project", "Next.js app". Executes design system selection, code generation, visual review, and iterative improvement beneath the planning-with-files orchestration layer, and consumes the output of `design-research` for non-trivial tasks.
---

# Front-End Design Pipeline

Execution pipeline that runs 5 build phases to generate production-quality front-end applications with visual feedback loops.

## Default Execution Model

This skill is the **build worker**, not the primary planning layer.

For any non-trivial build or generation task:

1. Invoke `planning-with-files` first
2. Restore or create `task_plan.md`, `findings.md`, and `progress.md`
3. Invoke `design-research` to build a visual research board in `findings.md`
4. Define the build phases and success criteria there
5. Use this skill to execute the build phases
6. Update planning files after each phase

`vendors/planning-with-files/` is upstream reference material. The active workflow is the local `planning-with-files` skill in `.claude/skills/`.
`task_plan.md`, `findings.md`, and `progress.md` are generated runtime artifacts, not stable repository documents.

## Pipeline Phases

### Phase 0: Planning Gate
- Read existing planning files if they exist
- If the task is new, create planning files in the project root
- Record:
  - user goal
  - target audience
  - required pages or flows
  - constraints
  - visual direction
  - validation criteria
- Add the build phases below into `task_plan.md`
- Store external/vendor research in `findings.md`, never in `task_plan.md`
- Confirm that `findings.md` contains a usable visual research board for UI-heavy work
- Confirm that the board includes both tracks:
  - visual or flow references
  - repo or code-backed implementation candidates
- If references, anti-goals, library direction, or repo-backed candidates are missing, stop and run `design-research` first

### Phase 1: Discovery
- Parse the user's request and the active research board to understand: project type, target audience, style preferences, features needed
- Ask clarifying questions if requirements are ambiguous
- Read `vendors/awesome-ui-libraries/README.md` to shortlist:
  - inspiration sites for the visual direction
  - candidate component libraries
  - template or block collections that fit the project type
- Read `vendors/ui-ux-pro-max-skill/src/ui-ux-pro-max/data/` for industry-specific design rules
- Read `vendors/ui-ux-design-pro-skill/skills/ui-ux-design-pro/` for alternative design reasoning
- Reuse the selected references in `findings.md`; only add more if the board is still weak
- Reuse the selected repo-backed candidates from the research board before inventing a new implementation direction
- Create a `.fe-pipeline.json` config at project root:

```json
{
  "projectType": "landing-page | dashboard | e-commerce | saas | portfolio | blog",
  "industry": "tech | finance | health | creative | ...",
  "uiLibrary": "auto-select based on project type",
  "animationLibrary": "motion | gsap | lottie",
  "designTokens": {
    "primaryColor": "",
    "secondaryColor": "",
    "accentColor": "",
    "fontDisplay": "",
    "fontBody": "",
    "styleKeywords": []
  },
  "features": [],
  "pages": [],
  "devPort": 3000,
  "maxIterations": 3,
  "iterationCount": 0
}
```

### Phase 2: Design System
- Consult `vendors/platform-design-skills/` for platform-specific rules (Apple HIG, Material, WCAG)
- Use `vendors/awesome-ui-libraries/README.md` to validate the chosen stack against current inspiration sources and component ecosystems
- Consult `vendors/ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/` to run the design system generator:
  ```bash
  python3 vendors/ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py "[project description]" --design-system -p "[Project Name]"
  ```
- Select the best UI component library based on project type:
  - **Landing pages / marketing**: primitives + custom sections, with references driving composition
  - **SaaS dashboards**: Radix or headless primitives with custom tokens and surfaces
  - **E-commerce**: selective commerce components, but custom merchandising and conversion sections
  - **Portfolios / creative**: custom components + motion, guided by strong references
- Generate Tailwind theme with colors, typography, spacing
- Write design tokens into `.fe-pipeline.json`
- Save rationale and rejected directions to `findings.md`
- Treat shadcn-style ecosystems as implementation scaffolding only, not as the shipped aesthetic
- Translate repo-backed references into a concrete reuse plan instead of copying their visual defaults

### Phase 3: Code Generation
- Use Context7 MCP to fetch latest docs for chosen libraries
- Read `vendors/agent-skills/` for Vercel web design guidelines
- Read `vendors/cursor-designer/` for UX/UI/IA design patterns
- Generate the Next.js application structure:
  - `app/layout.tsx` - Root layout with fonts, metadata, theme
  - `app/page.tsx` - Main page
  - `app/globals.css` - Tailwind imports + custom properties
  - `components/ui/` - Required UI components
  - `lib/` - Utilities, Supabase clients
- Apply design tokens from Phase 2
- Follow patterns from `vendors/ui-skills/` for polish
- Use `frontend-design` plugin guidelines for aesthetic quality
- Start dev server: `pnpm dev`
- Log files created or modified in `progress.md`
- Preserve the visual distinctiveness defined in `findings.md`; do not collapse back to generic Tailwind blocks
- Use repo-backed candidates to accelerate implementation without inheriting their stock look verbatim

### Phase 4: Visual Review
- Use Playwright MCP to review the generated UI:
  1. `browser_navigate` to `http://localhost:3000`
  2. `browser_wait_for` page load
  3. `browser_snapshot` for structural analysis
  4. `browser_take_screenshot` full page -> `screenshots/review-{N}.png`
  5. `browser_resize` to 768x1024 -> tablet screenshot
  6. `browser_resize` to 375x812 -> mobile screenshot
  7. Reset to 1280x720
- Analyze screenshots against criteria:
  - Typography quality and hierarchy
  - Color coherence and contrast
  - Layout spacing and alignment
  - Responsive behavior
  - Component rendering
  - Overall aesthetic quality
- Score 0-10, list issues and suggestions
- Save review to `reviews/review-{N}.json`
- Summarize top issues in `findings.md`

### Phase 5: Iteration
- If score < 8 and iterationCount < maxIterations:
  - Read `vendors/ui-skills/` for polish patterns
  - Read `vendors/platform-design-skills/` for accessibility fixes
  - Prioritize issues by severity
  - Apply fixes to code
  - Increment iterationCount
  - Loop back to Phase 4
- If score >= 8 or maxIterations reached: DONE
- Mark phase status in `task_plan.md` as you advance

## Library Selection Matrix

| Project Type | UI Library | Animation | Why |
|---|---|---|---|
| Landing page | Primitives + custom sections | motion | Distinctive composition without template look |
| SaaS Dashboard | Radix + custom design tokens | motion | Accessible structure, custom visual language |
| E-commerce | Primitives + selective commerce components | gsap | Keep conversion strong without looking canned |
| Portfolio | Custom components + motion | motion + gsap | Strongest room for unique direction |
| Blog / Editorial | Typography-first custom components | motion | Identity should come from type and rhythm |
| Mobile-first | Radix or headless primitives | motion | Strong UX base without inheriting a kit aesthetic |

## When to Consult Vendors

| Need | Vendor to Read |
|---|---|
| Industry-specific design rules | `vendors/ui-ux-pro-max-skill/` or `vendors/ui-ux-design-pro-skill/` |
| Apple HIG / Material Design rules | `vendors/platform-design-skills/` |
| Apple design cross-platform review | `vendors/apple-design-skill/` |
| UX/UI/IA design patterns | `vendors/cursor-designer/` |
| Web design guidelines | `vendors/agent-skills/` |
| Inspiration sites, UI libraries, templates, shadcn catalogs | `vendors/awesome-ui-libraries/README.md` |
| UI polish patterns | `vendors/ui-skills/` |
| Accessibility patterns (WCAG) | `vendors/platform-design-skills/` |
| Marketing copy / CRO / SEO | `vendors/marketingskills/` |
| Project planning methodology | `planning-with-files` local skill first, `vendors/planning-with-files/` as upstream reference |
| Massive skill library (1300+) | `vendors/antigravity-awesome-skills/skills/` |
| Curated skill list | `vendors/awesome-claude-skills/` |
| Agent skills from official teams | `vendors/awesome-agent-skills/` |
| Hooks, orchestrators, plugins | `vendors/awesome-claude-code/` |

## Constraints

- NEVER produce generic "AI-looking" designs (no default blue/purple gradients, no Inter/Roboto defaults)
- NEVER ship the raw shadcn look, raw template blocks, or a generic SaaS card grid without a reference-backed reason
- ALWAYS check responsive at 3 breakpoints minimum (mobile 375px, tablet 768px, desktop 1280px)
- ALWAYS ensure WCAG 2.1 AA color contrast (4.5:1 for text)
- ALWAYS use semantic HTML
- ALWAYS include hover/focus states
- ALWAYS prefer Server Components unless interactivity is needed
