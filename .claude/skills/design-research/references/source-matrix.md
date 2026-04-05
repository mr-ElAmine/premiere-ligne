# Design Research Source Matrix

Use this matrix to choose the right source mix instead of browsing randomly.

## Core Sources

### One Page Love

- Best for: landing-page composition, hero structure, CTA rhythm, section ordering
- Use when: the project is marketing-heavy, service-led, or needs stronger conversion blocks
- Do not use alone: strong on composition, weaker on component detail

### Landingfolio

- Best for: sections, pricing blocks, social proof, FAQ, feature grids, SaaS conversion patterns
- Use when: you need concrete block ideas or want to compare multiple versions of the same section
- Risk: can pull the output toward generic SaaS if used without a stronger art-direction source

### Godly

- Best for: art direction, unusual layouts, strong typography, memorable surfaces, visual risk
- Use when: the user explicitly wants something beautiful, premium, editorial, or less generic
- Risk: can over-index on mood and under-index on conversion clarity if used alone

### Mobbin

- Best for: product flows, onboarding, settings, mobile UX, repeated UI states
- Use when: the product behaves like an app, dashboard, account area, or flow-based experience

### Appshots

- Best for: app inspiration, compact UI patterns, product screenshots
- Use when: you need app-like references quickly

## Local Repo Source

### `references/catalogs/awesome-ui-libraries.code-sources.json`

- Best for: structured repo and component intake
- Use when: shortlisting code sources for implementation, recreation, and adaptation
- Includes: components, shadcn ecosystems, templates, styling tools, collections

### `references/catalogs/awesome-ui-libraries.visual-sources.json`

- Best for: structured visual-source intake
- Use when: choosing visual sites, inspiration libraries, flow sources, and prompt/design sites

### `vendors/awesome-ui-libraries/README.md`

- Best for: shortlisting inspiration sites, UI kits, shadcn ecosystems, and template sources
- Use when: choosing the implementation stack or deciding which external sources to inspect
- Important: treat it as the upstream raw source, not as the first file to reason from

## Recommended Mix By Project Type

### Marketing site or landing page

- One Page Love
- Landingfolio
- Godly

### Premium service business

- One Page Love
- Godly
- Landingfolio

### SaaS marketing plus product shell

- Landingfolio
- Mobbin
- Godly

### App or dashboard

- Mobbin
- Appshots
- Landingfolio

## Minimum Reference Set

Capture all of the following before coding:

- hero or opening fold
- navigation or header
- one content-heavy section
- one conversion, pricing, or contact block
- one mobile or compact UI state if relevant
- at least one repo-backed component or template candidate when the task involves implementation

## Anti-Pattern Reminder

If all references come from the same type of source, the design usually collapses into generic output.
