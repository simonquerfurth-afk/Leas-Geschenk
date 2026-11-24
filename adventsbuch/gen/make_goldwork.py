"""Goldstickerei für das Samttuch: achtzackiger Stern in geteiltem Plattstich, umrandet von Goldkordel,
   Kranz aus Tannenzweigen mit Goldperlen, dazu kleine Sterne.  python3 make_goldwork.py <ziel.webp>
   Jeder Faden hat eine Richtung; der Glanz hängt davon ab, wie der Faden zum Licht liegt (wie bei echter Goldstickerei)."""
import numpy as np, sys
from PIL import Image, ImageDraw
from tex import *
OUT = sys.argv[1]
N = 1300; C = N/2
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)
dx, dy = xx-C, yy-C; rr = np.hypot(dx, dy); th = np.arctan2(dy, dx)
SS = 3
def poly_ids(polys, size=N):
    """zeichnet Polygone mit Kennzahl; liefert Kennzahlbild"""
    im = Image.new('I', (size*SS, size*SS), 0); d = ImageDraw.Draw(im)
    for pid, pts in polys: d.polygon([(x*SS, y*SS) for x, y in pts], fill=int(pid))
    return np.asarray(im.resize((size, size), Image.NEAREST)).astype(np.int32)

satin = np.zeros((N, N), np.float32); sdir = np.zeros((N, N), np.float32); pad = np.zeros((N, N), np.float32)

# ---------------- achtzackiger Stern, jede Zacke in zwei Hälften mit gegenläufigen Fäden ----------------
Ro, Ri, NP = 300.0, 128.0, 8
ang = np.round(th/(np.pi/4))*(np.pi/4)                        # Achse der nächsten Zacke
da = np.angle(np.exp(1j*(th-ang)))
# Sternrand in Polarform: zwischen Spitze (Ro) und Kerbe (Ri) linear in Winkel
frac = np.abs(da)/(np.pi/8)
edge_r = Ro*(1-frac) + Ri*frac
# exakter: Gerade zwischen Spitze und Kerbe
tip = np.stack([Ro*np.cos(ang), Ro*np.sin(ang)]); notch_a = ang + np.sign(da)*np.pi/8
notch = np.stack([Ri*np.cos(notch_a), Ri*np.sin(notch_a)])
ex, ey = notch[0]-tip[0], notch[1]-tip[1]
cross = (dx-tip[0])*ey - (dy-tip[1])*ex
inside_star = (np.sign(cross) == np.sign((0-tip[0])*ey - (0-tip[1])*ex)) | (rr < Ri*0.9)
star = inside_star.astype(np.float32)*(rr < Ro+2)
side = np.sign(da); side[side == 0] = 1
star_dir = ang + np.pi/2 + side*np.radians(32)               # Fäden quer zur Zacke, je Hälfte schräg
jewel = (rr < 58).astype(np.float32)
satin = np.maximum(satin, star*(1-jewel)); sdir = np.where(star > 0, star_dir, sdir)
pad = np.maximum(pad, star*(0.7 + 0.3*(1-np.clip(rr/Ro, 0, 1))))
# Mittelstein: aufgelegte Goldkordel in Kreisen
jdir = th + np.pi/2

# ---------------- Kranz aus Tannenzweigen ----------------
polys = []; leaf_dir = {}; pid = 1
Rw = 470
for k in range(36):
    a = 2*np.pi*k/36 + 0.05*np.sin(k*1.7)
    for s in (-1, 1):
        base = np.array([C + Rw*np.cos(a), C + Rw*np.sin(a)])
        la = a + np.pi/2*(1 if k % 2 == 0 else 1) + s*np.radians(48)        # schräg nach außen/innen
        L, Wd = 66 - 8*(k % 3 == 0), 11
        t = np.array([np.cos(la), np.sin(la)]); n = np.array([-t[1], t[0]])
        tip_ = base + t*L
        pts = [tuple(base + n*Wd*.35), tuple(base + t*L*.45 + n*Wd), tuple(tip_), tuple(base + t*L*.45 - n*Wd), tuple(base - n*Wd*.35)]
        polys.append((pid, pts)); leaf_dir[pid] = la; pid += 1
ids = poly_ids(polys)
leaf = (ids > 0).astype(np.float32)
ldir = np.zeros((N, N), np.float32)
for p_, a_ in leaf_dir.items(): ldir[ids == p_] = a_
# Blatt-Hälften: Fäden schräg zur Mittelrippe (Fischgrät)
lt = np.stack([np.cos(ldir), np.sin(ldir)])
# Seite relativ zur Blattachse über die Position zur Kranzlinie bestimmen
lside = np.sign(np.sin(th*0+ldir)*(dx) - np.cos(ldir)*(dy) - (np.sin(ldir)*C*0))
satin = np.maximum(satin, leaf); sdir = np.where(leaf > 0, ldir + np.radians(40)*np.sign(np.sin(3*xx+yy) + .001)*0 + np.radians(40), sdir)
pad = np.maximum(pad, leaf*0.55)

