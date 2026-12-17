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
    (BACKEND / "PLAN.md", DOCS / "plan.html", "Platform plan"),
    (DOCS / "business-development" / "business-development.md", DOCS / "business-development.html", "Business development"),
    (DOCS / "agentic-development" / "agentic-development.md", DOCS / "agentic-development.html", "Agentic development"),
    (DOCS / "recurring-revenue" / "recurring-revenue.md", DOCS / "recurring-revenue.html", "Recurring revenue strategy"),
]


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


def main() -> None:
    for src, out, title in SOURCES:
        html = markdown.markdown(
            src.read_text(encoding="utf-8"),
            extensions=["tables", "fenced_code", "sane_lists", "toc", "md_in_html"],
        )
        rel = src.relative_to(BACKEND.parent).as_posix()
        out.write_text(TEMPLATE.format(title=title, src=rel, body=html), encoding="utf-8")
        print(f"wrote {out.relative_to(BACKEND.parent).as_posix()}")


if __name__ == "__main__":
    main()
