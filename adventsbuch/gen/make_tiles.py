"""Tileable textures: paper fibres, paper mottling/foxing, leather, felt stage."""
import numpy as np, sys
from tex import *
OUT = sys.argv[1]
S = 512
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)

def wrap_line(canvas, x0, y0, ang, L, width, val, curv=0.0):
    """draw a soft line segment with wrap-around (periodic)."""
    n = int(L*2)+2
    t = np.linspace(-0.5, 0.5, n)
    a = ang + curv*t
    px = x0 + np.cumsum(np.cos(a))*L/n; py = y0 + np.cumsum(np.sin(a))*L/n
    for x, y in zip(px, py):
        ix, iy = int(np.floor(x)), int(np.floor(y))
        for dy in (-1, 0, 1, 2):
            for dx in (-1, 0, 1, 2):
                X, Y = ix+dx, iy+dy
                d = np.hypot(X+0.5-x, Y+0.5-y)
                w = np.exp(-(d/width)**2)
                canvas[Y % S, X % S] = max(canvas[Y % S, X % S], w*val) if val > 0 else min(canvas[Y % S, X % S], w*val)

# ---------- paper fibres (colour tile, the base paper) ----------
r = np.random.default_rng(5)
grain = spectral(S, S, 0.9, seed=51)                       # fine tooth
cloud = spectral(S, S, 2.6, seed=52)
fib_l = np.zeros((S, S), np.float32); fib_d = np.zeros((S, S), np.float32)
for i in range(900):
    wrap_line(fib_l, r.random()*S, r.random()*S, r.random()*np.pi*2, 6+r.random()*26, 0.55+r.random()*0.35, 1.0, curv=(r.random()-0.5)*1.6)
for i in range(260):
    wrap_line(fib_d, r.random()*S, r.random()*S, r.random()*np.pi*2, 5+r.random()*18, 0.5+r.random()*0.3, -1.0, curv=(r.random()-0.5)*2.0)
base = hexc('f2e5c7')
v = 1 + 0.030*grain + 0.045*cloud + 0.055*fib_l + 0.075*fib_d
tint = 1 + 0.012*spectral(S, S, 2.0, seed=53)
paper = base[None, None, :]*v[..., None]
paper[..., 2] *= tint
save(paper, f"{OUT}/paper.webp", q=86)

# ---------- mottling + foxing (multiply layer, near white) ----------
M = 512
mot = spectral(M, M, 3.1, seed=61)
mot2 = spectral(M, M, 2.2, seed=62)
mult = 1 - 0.07*smoothstep(-0.6, 2.4, mot) - 0.03*mot2 - 0.015
yy2, xx2 = np.mgrid[0:M, 0:M].astype(np.float32)
fox = np.zeros((M, M), np.float32)
r2 = np.random.default_rng(7)
for i in range(34):
    x0, y0 = r2.random()*M, r2.random()*M; rad = 0.8+r2.random()**2*3.2
    for ox in (-M, 0, M):
        for oy in (-M, 0, M):
            d = np.hypot(xx2-x0-ox, yy2-y0-oy)
            fox = np.maximum(fox, np.exp(-(d/rad)**1.6)*(0.45+0.5*r2.random()))
# a couple of faint larger tide marks
for i in range(2):
    x0, y0 = r2.random()*M, r2.random()*M; rad = 30+r2.random()*40
    for ox in (-M, 0, M):
        for oy in (-M, 0, M):
            d = np.hypot(xx2-x0-ox, yy2-y0-oy)
            fox = np.maximum(fox, np.exp(-((d-rad)/2.2)**2)*0.10*smoothstep(-0.5, 1.0, spectral(M, M, 2.0, seed=70+i)))
foxc = hexc('b07a43')
mot_rgb = np.ones((M, M, 3), np.float32)*mult[..., None]
mot_rgb = mot_rgb*lerp(np.ones(3), hexc('ecd3ae'), 0.6)[None, None, :]**(0.15+0.85*smoothstep(-0.6, 2.4, mot))[..., None]
mot_rgb = lerp(mot_rgb, foxc[None, None, :]*1.5, (fox*0.7)[..., None])
save(np.clip(mot_rgb, 0, 1), f"{OUT}/paper-age.webp", q=82)

# ---------- leather tile (for the open book's boards) ----------
Hh, peb, wr, und = leather_height(S, S, seed=21, periodic=True)
Hh = Hh + 0.5*spectral(S, S, 3.0, seed=27)
nx, ny, nz = normals(Hh, 1.15)
ndl, ndh = lighting(nx, ny, nz)
m = sig(spectral(S, S, 2.6, seed=28)*1.0)
alb = lerp(hexc('2e190c')[None, None, :], hexc('50301a')[None, None, :], m[..., None])
alb *= (0.83 + 0.22*peb)[..., None]; alb *= (1-0.25*wr)[..., None]
leather = alb*(0.26 + 0.92*ndl)[..., None] + (0.06*ndh**14 + 0.05*ndh**60)[..., None]*hexc('fff0dc')[None, None, :]
save(leather, f"{OUT}/leather.webp", q=76)

# ---------- felt / baize for the table ----------
fel = np.zeros((S, S), np.float32)
r3 = np.random.default_rng(9)
for i in range(1500):
    wrap_line(fel, r3.random()*S, r3.random()*S, r3.random()*np.pi*2, 4+r3.random()*14, 0.6, 1.0 if r3.random() < .6 else -1.0, curv=(r3.random()-0.5)*3)
fz = gaussian_filter(spectral(S, S, 1.2, seed=91), 0.6)
cl = spectral(S, S, 2.8, seed=92)
v = 1 + 0.22*fel + 0.14*fz + 0.20*cl
felt = hexc('17302d')[None, None, :]*v[..., None]
save(felt, f"{OUT}/felt.webp", q=80)
print("tiles done")
