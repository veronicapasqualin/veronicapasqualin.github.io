#!/usr/bin/env python3
"""Build Markdown copies of every page, plus llms-full.txt.

Run from the repository root after each new static export:
    python3 tools/build_markdown.py

For every page folder/index.html it writes folder.md (the home page becomes
index.md, the English home en.md). It also writes llms-full.txt with every
page in one file. Needs: pip install beautifulsoup4 markdownify
"""
import re
from pathlib import Path

from bs4 import BeautifulSoup
from markdownify import markdownify

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://veronicapasqualin.com"
SKIP = {"404.html"}
DROP_TAGS = ["script", "style", "noscript", "svg", "button", "form", "iframe", "template"]


def page_url(html_path: Path) -> str:
    rel = html_path.relative_to(ROOT).parent.as_posix()
    return SITE + "/" if rel == "." else f"{SITE}/{rel}"


def md_path(html_path: Path) -> Path:
    folder = html_path.parent
    return ROOT / "index.md" if folder == ROOT else folder.with_suffix(".md")


def meta(soup, **attrs):
    tag = soup.find("meta", attrs=attrs)
    return tag.get("content", "").strip() if tag else ""


def convert(html_path: Path) -> str:
    soup = BeautifulSoup(html_path.read_text(encoding="utf-8"), "html.parser")
    title = soup.title.get_text(strip=True) if soup.title else ""
    desc = meta(soup, name="description")
    lang = (soup.html.get("lang") if soup.html else "") or ""
    main = soup.find("main") or soup.body
    for tag in main.find_all(DROP_TAGS):
        tag.decompose()
    # Share links and breadcrumbs add noise for agents.
    for nav in main.find_all("nav"):
        nav.decompose()
    for a in main.find_all("a", href=True):
        href = a["href"]
        if href.startswith("/"):
            a["href"] = SITE + href
        if re.search(r"(linkedin\.com/sharing|twitter\.com/intent|x\.com/intent|wa\.me|api\.whatsapp)", href):
            a.decompose()
    body = markdownify(str(main), heading_style="ATX", bullets="-", strip=["img"])
    body = re.sub(r"^(\s*)- [→•]\s*", r"\1- ", body, flags=re.M)
    body = re.sub(r"^(\s*)(\d+)\. \2\.\s*", r"\1\2. ", body, flags=re.M)
    body = re.sub(r"[ \t]+\n", "\n", body)
    body = re.sub(r"\n{3,}", "\n\n", body).strip()
    has_h1 = re.search(r"^# ", body, flags=re.M)
    head = ["" if has_h1 else f"# {title}", ""]
    front = ["---", f"title: {title}", f"url: {page_url(html_path)}"]
    if lang:
        front.append(f"language: {lang}")
    if desc:
        front.append(f"description: {desc}")
    front += ["---", ""]
    return "\n".join(front + [h for h in head if h] + ["", body, ""]).replace("\n\n\n", "\n\n")


def main():
    pages = sorted(p for p in ROOT.rglob("index.html")
                   if ".git" not in p.parts and "tools" not in p.parts)
    full = ["# Veronica Pasqualin: full site content", "",
            f"> Every page of {SITE} as Markdown, Italian and English versions. "
            "Index of pages: /llms.txt", ""]
    for p in pages:
        if p.name in SKIP:
            continue
        text = convert(p)
        md_path(p).write_text(text, encoding="utf-8")
        full += ["", "---", "", text]
    (ROOT / "llms-full.txt").write_text("\n".join(full).strip() + "\n", encoding="utf-8")
    print(f"{len(pages)} pages converted")


if __name__ == "__main__":
    main()
