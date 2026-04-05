Run the full front-end design pipeline to build a production-quality application.

This command is **planning-first**. Use `planning-with-files` as the default orchestrator for any non-trivial generation task, then use `design-research` before `fe-design-pipeline`.

Required flow:

1. **Restore or initialize planning state first**
   - If `task_plan.md`, `findings.md`, or `progress.md` exist, read them and continue the active session.
   - If they do not exist, create them in the project root via the `planning-with-files` workflow.
   - Treat them as generated session artifacts, not as canonical repo docs.
2. **Capture the build brief in the plan**
   - Goal, target audience, constraints, pages, design direction, and success criteria.
   - Add explicit phases for Discovery, Design Research, Design System, Code Generation, Visual Review, and Iteration.
3. **Run `design-research` before code generation**
   - Build a merged design research board in `findings.md`
   - Run both the repo/code-intake track and the visual/flow-intake track
   - Capture 5-8 references and anti-generic rules
   - Decide library strategy and repo-backed implementation candidates before implementation
4. **Only then run `fe-design-pipeline`**
   - Keep `.fe-pipeline.json` as pipeline config, not as the main planning layer.
5. **Update planning files throughout execution**
   - `findings.md` for research, references, and discoveries.
   - `progress.md` for actions taken, iterations, and validation results.
   - `task_plan.md` for current phase and completion state.

Use the `fe-design-pipeline` skill to execute the 5-phase build pipeline:

1. **Discovery** - Parse my requirements, read the active research board, create `.fe-pipeline.json`
2. **Design System** - Select best UI library + generate design tokens + Tailwind theme
3. **Code Generation** - Scaffold Next.js app with Supabase, generate all pages and components
4. **Visual Review** - Use Playwright MCP to screenshot at 3 breakpoints, analyze and score
5. **Iteration** - Fix issues found, loop until score >= 8 or max 3 iterations

Consult the aggregated skills in `vendors/` for design intelligence:
- `vendors/awesome-ui-libraries/README.md` for the upstream raw UI catalog
- `vendors/ui-ux-pro-max-skill/` for industry-specific rules
- `vendors/platform-design-skills/` for Apple HIG / Material / WCAG
- `vendors/ui-skills/` for polish patterns
- `vendors/cursor-designer/` for UX/UI/IA patterns

The user's request follows: $ARGUMENTS
