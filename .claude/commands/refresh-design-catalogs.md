Refresh the structured local catalogs used by `design-research`.

Use this when:
- `vendors/awesome-ui-libraries/README.md` changed
- the vendor was re-synced
- you want to rebuild the code-source and visual-source catalogs

Run:

```bash
python3 .claude/skills/design-research/scripts/build_awesome_ui_catalog.py
```

Expected outputs:
- `.claude/skills/design-research/references/catalogs/awesome-ui-libraries.all.json`
- `.claude/skills/design-research/references/catalogs/awesome-ui-libraries.code-sources.json`
- `.claude/skills/design-research/references/catalogs/awesome-ui-libraries.visual-sources.json`
- `.claude/skills/design-research/references/catalogs/awesome-ui-libraries.summary.md`

After refresh:
1. Use `design-research`
2. Run both the repo/code-intake and visual/flow-intake tracks
3. Hand off the merged board to `fe-design-pipeline`
