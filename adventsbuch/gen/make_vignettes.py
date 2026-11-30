# Kapitelbilder aus Drive (Projekte/Adventskalender/Bilder/<n>.png, schwarze Tusche auf Transparenz)
# -> out/img/kap/<n>.webp, in Tintenfarbe des Buchs eingefärbt.
# Aufruf: python3 gen/make_vignettes.py <ordner-mit-pngs>
import sys, pathlib
from PIL import Image
B = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1]); dst = B/"out"/"img"/"kap"; dst.mkdir(parents=True, exist_ok=True)
INK = (46, 33, 24)  # --ink
for f in sorted(src.glob("*.png")):
    if not f.stem.isdigit(): continue
    im = Image.open(f).convert("RGBA")
    a = im.getchannel("A")
    bb = a.getbbox(); a = a.crop(bb)
    w = 900; h = round(a.height * w / a.width)
    a = a.resize((w, h), Image.LANCZOS)
    out = Image.new("RGBA", a.size, INK + (0,)); out.putalpha(a.point(lambda v: v * 0.92))
    out.save(dst/f"{int(f.stem)}.webp", "WEBP", quality=88, method=6)
    print(f.name, "->", dst/f"{int(f.stem)}.webp", out.size)
