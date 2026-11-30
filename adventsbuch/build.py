import json, pathlib, shutil, subprocess, sys
B = pathlib.Path(__file__).resolve().parent
W = B.parent
heart = json.load(open(B/"gen"/"heart.json"))["svg"]
head = (B/"src"/"head.html").read_text()
content = (B/"src"/"content.js").read_text()
kap = sorted(int(f.stem) for f in (B/"out"/"img"/"kap").glob("*.webp") if f.stem.isdigit())
logic = (B/"src"/"logic.js").read_text().replace("/*@@HEART@@*/", "const HEART_SVG=" + json.dumps(heart, ensure_ascii=False) + ";")
logic = logic.replace("/*@@KAPBILD@@*/", "const KAPBILD=" + json.dumps(kap) + ";")
page = head + "\n<script>\n" + content + "\n" + logic + "</script>\n"
out = B/"out"; out.mkdir(exist_ok=True)
(out/"index.html").write_text(page)
# assets for publishing
img = out/"img"; img.mkdir(exist_ok=True)
site = W/"site"
if (site/"gen").is_dir():
    for n in ["cover", "endpaper", "paper", "paper-age", "leather", "felt", "seal", "ribbon", "leaf"]:
        shutil.copy(site/"gen"/f"{n}.webp", img/f"{n}.webp")
# local preview copies
site.mkdir(exist_ok=True)
shutil.copytree(img, site/"img", dirs_exist_ok=True)
for owner in ("0", "1"):
    subprocess.run([sys.executable, str(B/"build_preview.py"), str(out/"index.html"), str(site/f"new{owner}.html"), owner], check=True)
print("built", len(page), "bytes; Kapitelbilder:", kap)
