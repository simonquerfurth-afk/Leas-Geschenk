import numpy as np, sys
from PIL import Image, ImageDraw
from tex import *
OUT = sys.argv[1]
rng = np.random.default_rng(8)

def poly_mask(pts, size, ss=4):
    im = Image.new('L', (size[0]*ss, size[1]*ss), 0)
    ImageDraw.Draw(im).polygon([(x*ss, y*ss) for x, y in pts], fill=255)
    return np.asarray(im.resize(size, Image.LANCZOS)).astype(np.float32)/255

# ================= wax seal =================
S = 360
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
c = S/2
ang = np.arctan2(yy-c, xx-c); rad = np.hypot(xx-c, yy-c)
edge_r = 128 + 6*np.sin(3*ang+1) + 4*np.sin(7*ang+2) + 3*np.sin(11*ang) + 2.0*np.sin(17*ang+.5)
# a couple of drips/bulges
for a0, amp, w in [(0.6, 14, 0.18), (2.4, 10, 0.14), (4.1, 12, 0.2), (5.3, 8, 0.12)]:
    da = np.angle(np.exp(1j*(ang-a0)))
    edge_r += amp*np.exp(-(da/w)**2)
blob = smoothstep(1.0, -1.0, rad-edge_r)
dome = np.sqrt(np.clip(1-(rad/(edge_r+2))**2, 0, 1))
Hs = 6.0*smoothstep(0, 1, dome**0.6)
# stamp: recessed disc with raised rim, heart raised inside
stamp_r = 92
Hs -= 3.2*smoothstep(stamp_r+2, stamp_r-2, rad)
rim = np.exp(-((rad-(stamp_r+6))/5.0)**2)
Hs += 1.8*rim
hm = np.asarray(Image.open('sealheart.png').convert('L').resize((150, 153), Image.LANCZOS)).astype(np.float32)/255
heart = np.zeros((S, S), np.float32); hx, hy = int(c-75), int(c-80)
heart[hy:hy+153, hx:hx+150] = hm
Hs += 1.9*gaussian_filter(heart, 1.1)
Hs += 0.15*gaussian_filter(rng.standard_normal((S, S)).astype(np.float32), 1.5)
nx, ny, nz = normals(gaussian_filter(Hs, 0.9), 2.6)
ndl, ndh = lighting(nx, ny, nz)
cav = np.clip(-(gaussian_filter(Hs, 6)-Hs)*0.25, -1, 1)
alb = lerp(hexc('5a1420')[None, None, :], hexc('8e2432')[None, None, :], sig(spectral(S, S, 2.6, seed=5)*1.2)[..., None])
alb *= (1 + 0.3*np.clip(cav, -0.6, 0.6))[..., None]
wax = alb*(0.20 + 0.95*ndl)[..., None] + (0.9*ndh**70 + 0.20*ndh**12)[..., None]*hexc('ffe6e6')[None, None, :]
sh = gaussian_filter(shift(blob, 6, 9), 7)*0.55
alpha = np.clip(blob + sh*(1-blob), 0, 1)
col = np.where(blob[..., None] > 0, wax, 0)
# premultiply shadow as black
out = col*blob[..., None]
a = alpha
rgb = np.where(a[..., None] > 1e-4, out/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, f"{OUT}/seal.webp", q=86, alpha=a)

# ================= satin ribbon =================
RW, RH = 84, 340
yy, xx = np.mgrid[0:RH, 0:RW].astype(np.float32)
cx = RW/2 + 5*np.sin(yy/RH*2.2+0.4)                    # gentle wave
half = 17
body = smoothstep(half+0.8, half-0.8, np.abs(xx-cx))
# swallowtail cut at the bottom
cut_y = RH - 30 + np.abs(xx-cx)*1.15
body *= smoothstep(cut_y+0.8, cut_y-0.8, yy)
u = (xx-cx)/half                                        # -1..1 across
twist = np.sin(yy/RH*3.1+0.3)
sheen = np.exp(-((u - 0.45*twist)/0.32)**2)
weave = 0.04*np.sin(xx*2.6)*np.sin(yy*0.7) + 0.03*gaussian_filter(rng.standard_normal((RH, RW)).astype(np.float32), (2.5, 0.4))
base = lerp(hexc('3d0b14')[None, None, :], hexc('7c1f2e')[None, None, :], (0.55+0.45*np.cos(u*1.4))[..., None])
rib = base*(0.75 + 0.25*(1-np.abs(u)) + weave)[..., None] + (0.55*sheen**1.5)[..., None]*hexc('e98a98')[None, None, :]*0.6
# selvedge lines
rib *= (1 - 0.35*np.exp(-((np.abs(u)-0.86)/0.05)**2))[..., None]
# frayed threads at the cut
fray = (gaussian_filter(rng.random((RH, RW)).astype(np.float32), (3, 0.3)) > 0.53).astype(np.float32)
near = smoothstep(cut_y+7, cut_y, yy)*smoothstep(cut_y-1, cut_y+1, yy)
body = np.clip(body + 0.8*fray*near*smoothstep(half+0.8, half-0.8, np.abs(xx-cx)), 0, 1)
sh = gaussian_filter(shift(body, 4, 6), 4)*0.45
a = np.clip(body + sh*(1-body), 0, 1)
rgb = np.where(a[..., None] > 1e-4, rib*body[..., None]/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, f"{OUT}/ribbon.webp", q=88, alpha=a)

