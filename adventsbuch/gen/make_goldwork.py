"""Stickerei mit Goldgarn für das Samttuch: einfache Linien in Stielstich (achtzackiger Stern als Umriss, Kranzlinie),
   kleine Blätter in Margeritenstich, ein paar Sternchen aus geraden Stichen.  python3 make_goldwork.py <ziel.webp>
   Jeder Stich wird einzeln als gedrehter Faden gezeichnet (Höhe, Zwirnlinien, Richtung), so sieht es nach Garn aus,
   nicht nach Metall."""
import numpy as np, sys
from tex import *
OUT = sys.argv[1]
N = 1300; C = N/2
rng = np.random.default_rng(12)
Hm = np.zeros((N, N), np.float32)       # Höhe
Dm = np.zeros((N, N), np.float32)       # Fadenrichtung
Tw = np.zeros((N, N), np.float32)       # Zwirn-Muster

def stitch(a, b, w=4.2, lift=1.0):
    a = np.asarray(a, np.float32); b = np.asarray(b, np.float32)
    d = b - a; L = float(np.hypot(*d))
    if L < 1: return
    u = d/L; n = np.array([-u[1], u[0]])
    x0, x1 = int(min(a[0], b[0])-w-2), int(max(a[0], b[0])+w+3)
    y0, y1 = int(min(a[1], b[1])-w-2), int(max(a[1], b[1])+w+3)
    x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, N), min(y1, N)
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    px, py = xx-a[0], yy-a[1]
    t = (px*u[0]+py*u[1])/L; v = px*n[0]+py*n[1]
    ww = w*(0.55 + 0.45*np.sqrt(np.clip(np.sin(np.pi*np.clip(t, 0, 1)), 0, 1)))   # zu den Enden schmaler
    inside = (t > -0.02) & (t < 1.02) & (np.abs(v) < ww)
    h = np.where(inside, np.sqrt(np.clip(1-(v/np.maximum(ww, .1))**2, 0, 1))*lift*(0.75+0.25*np.sin(np.pi*np.clip(t, 0, 1))), 0)
    tw = 0.5 + 0.5*np.cos(2*np.pi*(t*L/3.6 + v/ww*0.9))                            # gezwirntes Garn: schräge Linien
    sl = (slice(y0, y1), slice(x0, x1))
    m = h > Hm[sl]
    Hm[sl] = np.where(m, h, Hm[sl]); Dm[sl] = np.where(m, np.arctan2(u[1], u[0]), Dm[sl]); Tw[sl] = np.where(m, tw, Tw[sl])

def stem(pts, L=15.0, w=4.0):
    """Stielstich entlang einer Linie: schräge, überlappende Stiche"""
    pts = np.asarray(pts, np.float32)
    seg = np.hypot(*np.diff(pts, axis=0).T); s = np.concatenate([[0], np.cumsum(seg)])
    tot = s[-1]; k = 0.0
    while k < tot - 2:
        e = min(k + L, tot)
        A = np.array([np.interp(k, s, pts[:, 0]), np.interp(k, s, pts[:, 1])])
        B = np.array([np.interp(e, s, pts[:, 0]), np.interp(e, s, pts[:, 1])])
        d = B - A; nrm = np.array([-d[1], d[0]])/max(1e-3, np.hypot(*d))
        jit = rng.normal(0, 0.4, 2)
        stitch(A + nrm*w*0.45 + jit, B - nrm*w*0.45 + jit, w)
        k += L*0.5

def daisy(cx, cy, ang, L=30, wid=9, w=3.4):
    """Margeritenstich: Schlaufe als Blatt, mit kleinem Haltestich an der Spitze"""
    u = np.array([np.cos(ang), np.sin(ang)]); n = np.array([-u[1], u[0]]); base = np.array([cx, cy])
    tt = np.linspace(0, 1, 9)
    for side in (-1, 1):
        pts = [base + u*L*t + n*side*wid*np.sin(np.pi*t) for t in tt]
        for p, q in zip(pts[:-1], pts[1:]): stitch(p, q, w)
    tip = base + u*L; stitch(tip - u*2, tip + u*5, w*0.9)