# ---------------- Goldkordeln: Sternrand und Kranzlinie ----------------
from scipy.ndimage import distance_transform_edt
star_b = star > 0.5
dist_out = distance_transform_edt(~star_b); dist_in = distance_transform_edt(star_b)
cord_star = smoothstep(7, 4, np.where(star_b, dist_in, dist_out))
ring = smoothstep(5.5, 3.0, np.abs(rr - Rw))
ring2 = smoothstep(4.0, 2.0, np.abs(rr - 86))
jewel_ring = smoothstep(4.5, 2.5, np.abs(rr - 58))
cord = np.clip(cord_star + ring + ring2 + jewel_ring, 0, 1)
gy_, gx_ = np.gradient(gaussian_filter(np.where(star_b, -dist_in, dist_out).astype(np.float32), 1.5))
cdir = np.where(cord_star > 0.05, np.arctan2(gy_, gx_) + np.pi/2, th + np.pi/2)

# ---------------- Goldperlen und kleine Sterne ----------------
beads = np.zeros((N, N), np.float32); bh = np.zeros((N, N), np.float32)
for k in range(12):
    a = 2*np.pi*(k+.5)/12
    for (r_, s_) in [(Rw+34, 10), (Rw-34, 8)]:
        bx, by = C + r_*np.cos(a + (0.08 if r_ > Rw else -0.08)), C + r_*np.sin(a + (0.08 if r_ > Rw else -0.08))
        d = np.hypot(xx-bx, yy-by); m = smoothstep(s_+.8, s_-.8, d)
        beads = np.maximum(beads, m); bh = np.maximum(bh, np.sqrt(np.clip(1-(d/s_)**2, 0, 1))*s_*0.6)
sparks = np.zeros((N, N), np.float32); spdir = np.zeros((N, N), np.float32)
for (sx, sy, sr) in [(C, C-400, 44), (C, C+400, 44), (C-400, C, 44), (C+400, C, 44), (C-290, C-290, 26), (C+290, C-290, 26), (C-290, C+290, 26), (C+290, C+290, 26)]:
    ddx, ddy = xx-sx, yy-sy; a_ = np.arctan2(ddy, ddx); r_ = np.hypot(ddx, ddy)
    lim = sr*(0.16 + 0.84*np.abs(np.cos(2*a_))**6)
    m = smoothstep(lim+1, lim-1, r_)
    sparks = np.maximum(sparks, m); spdir = np.where(m > 0, np.round(a_/(np.pi/2))*(np.pi/2) + np.pi/2 + np.sign(np.angle(np.exp(1j*(a_-np.round(a_/(np.pi/2))*(np.pi/2)))))*np.radians(30), spdir)
satin = np.maximum(satin, sparks); sdir = np.where(sparks > 0, spdir, sdir); pad = np.maximum(pad, sparks*0.5)

# ---------------- Höhen, Fadenrichtung, Glanz ----------------
period = 4.2
def threads(direction, mask):
    ph = (-xx*np.sin(direction) + yy*np.cos(direction))/period
    return mask*(0.5 + 0.5*np.cos(2*np.pi*ph))
Hs = 5.0*gaussian_filter(pad*satin, 3.0) + 0.7*threads(sdir, satin)*(1-jewel)
Hj = jewel*(3.6 + 0.8*(0.5 + 0.5*np.cos(2*np.pi*rr/5.0)))
Hc = cord*(3.2 + 0.9*(0.5 + 0.5*np.cos(2*np.pi*((xx*np.cos(cdir) + yy*np.sin(cdir))/3.4 + rr*0))))
Hg = np.maximum.reduce([Hs, Hj, Hc*1.05, bh*1.2 + beads*2])
gold_m = np.clip(np.maximum.reduce([satin, jewel, cord, beads]), 0, 1)
tdir = np.where(cord > 0.2, cdir, np.where(jewel > 0, jdir, sdir))
nx, ny, nz = normals(gaussian_filter(Hg, 0.6), 1.3)
ndl, ndh = lighting(nx, ny, nz)
# anisotroper Glanz (Fadenrichtung): hell, wenn der Faden quer zur Halbvektor-Projektion liegt
T = np.stack([np.cos(tdir), np.sin(tdir), np.zeros_like(tdir)])
Hv = HALF[:, None, None]
tdh = T[0]*Hv[0] + T[1]*Hv[1]
aniso = np.sqrt(np.clip(1 - tdh**2, 0, 1))**60
var = sig(spectral(N, N, 2.2, seed=41)*1.2)
galb = lerp(hexc('8a5a12')[None, None, :], hexc('e3b24e')[None, None, :], (0.35 + 0.4*var)[..., None])
col = galb*(0.18 + 0.75*ndl)[..., None] + (0.95*aniso*(0.4 + 0.6*ndl) + 0.35*ndh**30)[..., None]*hexc('ffe7a8')[None, None, :]
col = np.where((beads > 0)[..., None], galb*(0.2 + 0.8*ndl)[..., None] + (1.3*ndh**50)[..., None]*hexc('fff0c8')[None, None, :], col)
# Schatten der erhabenen Stickerei auf den Samt
sh = gaussian_filter(shift(gold_m, 3, 4), 3.0)*0.55*(1-gold_m)
a = np.clip(gold_m + sh, 0, 1)
rgb = np.where(a[..., None] > 1e-4, col*gold_m[..., None]/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, OUT, q=90, alpha=a)
print("goldstickerei", N)
