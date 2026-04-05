# Style Switching With Different UI Sources

Yes, the tables from `awesome-ui-libraries` are useful because they let the agent switch style systems on purpose instead of repeating one default look.

## Why The Tables Matter

Each section implies a different kind of decision:

- `Inspiration websites`: visual taste, rhythm, layout, motion, direction
- `Components`: niche component repos and reusable patterns
- `UI Tailwind CSS`: pre-built Tailwind-heavy systems
- `UI Shadcn`: shadcn ecosystems, blocks, kits, and variants
- `UI Libraries`: full design systems and primitive libraries
- `Templates`: repo-backed starters and layouts
- `Styling`: theming and token tools
- `Collections`: discovery hubs for further exploration

If the agent only sees one family, it will repeat the same answers.
If it sees the full family tree, it can intentionally switch style and implementation strategy.

## Recommended Decision Order

1. Pick the visual direction from inspiration and flow sources
2. Pick the implementation family from code-source catalogs
3. Pick one or two candidate repos to inspect
4. Recreate the right ideas with custom tokens and layout rhythm
5. Avoid shipping the raw stock look of the chosen library

## Typical Style Switches

### When you want bold marketing

- Visual sources:
  - `sections/inspiration_websites.json`
  - `sections/ui_designs.json`
- Code sources:
  - `sections/components.json`
  - `sections/ui_tailwind_css.json`
  - `sections/templates.json`

### When you want app or dashboard quality

- Visual sources:
  - `sections/inspiration_websites.json`
  - `awesome-ui-libraries.visual-sources.json`
- Code sources:
  - `sections/ui_shadcn.json`
  - `sections/ui_libraries.json`
  - `sections/templates.json`

### When you want less generic than shadcn

- Use `ui_shadcn.json` only as one option among many
- Compare it against:
  - `ui_libraries.json`
  - `components.json`
  - `templates.json`
- Force at least one non-shadcn reference repo into the shortlist

## Practical Rule

For every serious UI task, the agent should select:

- 2-3 visual references
- 2-3 repo-backed implementation candidates
- 1 preferred stack
- 1 explicit list of generic patterns to avoid
