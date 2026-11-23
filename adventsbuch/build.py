"""Setzt out/index.html aus src/ zusammen.

    python3 build.py               nur out/index.html
    python3 build.py <vorschau>    zusätzlich eine lokale Vorschau in <vorschau>/ (new0.html als Lea, new1.html als Besitzer)
"""
import json, pathlib, shutil, subprocess, sys
B = pathlib.Path(__file__).resolve().parent
heart = json.load(open(B/"gen"/"heart.json"))["svg"]
head = (B/"src"/"head.html").read_text()
parts = [(B/"src"/n).read_text() for n in ("content.js", "art.js")]
logic = (B/"src"/"logic.js").read_text().replace("/*@@HEART@@*/", "const HEART_SVG=" + json.dumps(heart, ensure_ascii=False) + ";")
page = head + "\n<script>\n" + "\n".join(parts) + "\n" + logic + "</script>\n"
out = B/"out"; out.mkdir(exist_ok=True)
(out/"index.html").write_text(page)
if len(sys.argv) > 1:
    site = pathlib.Path(sys.argv[1]); (site/"img").mkdir(parents=True, exist_ok=True)
    for f in (out/"img").iterdir(): shutil.copy(f, site/"img"/f.name)
    for owner in ("0", "1"):
        subprocess.run([sys.executable, str(B/"build_preview.py"), str(out/"index.html"), str(site/f"new{owner}.html"), owner], check=True)
print("built", len(page), "bytes")