def cross_star(cx, cy, r, w=3.6):
    for k in range(4):
        a = k*np.pi/4; d = np.array([np.cos(a), np.sin(a)])*r
        stitch((cx-d[0], cy-d[1]), (cx+d[0], cy+d[1]), w if k % 2 == 0 else w*0.8)

# achtzackiger Stern als Umriss, darin ein kleiner Stern
def star_pts(R, r, n=8, rot=-np.pi/2):
    P = []
    for i in range(2*n+1):
        a = rot + i*np.pi/n; rad = R if i % 2 == 0 else r
        P.append((C + rad*np.cos(a), C + rad*np.sin(a)))
    return P
def densify(P, step=4):
    out = [P[0]]
    for p, q in zip(P[:-1], P[1:]):
        m = int(max(1, np.hypot(q[0]-p[0], q[1]-p[1])//step))
        for i in range(1, m+1): out.append((p[0]+(q[0]-p[0])*i/m, p[1]+(q[1]-p[1])*i/m))
    return out
stem(densify(star_pts(300, 128)), L=16, w=4.6)
stem(densify(star_pts(150, 66)), L=14, w=4.0)
# Mitte: ein Knötchen-Kreis
for k in range(10):
    a = 2*np.pi*k/10; stitch((C+14*np.cos(a), C+14*np.sin(a)), (C+14*np.cos(a)+0.1, C+14*np.sin(a)+0.1), 6.5, 1.1)
for a in np.linspace(0, 2*np.pi, 7)[:-1]: stitch((C, C), (C+0.1, C+0.1), 7, 1.2)
# Kranzlinie mit Blättern
Rw = 470
circle = [(C + Rw*np.cos(a), C + Rw*np.sin(a)) for a in np.linspace(0, 2*np.pi, 900)]
stem(circle, L=16, w=4.2)
for k in range(32):
    a = 2*np.pi*k/32 + 0.06
    side = 1 if k % 2 == 0 else -1
    bx, by = C + Rw*np.cos(a), C + Rw*np.sin(a)
    tang = a + np.pi/2
    daisy(bx, by, tang + side*np.radians(55) + np.pi*0.0, L=34, wid=9)
# vier kleine Sterne zwischen Stern und Kranz
for k in range(4):
    a = np.pi/4 + k*np.pi/2
    cross_star(C + 385*np.cos(a), C + 385*np.sin(a), 20)
for k in range(4):
    a = k*np.pi/2
    cross_star(C + 395*np.cos(a), C + 395*np.sin(a), 11, 3.0)

# ---------------- Licht: Garn, nicht Metall ----------------
mask = smoothstep(0.0, 0.18, Hm)
Hs = gaussian_filter(Hm, 0.7)*3.2 + 0.25*Tw*mask
nx, ny, nz = normals(Hs, 1.0)
ndl, ndh = lighting(nx, ny, nz)
T0, T1 = np.cos(Dm), np.sin(Dm)
tdh = T0*HALF[0] + T1*HALF[1]
sheen = np.sqrt(np.clip(1 - tdh**2, 0, 1))**8                 # weicher Fadenglanz quer zur Faser
base = lerp(hexc('6e4a16')[None, None, :], hexc('c69a45')[None, None, :], np.clip(0.2 + 0.9*ndl, 0, 1)[..., None])
col = base*(0.82 + 0.22*Tw)[..., None] + (0.28*sheen*ndl*(0.5+0.5*Tw))[..., None]*hexc('f3dc9e')[None, None, :]
# Schatten der Fäden auf den Samt
sh = gaussian_filter(shift(mask, 2, 3), 2.0)*0.5*(1-mask)
a = np.clip(mask + sh, 0, 1)
rgb = np.where(a[..., None] > 1e-4, col*mask[..., None]/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, OUT, q=90, alpha=a)
print("stickerei", N)
