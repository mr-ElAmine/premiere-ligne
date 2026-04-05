#!/usr/bin/env python3
"""Build structured catalogs from vendors/awesome-ui-libraries/README.md."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Iterable


LINK_RE = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")
ANGLE_URL_RE = re.compile(r"<(https?://[^>]+)>")
PLAIN_URL_RE = re.compile(r"https?://\S+")


def normalize_key(value: str) -> str:
    value = value.strip().lower()
    value = value.replace("&", " and ")
    value = re.sub(r"[^a-z0-9]+", "_", value)
    return value.strip("_")


def clean_cell(cell: str) -> str | None:
    value = cell.strip()
    if not value or value == "-":
        return None
    value = LINK_RE.sub(lambda m: m.group(1), value)
    value = ANGLE_URL_RE.sub(lambda m: m.group(1), value)
    return value.strip()


def extract_urls(cell: str) -> list[str]:
    urls: list[str] = []
    urls.extend(match.group(2) for match in LINK_RE.finditer(cell))
    urls.extend(match.group(1) for match in ANGLE_URL_RE.finditer(cell))
    if not urls:
        for match in PLAIN_URL_RE.finditer(cell):
            urls.append(match.group(0).rstrip(").,"))
    deduped: list[str] = []
    for url in urls:
        if url not in deduped:
            deduped.append(url)
    return deduped


def split_row(line: str) -> list[str]:
    stripped = line.strip()
    if stripped.startswith("|"):
        stripped = stripped[1:]
    if stripped.endswith("|"):
        stripped = stripped[:-1]
    return [cell.strip() for cell in stripped.split("|")]


def is_separator_row(line: str) -> bool:
    return all(set(cell.strip()) <= {"-", ":"} for cell in split_row(line))


def iter_tables(lines: list[str]) -> Iterable[list[dict[str, object]]]:
    section: str | None = None
    subsection: str | None = None
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("## "):
            section = line[3:].strip()
            subsection = None
            i += 1
            continue
        if line.startswith("### "):
            subsection = line[4:].strip()
            i += 1
            continue
        if line.strip().startswith("|") and i + 1 < len(lines) and lines[i + 1].strip().startswith("|"):
            headers = split_row(line)
            if is_separator_row(lines[i + 1]):
                i += 2
                rows: list[dict[str, object]] = []
                while i < len(lines) and lines[i].strip().startswith("|"):
                    raw_cells = split_row(lines[i])
                    row: dict[str, object] = {
                        "_section": section,
                        "_subsection": subsection,
                    }
                    for idx, header in enumerate(headers):
                        key = normalize_key(header)
                        cell = raw_cells[idx] if idx < len(raw_cells) else ""
                        cleaned = clean_cell(cell)
                        urls = extract_urls(cell)
                        row[key] = cleaned
                        if urls:
                            if len(urls) == 1:
                                row[f"{key}_url"] = urls[0]
                            else:
                                row[f"{key}_urls"] = urls
                    rows.append(row)
                    i += 1
                yield rows
                continue
        i += 1


def iter_bullets(lines: list[str]) -> Iterable[dict[str, object]]:
    section: str | None = None
    subsection: str | None = None
    for line in lines:
        if line.startswith("## "):
            section = line[3:].strip()
            subsection = None
            continue
        if line.startswith("### "):
            subsection = line[4:].strip()
            continue
        if line.startswith("- ["):
            match = LINK_RE.search(line)
            if not match:
                continue
            yield {
                "_section": section,
                "_subsection": subsection,
                "name": match.group(1),
                "website_url": match.group(2),
            }


def is_code_source(entry: dict[str, object]) -> bool:
    return entry.get("_section") in {
        "Components",
        "UI Tailwind CSS",
        "UI Shadcn",
        "UI Libraries",
        "Collections",
        "Templates",
        "Styling",
    }


def is_visual_source(entry: dict[str, object]) -> bool:
    return entry.get("_section") in {
        "Inspiration websites",
        "Collections",
        "Templates",
        "UI Designs",
        "AI UI & Website Prompts",
    }


def write_json(path: Path, payload: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=True) + "\n", encoding="utf-8")


def write_section_catalogs(outdir: Path, all_entries: list[dict[str, object]]) -> list[str]:
    section_dir = outdir / "sections"
    section_dir.mkdir(parents=True, exist_ok=True)
    grouped: dict[str, list[dict[str, object]]] = {}
    for entry in all_entries:
        section = str(entry.get("_section") or "unknown")
        key = normalize_key(section)
        grouped.setdefault(key, []).append(entry)

    generated: list[str] = []
    for key, entries in sorted(grouped.items()):
        filename = f"{key}.json"
        write_json(section_dir / filename, entries)
        generated.append(f"sections/{filename}")
    return generated


def build_summary(all_entries: list[dict[str, object]], code_sources: list[dict[str, object]], visual_sources: list[dict[str, object]]) -> str:
    counts: dict[str, int] = {}
    for entry in all_entries:
        section = str(entry.get("_section") or "Unknown")
        counts[section] = counts.get(section, 0) + 1

    lines = [
        "# Awesome UI Libraries Catalog Summary",
        "",
        "Generated from `vendors/awesome-ui-libraries/README.md`.",
        "",
        "## Section Counts",
        "",
    ]
    for section, count in sorted(counts.items()):
        lines.append(f"- {section}: {count}")
    lines.extend(
        [
            "",
            "## Split Catalogs",
            "",
            f"- Code sources: {len(code_sources)}",
            f"- Visual sources: {len(visual_sources)}",
            "",
            "## Usage",
            "",
            "- `code-sources.json` powers repo reading, component selection, and implementation reuse.",
            "- `visual-sources.json` powers screenshots, styleboards, and flow/reference capture.",
            "- `sections/*.json` gives direct access to each table from the upstream README.",
        ]
    )
    return "\n".join(lines) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--readme", default="vendors/awesome-ui-libraries/README.md")
    parser.add_argument("--outdir", default=".claude/skills/design-research/references/catalogs")
    args = parser.parse_args()

    readme_path = Path(args.readme)
    outdir = Path(args.outdir)

    lines = readme_path.read_text(encoding="utf-8").splitlines()
    all_entries: list[dict[str, object]] = []
    for rows in iter_tables(lines):
        all_entries.extend(rows)
    all_entries.extend(iter_bullets(lines))

    code_sources = [entry for entry in all_entries if is_code_source(entry)]
    visual_sources = [entry for entry in all_entries if is_visual_source(entry)]
    section_catalogs = write_section_catalogs(outdir, all_entries)

    metadata = {
        "source": str(readme_path),
        "counts": {
            "all_entries": len(all_entries),
            "code_sources": len(code_sources),
            "visual_sources": len(visual_sources),
        },
        "generated": [
            "awesome-ui-libraries.metadata.json",
            "awesome-ui-libraries.all.json",
            "awesome-ui-libraries.code-sources.json",
            "awesome-ui-libraries.visual-sources.json",
            "awesome-ui-libraries.summary.md",
        ]
        + section_catalogs,
    }

    write_json(outdir / "awesome-ui-libraries.metadata.json", metadata)
    write_json(outdir / "awesome-ui-libraries.all.json", all_entries)
    write_json(outdir / "awesome-ui-libraries.code-sources.json", code_sources)
    write_json(outdir / "awesome-ui-libraries.visual-sources.json", visual_sources)
    (outdir / "awesome-ui-libraries.summary.md").write_text(
        build_summary(all_entries, code_sources, visual_sources),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
