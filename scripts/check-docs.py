#!/usr/bin/env python3
"""Verify docs links, cross-links, reference coverage, and URL list."""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOC_FILES = [
    ROOT / "README.md",
    ROOT / "GLOSSARY.md",
    ROOT / "docs" / "quick-start.md",
    ROOT / "docs" / "learn.md",
    ROOT / "docs" / "guides.md",
    ROOT / "docs" / "reference.md",
]

HEADING_RE = re.compile(r"^(#{1,6})\s+(.+?)(?:\s+\{#([^}]+)\})?\s*$")
LINK_RE = re.compile(r"\[[^\]]+\]\(([^)]+)\)")


def slugify(text: str) -> str:
    text = re.sub(r"`([^`]+)`", r"\1", text).strip().lower()
    text = re.sub(r"[^\w\s-]", "", text)
    return re.sub(r"\s+", "-", text)


def collect_anchors(path: pathlib.Path) -> set[str]:
    anchors: set[str] = set()
    in_fence = False
    for line in path.read_text().splitlines():
        if line.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = HEADING_RE.match(line)
        if not m:
            continue
        title, explicit = m.group(2), m.group(3)
        anchors.add(explicit or slugify(title))
        anchors.add(slugify(title))
    return anchors


def check_links(anchors_by_file: dict[pathlib.Path, set[str]]) -> list[str]:
    errors: list[str] = []
    for path in DOC_FILES:
        for lineno, line in enumerate(path.read_text().splitlines(), 1):
            for match in LINK_RE.finditer(line):
                target = match.group(1)
                if target.startswith(("http://", "https://", "mailto:")):
                    continue
                file_part, _, frag = target.partition("#")
                resolved = (path.parent / file_part).resolve() if file_part else path
                if not resolved.exists():
                    errors.append(f"{path.relative_to(ROOT)}:{lineno}: missing target {target}")
                    continue
                if frag and resolved in anchors_by_file and frag not in anchors_by_file[resolved]:
                    errors.append(
                        f"{path.relative_to(ROOT)}:{lineno}: missing anchor #{frag} in {resolved.relative_to(ROOT)}"
                    )
    return errors


def check_reference_to_learn() -> list[str]:
    ref_path = ROOT / "docs" / "reference.md"
    errors: list[str] = []
    current_entry: str | None = None
    has_learn_link = False
    for line in ref_path.read_text().splitlines():
        m = HEADING_RE.match(line)
        if m and len(m.group(1)) == 3:
            if current_entry and not has_learn_link:
                errors.append(f"docs/reference.md: entry '{current_entry}' has no link to learn.md")
            current_entry = m.group(2)
            has_learn_link = False
        elif current_entry and "learn.md#" in line:
            has_learn_link = True
    if current_entry and not has_learn_link:
        errors.append(f"docs/reference.md: entry '{current_entry}' has no link to learn.md")
    return errors


def write_url_list(anchors_by_file: dict[pathlib.Path, set[str]]) -> None:
    urls: list[str] = []
    for path in DOC_FILES:
        rel = path.relative_to(ROOT).as_posix()
        urls.append(rel)
        in_fence = False
        for line in path.read_text().splitlines():
            if line.startswith("```"):
                in_fence = not in_fence
                continue
            if in_fence:
                continue
            m = HEADING_RE.match(line)
            if m:
                anchor = m.group(3) or slugify(m.group(2))
                urls.append(f"{rel}#{anchor}")
    (ROOT / "docs" / "urls.txt").write_text("\n".join(urls) + "\n")


STALE_RE = re.compile(r"t128n-slides\.(js|css)|slides-template")


def check_stale_names() -> list[str]:
    errors: list[str] = []
    for path in DOC_FILES:
        for lineno, line in enumerate(path.read_text().splitlines(), 1):
            m = STALE_RE.search(line)
            if m:
                errors.append(f"{path.relative_to(ROOT)}:{lineno}: stale reference '{m.group(0)}'")
    return errors


def main() -> int:
    anchors_by_file = {p: collect_anchors(p) for p in DOC_FILES}
    errors = check_links(anchors_by_file) + check_reference_to_learn() + check_stale_names()
    if errors:
        for err in errors:
            print(err, file=sys.stderr)
        return 1
    write_url_list(anchors_by_file)
    print(f"OK: checked {len(DOC_FILES)} doc files, updated docs/urls.txt")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
