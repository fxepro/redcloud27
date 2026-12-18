"""Render the backend's Markdown docs to styled HTML pages for the docs index.

Usage (from anywhere):  python backend/docs/build.py
Needs: pip install markdown

Add a new Markdown doc to SOURCES, then list its HTML page in index.html (GROUPS).
"""
import re
from pathlib import Path

import markdown


DOCS = Path(__file__).resolve().parent
BACKEND = DOCS.parent

# (source markdown, output html, page title)
SOURCES = [
    (BACKEND / "DEVELOPMENT.md", DOCS / "development.html", "Development"),
    (BACKEND / "PLAN.md", DOCS / "plan.html", "Platform plan"),
    (BACKEND / "SUBSCRIPTION-PLATFORM.md", DOCS / "subscription-platform.html", "Subscription platform"),
    (BACKEND.parent / "frontend" / "FRONTEND.md", DOCS / "frontend.html", "Frontend"),
    (DOCS / "business-development" / "business-development.md", DOCS / "business-development.html", "Business development"),
    (DOCS / "agentic-development" / "agentic-development.md", DOCS / "agentic-development.html", "Agentic development"),
    (DOCS / "recurring-revenue" / "recurring-revenue.md", DOCS / "recurring-revenue.html", "Recurring revenue strategy"),
]


# Pages shown at full width (wide tables); the tracker is always wide.
WIDE = {"subscription-platform.html"}

TEMPLATE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Redcloud Platform docs</title>
<style>
  :root {{ --text:#0f172a; --muted:#64748b; --line:#e2e8f0; --bg:#fff; --soft:#f1f5f9; --navy:#1d3557; --brand:#dc2836; --link:#457b9d; }}
  * {{ box-sizing:border-box; }}
  body {{ margin:0; background:var(--bg); color:var(--text); font:15px/1.65 Inter, system-ui, -apple-system, "Segoe UI", sans-serif; }}
  article {{ max-width:960px; margin:0 auto; padding:40px 32px 80px; }}
  .src {{ font-size:12px; color:var(--muted); margin-bottom:24px; }}
  h1, h2, h3 {{ color:var(--navy); letter-spacing:-0.02em; line-height:1.25; }}
  h1 {{ font-size:32px; margin:0 0 12px; }}
  h2 {{ font-size:23px; margin:44px 0 12px; padding-top:20px; border-top:1px solid var(--line); }}
  h3 {{ font-size:18px; margin:30px 0 8px; }}
  a {{ color:var(--link); }}
  code {{ font:13px/1.4 ui-monospace, "Cascadia Code", Consolas, monospace; background:var(--soft); padding:2px 5px; border-radius:4px; }}
  pre {{ background:#0f172a; color:#e2e8f0; padding:16px 18px; border-radius:10px; overflow-x:auto; }}
  pre code {{ background:none; padding:0; color:inherit; }}
  table {{ width:100%; border-collapse:collapse; margin:14px 0 20px; font-size:14px; }}
  th, td {{ text-align:left; vertical-align:top; padding:9px 12px; border-bottom:1px solid var(--line); }}
  th {{ background:var(--soft); color:var(--navy); font-weight:600; }}
  blockquote {{ margin:16px 0; padding:8px 16px; border-left:3px solid var(--brand); background:#fdecee; }}
  hr {{ border:0; border-top:1px solid var(--line); margin:32px 0; }}
  li {{ margin:3px 0; }}
  figure.fig {{ margin:18px 0 26px; border:1px solid var(--line); border-radius:12px; padding:12px; background:#fcfdfe; overflow-x:auto; }}
  figure.fig svg {{ display:block; width:100%; min-width:760px; height:auto; }}
  figure.fig img {{ display:block; max-width:100%; max-height:1100px; margin:0 auto; }}
  figure.ref img {{ max-height:460px; }}
  figure.wide img {{ max-width:none; max-height:none; height:420px; width:auto; margin:0; }}
  .example {{ position:relative; margin:22px 0 26px; padding:22px 22px 8px; border:1px solid #bcd3e0; border-left:4px solid var(--link); border-radius:12px; background:#f5f9fc; }}
  .example table {{ background:#fff; }}
  .example h4 {{ color:var(--navy); margin:20px 0 6px; }}
  .example-tag {{ position:absolute; top:-11px; left:16px; background:var(--link); color:#fff; font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; padding:2px 9px; border-radius:999px; }}
  article.wide {{ max-width:1500px; }}
  td.prog {{ white-space:nowrap; width:190px; }}
  .pct {{ font-size:13px; font-weight:600; color:var(--navy); }}
  .bar {{ display:inline-block; width:120px; height:8px; border-radius:4px; background:var(--soft); vertical-align:middle; margin-right:8px; overflow:hidden; }}
  .bar i {{ display:block; height:100%; background:#16a34a; }}
  figcaption {{ font-size:13px; color:var(--muted); margin-top:8px; }}
</style>
</head>
<body>
<article>
<div class="src">Generated from <code>{src}</code> — edit the Markdown, then run <code>python backend/docs/build.py</code>.</div>
{body}
</article>
</body>
</html>
"""


SUMMARY_MARKER = "<!-- status-summary -->"
PCT = re.compile(r"^(\d{1,3})%$")


def bar(pct: int) -> str:
    return f'<span class="bar"><i style="width:{pct}%"></i></span><b class="pct">{pct}%</b>'


def status_summary(text: str) -> str:
    """Average the Progress column (last cell, e.g. 40%) of the features under each Phase / Later heading."""
    rows, section = [], None
    for line in text.splitlines():
        if line.startswith("## "):
            name = line[3:].strip()
            section = name if name.startswith(("Phase", "Later")) else None
            if section:
                rows.append([section, []])
        elif section and line.startswith("|"):
            m = PCT.match(line.strip().strip("|").split("|")[-1].strip())
            if m:
                rows[-1][1].append(int(m.group(1)))
    out = ["| Phase | Features | Progress |", "|---|---|---|"]
    every = []
    for name, vals in rows:
        every += vals
        pct = round(sum(vals) / len(vals)) if vals else 0
        anchor = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
        out.append(f"| [{name}](#{anchor}) | {len(vals)} | {bar(pct)} |")
    total = round(sum(every) / len(every)) if every else 0
    out.append(f"| **Overall** | **{len(every)}** | {bar(total)} |")
    return "\n".join(out)


def progress_bars(html: str) -> str:
    return re.sub(r"<td>(\d{1,3})%</td>", lambda m: f'<td class="prog">{bar(int(m.group(1)))}</td>', html)


def main() -> None:
    for src, out, title in SOURCES:
        text = src.read_text(encoding="utf-8")
        if SUMMARY_MARKER in text:
            text = text.replace(SUMMARY_MARKER, status_summary(text))
        html = markdown.markdown(
            text,
            extensions=["tables", "fenced_code", "sane_lists", "toc", "md_in_html"],
        )
        tracker = SUMMARY_MARKER in src.read_text(encoding="utf-8")
        if tracker:
            html = progress_bars(html)
        rel = src.relative_to(BACKEND.parent).as_posix()
        page = TEMPLATE.format(title=title, src=rel, body=html)
        if tracker or out.name in WIDE:
            page = page.replace("<article>", '<article class="wide">', 1)
        out.write_text(page, encoding="utf-8")
        print(f"wrote {out.relative_to(BACKEND.parent).as_posix()}")


if __name__ == "__main__":
    main()
