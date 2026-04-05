Visually review the current state of the application using Playwright MCP.

This command is **planning-first**. Use `planning-with-files` to restore or create the active review plan before invoking `fe-visual-review`.

Required flow:
1. Read or initialize `task_plan.md`, `findings.md`, and `progress.md`
   - Treat them as generated session artifacts, not stable repo files to curate by hand
2. Define the review scope in the plan
   - URLs/pages to review
   - breakpoints
   - review criteria
   - pass/fail threshold
   - target references and anti-goals from `findings.md` when available
3. Use `fe-visual-review` as the execution worker
4. Save all findings back into planning files
   - `reviews/review-{N}.json` remains the review artifact
   - `findings.md` stores key design issues, recurring patterns, and gaps versus the research board
   - `progress.md` logs what was reviewed and what needs follow-up

Use the `fe-visual-review` skill to:
1. Navigate to the running dev server (default: http://localhost:3000)
2. Take screenshots at desktop (1280x720), tablet (768x1024), and mobile (375x812)
3. Analyze typography, colors, layout, responsiveness, components, and polish
4. Score each category 0-10
5. List issues by severity (critical, important, minor)
6. Save the review report to `reviews/review-{N}.json`

If the dev server is not running, start it first with `pnpm dev`, and log that in `progress.md`.

Review scope: $ARGUMENTS