# ================= dried maple leaf =================
L = 360
yy, xx = np.mgrid[0:L, 0:L].astype(np.float32)
cx, cy = L/2, L*0.56
th = np.linspace(-np.pi, np.pi, 1440, endpoint=False)
lobes = [(0.0, 1.0), (1.05, 0.86), (-1.05, 0.86), (2.05, 0.55), (-2.05, 0.55)]
r = np.full_like(th, 0.30)
for a0, s in lobes:
    da = np.angle(np.exp(1j*(th-a0)))
    r = np.maximum(r, 0.30 + 0.70*s*np.exp(-(da/0.30)**2)**0.9)
teeth = 0.045*np.abs(np.sin(th*16))**3 + 0.02*np.sin(th*31)
r = (r + teeth*(r > 0.42))*L*0.42
# petiole notch at the bottom
r *= 1 - 0.35*np.exp(-((np.abs(th)-np.pi)/0.25)**2)
px = cx + r*np.sin(th); py = cy - r*np.cos(th)
leafm = poly_mask(list(zip(px, py)), (L, L))
# veins
vm = Image.new('L', (L*4, L*4), 0); dr = ImageDraw.Draw(vm)
for a0, s in lobes:
    ex, ey = cx + np.sin(a0)*L*0.42*(0.30+0.70*s)*0.95, cy - np.cos(a0)*L*0.42*(0.30+0.70*s)*0.95
    dr.line([(cx*4, cy*4), (ex*4, ey*4)], fill=255, width=7)
    for t in (0.35, 0.6):
        bx, by = cx + (ex-cx)*t, cy + (ey-cy)*t
        for sgn in (-1, 1):
            a1 = a0 + sgn*0.7
            dr.line([(bx*4, by*4), ((bx+np.sin(a1)*L*0.11)*4, (by-np.cos(a1)*L*0.11)*4)], fill=170, width=4)
dr.line([(cx*4, cy*4), (cx*4, (cy+L*0.36)*4)], fill=255, width=12)   # stem
veins = np.asarray(vm.resize((L, L), Image.LANCZOS)).astype(np.float32)/255
stem = np.zeros((L, L), np.float32); stem_mask = poly_mask([(cx-3, cy), (cx+3, cy), (cx+2, cy+L*0.36), (cx-2, cy+L*0.36)], (L, L))
shape = np.clip(leafm + stem_mask, 0, 1)
dist = gaussian_filter(leafm, 6)
Hl = 3.0*dist + 0.8*gaussian_filter(veins, 1.0) - 1.2*np.exp(-((np.hypot(xx-cx, yy-cy))/(L*0.33))**2)*0 \
     + 0.8*gaussian_filter(spectral(L, L, 2.8, seed=31), 2) + 0.6*(np.hypot(xx-cx, yy-cy)/L)**2*6
nx, ny, nz = normals(Hl, 1.3)
ndl, ndh = lighting(nx, ny, nz)
t = smoothstep(0.1, 0.9, np.hypot(xx-cx, yy-cy)/(L*0.42))
n1 = sig(spectral(L, L, 2.4, seed=33)*1.5)
alb = lerp(hexc('c9772c')[None, None, :], hexc('9c3a1e')[None, None, :], n1[..., None])
alb = lerp(alb, hexc('5a2a12')[None, None, :], (0.55*t**2.5 + 0.35*smoothstep(0.4, 1.4, spectral(L, L, 2.0, seed=34)))[..., None])
alb = lerp(alb, hexc('e0a35a')[None, None, :], (0.45*veins)[..., None])
alb[stem_mask > 0.5] = hexc('6a3a1a')
leafc = alb*(0.30 + 0.85*ndl)[..., None] + (0.12*ndh**20)[..., None]
sh = gaussian_filter(shift(shape, 7, 10), 6)*0.5
a = np.clip(shape + sh*(1-shape), 0, 1)
rgb = np.where(a[..., None] > 1e-4, leafc*shape[..., None]/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, f"{OUT}/leaf.webp", q=86, alpha=a)
print("props ok")
