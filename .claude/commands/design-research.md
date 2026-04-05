Build a visual research board before writing or regenerating UI code.

This command is **planning-first**. Use `planning-with-files` to restore or initialize `task_plan.md`, `findings.md`, and `progress.md`, then use `design-research` as the execution worker.

Important:
- `task_plan.md`, `findings.md`, and `progress.md` are generated session artifacts.
- They are runtime state, not canonical repo documentation.

Required flow:

1. Read or initialize `task_plan.md`, `findings.md`, and `progress.md`
2. Define the visual brief
   - audience
   - tone
   - visual keywords
   - anti-goals
3. Run the repo and code-intake track
   - use `references/catalogs/awesome-ui-libraries.code-sources.json`
   - shortlist repos, component systems, templates, and reusable blocks
4. Run the visual and flow-intake track
   - use `references/catalogs/awesome-ui-libraries.visual-sources.json`
   - One Page Love
   - Landingfolio
   - Godly
   - Mobbin or Appshots when product flows matter
   - MCP-based screenshot and image capture when available
5. Save the merged research board to `findings.md`
6. Log the selected direction and handoff notes in `progress.md`
7. Only then hand off to `fe-design-pipeline` for implementation

Minimum output:
- 5-8 references
- 1 chosen visual direction
- 1 library strategy
- 1 repo-backed implementation shortlist
- explicit anti-generic rules

Research brief: $ARGUMENTS
