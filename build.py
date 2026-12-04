"""Inline src/ into standalone pages.

Local build (no arguments), into the folder above this one:
  «Englishmanjaro.html» — the student map;
  «Englishmanjaro — преподаватель.html» — all camps open, for the teacher's demos (never send to students);
  «Маскот на выбор.html» — mascot preview;
  site/index.html — a copy of the student map for hosting.

Site build (used by GitHub Actions): python3 build.py --site _site
  writes only the student map, as _site/index.html. The teacher build is never published.
"""
import argparse
import pathlib
import re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
LOCAL_PAGES = [
    ("index.html", "Englishmanjaro.html", False),
    ("index.html", "Englishmanjaro — преподаватель.html", True),
    ("mascots-page.html", "Маскот на выбор.html", False),
]


def render(src, teacher):
    def inc(m):
        if m.group(1) == "mode.js":
            return f"const TEACHER = {'true' if teacher else 'false'};"
        return (SRC / m.group(1)).read_text(encoding="utf-8")
    html = (SRC / src).read_text(encoding="utf-8")
    return re.sub(r"/\*@include (\S+)\*/", inc, html)


def write(path, html):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html, encoding="utf-8")
    print("built", path)


parser = argparse.ArgumentParser()
parser.add_argument("--site", help="build only the student page into this folder, as index.html")
args = parser.parse_args()

if args.site:
    write(pathlib.Path(args.site) / "index.html", render("index.html", False))
else:
    for src, out, teacher in LOCAL_PAGES:
        html = render(src, teacher)
        write(ROOT.parent / out, html)
        if out == "Englishmanjaro.html":
            write(ROOT.parent / "site" / "index.html", html)
