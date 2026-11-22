import numpy as np, json, sys, time
from tex import *
t0 = time.time()
OUT = sys.argv[1]
G0 = load_mask('mask-gold.png'); B0 = load_mask('mask-blind.png'); Br = load_mask('mask-brass.png')
H, W = G0.shape; U = W/300.0
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
rng = np.random.default_rng(11)

# ---------------- leather relief ----------------
grain, h_peb, wr, und = leather_height(H, W, seed=1)
F1b, F2b, _ = worley(H, W, 90, seed=3, jitter=1.0)
crease = np.exp(-((F2b-F1b)/2.0)**2) * smoothstep(0.3, 1.2, spectral(H, W, 2.6, seed=4))
crease2 = wr*0.5
fine = gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), 0.7)
Hl = grain - 0.30*crease + 0.9*gaussian_filter(und, 2) + 0.05*fine

# board shape: rounded edges, hinge groove, spine roll-off
d_edge = np.minimum.reduce([xx, W-1-xx, yy, H-1-yy])
hinge_x = 24*U
Hb = -3.2*(1-smoothstep(0, 16, d_edge))**2
Hb += -2.4*np.exp(-((xx-hinge_x)/(2.2*U))**2)
Hb += -3.0*(1-smoothstep(0, hinge_x-2*U, xx))**1.6

# tooling (pressed into the leather, grain flattened inside)
Gp = gaussian_filter(G0, 1.4); Bp = gaussian_filter(B0, 1.6)
flat = np.clip(gaussian_filter(G0, 0.9) + gaussian_filter(B0, 0.9), 0, 1)
Hrel = Hl*(1-0.82*flat) - 1.35*Gp - 1.7*Bp + Hb

# ---------------- wear ----------------
rn = spectral(H, W, 2.2, seed=7)
rub = (1-smoothstep(0, 42, d_edge))*smoothstep(-0.6, 0.9, rn)
cx0, cy0 = 0, 0
for (qx, qy, rr) in [(0, 0, 180), (0, H, 200), (W, 0, 60), (W, H, 60)]:
    rub = np.maximum(rub, (1-smoothstep(0, rr, np.hypot(xx-qx, yy-qy)))*smoothstep(-0.8, 0.7, rn)*0.9)
rub = np.maximum(rub, np.exp(-((xx-hinge_x)/(3.5*U))**2)*smoothstep(0.2, 1.4, spectral(H, W, 2.0, seed=8))*0.7)
# a few soft scuffs
sc = np.zeros((H, W), np.float32)
r2 = np.random.default_rng(21)
for _ in range(14):
    x0, y0 = r2.random()*W, r2.random()*H; ang = r2.random()*np.pi; L = 40+r2.random()*160
    d = np.abs((xx-x0)*np.sin(ang) - (yy-y0)*np.cos(ang))
    along = np.abs((xx-x0)*np.cos(ang) + (yy-y0)*np.sin(ang))
    sc = np.maximum(sc, np.exp(-(d/1.2)**2)*(1-smoothstep(L*0.5, L*0.5+12, along))*(0.25+0.4*r2.random()))
sc = sc*(1-Br)
rub = np.clip(rub, 0, 1)
Hrel = Hrel*(1-0.45*rub)

# ---------------- leather colour ----------------
m = sig(spectral(H, W, 2.7, seed=9)*1.1)
alb = lerp(hexc('2c180c')[None, None, :], hexc('55331c')[None, None, :], m[..., None])
alb *= (0.83 + 0.22*h_peb)[..., None]
alb *= (1 - 0.22*crease - 0.25*crease2)[..., None]
alb = lerp(alb, hexc('7d5537')[None, None, :], (0.55*rub + 0.5*sc)[..., None])
alb *= (1-0.30*np.clip(gaussian_filter(B0, 0.8), 0, 1))[..., None]          # blind tooling burnished darker

