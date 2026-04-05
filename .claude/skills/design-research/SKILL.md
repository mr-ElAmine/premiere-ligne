---
name: design-research
description: Use when the user wants a premium, distinctive, non-generic UI; when they ask for inspiration, references, layout direction, library selection, styleboards, or mention Mobbin, Appshots, One Page Love, Landingfolio, Godly, beautiful websites, "less generic", "not like shadcn", or "not AI-looking". Run this before `fe-design-pipeline` for any non-trivial UI generation task.
---

# Design Research

Turn abstract taste into a concrete visual and implementation direction before code is written.

## Role In The Workflow

For non-trivial UI work:

1. Use `planning-with-files` first
2. Use `design-research` to build a visual research board in `findings.md`
3. Only then use `fe-design-pipeline` to implement

`task_plan.md`, `findings.md`, and `progress.md` are generated session artifacts. They are runtime state, not stable repo documentation.

If `findings.md` does not contain a usable research board, do not go straight into code.

## Core Rules

- Never treat `shadcn`, Radix, or Tailwind blocks as the final visual language
- Use component libraries as implementation primitives, not as the aesthetic itself
- Always capture concrete references before selecting the implementation stack
- Favor curation over volume: 5-8 strong references beat 40 weak ones
- Record both inspirations and anti-patterns

## Research Sources

Read these references when needed:

- `references/dual-track-pipeline.md` for the full two-rail workflow
- `references/source-matrix.md` for which sources to use and why
- `references/style-switching-playbook.md` for switching style families on purpose
- `references/research-board-template.md` for the recommended `findings.md` structure
- `references/mcp-setup.md` for optional image/web search setup
- `references/catalogs/awesome-ui-libraries.code-sources.json` for repo and component intake
- `references/catalogs/awesome-ui-libraries.visual-sources.json` for inspiration, flows, and visual-source intake
- `references/catalogs/awesome-ui-libraries.summary.md` for catalog counts and scope
- `references/catalogs/sections/` for direct access to each upstream table as a separate dataset

The `vendors/awesome-ui-libraries/README.md` file is the upstream raw source. Prefer the generated catalogs first.

If MCP tools are available:

- Use Playwright MCP to capture screenshots of live references
- Use Brave Search MCP for web/image discovery

## Workflow

### Step 0: Refresh catalogs when needed

If `vendors/awesome-ui-libraries/README.md` changed, regenerate the local catalogs:

```bash
python3 .claude/skills/design-research/scripts/build_awesome_ui_catalog.py
```

### Step 1: Define the brief

Write or confirm in `findings.md`:

- product or site type
- target audience
- emotional tone
- visual keywords
- anti-goals

### Step 2: Run the repository and code intake track

Use `references/catalogs/awesome-ui-libraries.code-sources.json` to shortlist:

- component repositories
- block collections
- template repos
- styling tools
- shadcn ecosystem sources

When useful, narrow further with section catalogs:

- `references/catalogs/sections/components.json`
- `references/catalogs/sections/ui_shadcn.json`
- `references/catalogs/sections/ui_libraries.json`
- `references/catalogs/sections/ui_tailwind_css.json`
- `references/catalogs/sections/templates.json`
- `references/catalogs/sections/styling.json`

Then inspect the best candidates and record:

- repo URL
- framework
- reusable patterns
- components or sections worth recreating
- what should be borrowed conceptually versus copied structurally

### Step 3: Run the visual and flow intake track

Select the right combination:

- One Page Love for landing-page composition
- Landingfolio for sections, blocks, and conversion patterns
- Godly for art direction and non-standard layouts
- Mobbin or Appshots for app and product flows
- `references/catalogs/awesome-ui-libraries.visual-sources.json` for the wider source list

When useful, narrow further with section catalogs:

- `references/catalogs/sections/inspiration_websites.json`
- `references/catalogs/sections/ui_designs.json`
- `references/catalogs/sections/templates.json`
- `references/catalogs/sections/collections.json`

### Step 4: Capture references

Collect at minimum:

- 5-8 references total
- 1-2 hero or header references
- 1-2 section rhythm or composition references
- 1 pricing, CTA, or contact reference if relevant
- 1 mobile or app-flow reference if the product has compact states or flows

For each reference, record:

- source
- URL
- what to borrow
- what to avoid

### Step 5: Merge both tracks into one board

Before handoff to code, lock:

- primary visual direction
- typography direction
- palette and surface treatment
- motion rules
- component strategy
- library strategy
- banned generic patterns

The board should include:

- visual-source references
- repository and code-source references
- implementation candidates
- flow references when relevant
- style-family choice

### Step 6: Handoff to build

`fe-design-pipeline` should receive:

- a filled design research board in `findings.md`
- a shortlist of libraries or primitives
- a shortlist of repo-backed component or template candidates
- explicit anti-generic rules

## Output Standard

The output in `findings.md` should make these decisions obvious:

- What should the site feel like?
- Which repositories or codebases should inform the implementation?
- Which references matter most?
- Which patterns are forbidden?
- Which stack should be used to implement the direction without looking templated?

## Non-Negotiables

- No default shadcn look
- No unmodified template sections shipped as final UI
- No generic SaaS hero with a badge, two CTAs, and gradient blur unless references justify it
- No `Inter + rounded-xl + shadow + border + Lucide icon grid` as the default answer
