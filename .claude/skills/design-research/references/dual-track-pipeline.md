# Dual-Track Design Research Pipeline

The design workflow should run on two tracks that later merge into one implementation direction.

## Track 1: Repository And Code Intake

Goal: understand reusable code, components, blocks, templates, and implementation patterns.

Primary inputs:

- `references/catalogs/awesome-ui-libraries.code-sources.json`
- upstream repository links from that catalog
- local vendors already present in `vendors/`

What to do:

1. Shortlist the best candidate repos or libraries for the current project type
2. Read their docs or repositories
3. Understand how components are structured and how they are meant to be used
4. Identify which pieces can be adapted, recreated, or borrowed conceptually
5. Record:
   - repo URL
   - framework
   - component or block type
   - reuse strategy
   - what must be customized

Output:

- implementation candidates
- library shortlist
- component strategy
- code patterns to borrow

## Track 2: Visual And Flow Intake

Goal: understand how the UI should feel, look, and behave beyond raw code examples.

Primary inputs:

- `references/catalogs/awesome-ui-libraries.visual-sources.json`
- One Page Love
- Landingfolio
- Godly
- Mobbin
- Appshots
- Playwright screenshots
- Brave Search when enabled

What to do:

1. Collect references for layout, hero, rhythm, surfaces, type, motion, and flows
2. Capture screenshots when the source is visual-first
3. Compare multiple examples of the same pattern
4. Record:
   - source URL
   - screenshot if captured
   - what to borrow
   - what to avoid
   - why it fits the product

Output:

- visual board
- flow references
- art direction
- anti-generic rules

## Merge Step

Before implementation, merge both tracks into one plan:

- visual direction
- library direction
- component direction
- screen and flow references
- banned generic patterns

Do not start code generation if one of the two tracks is missing.
