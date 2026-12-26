"""Copy the shared header and footer into static pages without touching page content."""
import re
from datetime import date
from pathlib import Path
from textwrap import indent

ROOT = Path(__file__).resolve().parent
COMPONENTS = ROOT / "components"


def template(name):
    return (COMPONENTS / f"{name}.html").read_text(encoding="utf-8").strip()


def replace_block(html, tag, markup):
    # Require one complete element so an incomplete page cannot lose its body.
    pattern = rf"^ *<{tag}\b.*?</{tag}>"
    if len(re.findall(pattern, html, re.S | re.M)) != 1:
        raise ValueError(f"Expected one complete {tag}")
    return re.sub(pattern, lambda _: indent(markup, "    "), html, flags=re.S | re.M)


def main():
    header = template("header")
    footer = template("footer").replace("YEAR_PLACEHOLDER", str(date.today().year))
    updates = {}
    for page in ROOT.glob("*.html"):
        original = page.read_text(encoding="utf-8")
        parent = re.search(r'<main\b[^>]*\bdata-nav-parent="([^"]+)"', original)
        active_page = parent.group(1) if parent else page.name
        marker = f'data-page="{active_page}"'
        if header.count(marker) != 1:
            raise ValueError(f"Check the navigation entry for {page.name}")
        current = header.replace(marker, marker + (' class="active"' if parent else ' class="active" aria-current="page"'))
        html = replace_block(original, "header", current)
        html = replace_block(html, "footer", footer)
        if html != original:
            updates[page] = html

    # Validate every page before writing any updates.
    for page, html in updates.items():
        page.write_text(html, encoding="utf-8")
    print(f"Updated {len(updates)} pages.")


if __name__ == "__main__":
    main()