nx, ny, nz = normals(Hrel, 1.15)
ndl, ndh = lighting(nx, ny, nz)
ill = 1.12 - 0.30*smoothstep(0.0, 1.0, np.hypot(xx/W-0.25, yy/H-0.18)/1.05)
diff = (0.26 + 0.92*ndl)*ill
spec = (0.060*ndh**14 + 0.05*ndh**60)*(1-0.6*rub)
leather = alb*diff[..., None] + spec[..., None]*hexc('fff0dc')[None, None, :]

# ---------------- gold foil ----------------
# imperfect transfer: specks where grain peaks broke through + slightly ragged edges
specks = smoothstep(0.82, 0.98, h_peb*(0.5+0.5*smoothstep(-0.5, 1.5, spectral(H, W, 1.6, seed=31))))
ragged = smoothstep(0.35, 0.65, G0 + 0.18*gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), 1.2))
Ge = np.clip(ragged*(1-0.9*specks), 0, 1)*G0
Hg = Hrel + 0.18*h_peb                                    # foil follows the flattened grain a little
gnx, gny, gnz = normals(gaussian_filter(Hg, 0.6), 1.5)
gdl, gdh = lighting(gnx, gny, gnz)
gv = sig(spectral(H, W, 2.2, seed=32)*1.2)
galb = lerp(hexc('9a6d16')[None, None, :], hexc('f3c552')[None, None, :], gv[..., None])
env = 0.50 + 0.62*np.exp(-(((xx*0.62 + yy*0.78)/W) - 0.55)**2/0.07)   # broad reflection band
gold = galb*((0.10 + 1.05*gdl)*env*ill)[..., None] + (1.10*gdh**42 + 0.30*gdh**9)[..., None]*hexc('ffe6a6')[None, None, :]

col = lerp(leather, gold, Ge[..., None])

# ---------------- brass corners ----------------
inside = distance_transform_edt(Br > 0.5).astype(np.float32)
bev = np.sqrt(np.clip(inside/14.0, 0, 1))
groove = np.exp(-((inside-9.5)/1.3)**2)
brushed = gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), (0.5, 6.0))
Hbr = 5.0*bev - 0.9*groove + 0.05*brushed + 1.2*Hb
meta = json.load(open('cover-meta.json'))
rivmask = np.zeros((H, W), np.float32)
for (ux, uy) in meta['rivets']:
    px, py = ux*U, uy*U; r = 2.1*U
    d = np.hypot(xx-px, yy-py)
    dome = np.sqrt(np.clip(1-(d/r)**2, 0, 1))
    Hbr += 3.0*dome
    rivmask = np.maximum(rivmask, (d < r).astype(np.float32))
bnx, bny, bnz = normals(gaussian_filter(Hbr, 0.9), 1.4)
bdl, bdh = lighting(bnx, bny, bnz)
tarn = smoothstep(-0.2, 1.2, spectral(H, W, 2.4, seed=41))
recess = np.clip(0.75*(1-smoothstep(0, 6, inside)) + 0.6*groove, 0, 1)
balb = lerp(hexc('b08834')[None, None, :], hexc('4a3916')[None, None, :], np.clip(0.38*tarn + 0.55*recess, 0, 1)[..., None])
scr = np.zeros((H, W), np.float32)
for _ in range(40):
    x0, y0 = r2.random()*W, r2.random()*H; ang = r2.random()*np.pi; L = 10+r2.random()*40
    d = np.abs((xx-x0)*np.sin(ang) - (yy-y0)*np.cos(ang))
    along = np.abs((xx-x0)*np.cos(ang) + (yy-y0)*np.sin(ang))
    scr = np.maximum(scr, np.exp(-(d/0.6)**2)*(along < L/2)*0.5)
brass = balb*((0.10 + 1.05*bdl)*ill*env)[..., None] + (1.3*bdh**45 + 0.25*bdh**7 + 0.30*scr)[..., None]*hexc('ffe9b0')[None, None, :]
shadow = gaussian_filter(shift(Br, 5, 7), 5)*(1-Br)
col = col*(1-0.55*shadow)[..., None]
col = lerp(col, brass, Br[..., None])

# subtle overall vignette towards the board edges
col *= (0.80 + 0.20*smoothstep(0, 60, d_edge))[..., None]
save(col, OUT, q=80)
print("done", round(time.time()-t0, 1), "s")
