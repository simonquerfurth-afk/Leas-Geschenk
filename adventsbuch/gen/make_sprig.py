"""Tannenzweig mit zwei Beeren als Deko neben dem geschlossenen Buch (ersetzt das Herbstblatt).
   python3 make_sprig.py <ziel.webp>   – 360 x 360 mit Alpha, gleiche Licht- und Schattenführung wie die übrigen Requisiten."""
import numpy as np, sys
from PIL import Image, ImageDraw
from tex import *
OUT = sys.argv[1]
L, SS = 360, 4
rng = np.random.default_rng(12)
Hn = Image.new('L', (L*SS, L*SS), 0); dh = ImageDraw.Draw(Hn)        # Höhe (Nadelrücken)
M = Image.new('L', (L*SS, L*SS), 0); dm = ImageDraw.Draw(M)          # Form
A = Image.new('RGB', (L*SS, L*SS), (0, 0, 0)); da = ImageDraw.Draw(A)  # Grundfarbe (sRGB)

def bez(p0, p1, p2, n):
    t = np.linspace(0, 1, n)[:, None]
    return (1-t)**2*np.array(p0) + 2*(1-t)*t*np.array(p1) + t**2*np.array(p2)

def needle(x, y, ang, length, w, col):
    ca, sa = np.cos(ang), np.sin(ang)
    P = lambda u, v: ((x + ca*u - sa*v)*SS, (y + sa*u + ca*v)*SS)
    outline = [P(0, -w/2), P(length*0.85, -w*0.35), P(length, 0), P(length*0.85, w*0.35), P(0, w/2)]
    dm.polygon(outline, fill=255); dh.polygon(outline, fill=110); da.polygon(outline, fill=col)
    dh.line([P(0, 0), P(length*0.92, 0)], fill=255, width=max(1, int(w*0.45*SS)))

def branch(p0, p1, p2, n, nl, side_bias=0.0):
    pts = bez(p0, p1, p2, n)
    # Zweig selbst
    for i in range(len(pts)-1):
        dm.line([tuple(pts[i]*SS), tuple(pts[i+1]*SS)], fill=255, width=int(3.2*SS))
        da.line([tuple(pts[i]*SS), tuple(pts[i+1]*SS)], fill=(92, 62, 38), width=int(3.2*SS))
        dh.line([tuple(pts[i]*SS), tuple(pts[i+1]*SS)], fill=150, width=int(2.4*SS))
    # Nadeln: von hinten (Ansatz) nach vorn (Spitze), beidseitig, nach vorn geneigt
    for i in range(2, len(pts)-1):
        x, y = pts[i]; dx, dy = pts[i+1]-pts[i-1]; a = np.arctan2(dy, dx)
        t = i/len(pts)
        for s in (-1, 1):
            for k in range(2):
                ang = a + s*np.radians(48 + 14*rng.random() + 10*k) + side_bias
                ln = nl*(1.0 - 0.35*t)*(0.85 + 0.3*rng.random())
                g = rng.random()
                col = tuple(int(c) for c in np.array([34, 74, 46])*(0.75+0.5*g) + np.array([0, 10, 8])*rng.random())
                needle(x + rng.normal(0, .6), y + rng.normal(0, .6), ang, ln, 2.6 + 0.6*rng.random(), col)

branch((70, 300), (150, 210), (300, 80), 110, 30)
branch((150, 215), (190, 230), (250, 236), 46, 22, side_bias=0.05)
branch((118, 250), (100, 190), (118, 130), 40, 20)

def down(im): return np.asarray(im.resize((L, L), Image.LANCZOS)).astype(np.float32)/255
shape = down(M); hgt = down(Hn); alb = srgb2lin(down(A))
yy, xx = np.mgrid[0:L, 0:L].astype(np.float32)
# zwei Beeren am Ansatz
berries = np.zeros((L, L), np.float32); bh = np.zeros((L, L), np.float32)
for (bx, by, br) in [(96, 268, 11), (116, 282, 9.5)]:
    d = np.hypot(xx-bx, yy-by)
    m = smoothstep(br+0.8, br-0.8, d)
    berries = np.maximum(berries, m); bh = np.maximum(bh, np.sqrt(np.clip(1-(d/br)**2, 0, 1))*br*0.5)
Hh = 2.2*gaussian_filter(hgt, 0.8) + 0.25*gaussian_filter(spectral(L, L, 2.6, seed=5), 1.0)
Hh = Hh*(1-berries) + bh*berries
nx, ny, nz = normals(Hh, 1.2)
ndl, ndh = lighting(nx, ny, nz)
alb = lerp(alb, hexc('9a1f2c')[None, None, :]*(0.9+0.2*sig(spectral(L, L, 2.0, seed=7)))[..., None], berries[..., None])
spec = 0.10*ndh**18 + berries*0.9*ndh**60
col = alb*(0.28 + 0.9*ndl)[..., None] + spec[..., None]*hexc('fff3e0')[None, None, :]
shape = np.clip(np.maximum(shape, berries), 0, 1)
sh = gaussian_filter(shift(shape, 6, 9), 6)*0.5
a = np.clip(shape + sh*(1-shape), 0, 1)
rgb = np.where(a[..., None] > 1e-4, col*shape[..., None]/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, OUT, q=86, alpha=a)
print("sprig ok")
