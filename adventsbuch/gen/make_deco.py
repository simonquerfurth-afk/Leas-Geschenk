"""Weihnachtsdeko neben dem geschlossenen Buch: getrocknete Orangenscheibe, zwei Zimtstangen mit Kordel, Sternanis.
   python3 make_deco.py <ziel.webp>  – 720 x 720 mit Alpha; gleiche Licht- und Schattenführung wie die übrigen Requisiten."""
import numpy as np, sys
from tex import *
OUT = sys.argv[1]
S = 720
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
rng = np.random.default_rng(5)
NZ = spectral(256, 256, 1.6, seed=11)                    # Hilfsrauschen für polare/lokale Texturen
def nz(a, b): return NZ[np.asarray(a).astype(np.int64) % 256, np.asarray(b).astype(np.int64) % 256]

def shade(H, alb, mask, strength=1.2, spec=0.08, sp_exp=20, amb=0.30):
    nx, ny, nzv = normals(gaussian_filter(H, 0.7), strength)
    ndl, ndh = lighting(nx, ny, nzv)
    return alb*(amb + 0.92*ndl)[..., None] + (spec*ndh**sp_exp)[..., None]*hexc('fff3e2')[None, None, :]

# ---------------- Zimtstange ----------------
def stick(p0, p1, r, seed):
    p0, p1 = np.array(p0, np.float32), np.array(p1, np.float32)
    d = p1-p0; Lh = float(np.hypot(*d)); t = d/Lh; n = np.array([-t[1], t[0]])
    u = (xx-p0[0])*t[0] + (yy-p0[1])*t[1]; v = (xx-p0[0])*n[0] + (yy-p0[1])*n[1]
    rough = 1.2*np.sin(u*0.09+seed) + 0.8*np.sin(u*0.23+2*seed)
    rv = r + rough*0.25
    m = smoothstep(rv+1.0, rv-1.0, np.abs(v))*smoothstep(-1, 1.5, u)*smoothstep(Lh+1, Lh-1.5, u)
    vv = np.clip(v/rv, -1, 1)
    H = rv*np.sqrt(np.clip(1-vv**2, 0, 1))*0.8
    fib = nz(u*0.35+seed*40, v*7.0+seed*17)                 # feine Längsfasern
    H += 0.9*fib
    seam = np.exp(-((v-0.32*rv)/2.2)**2)                    # Rand der eingerollten Rinde
    lip = np.exp(-((v-0.18*rv)/3.0)**2)
    H += -2.6*seam + 1.4*lip
    ring = sum(np.exp(-((u-k)/2.0)**2) for k in (Lh*0.27, Lh*0.61, Lh*0.83))  # Knoten in der Rinde
    H -= 0.8*ring*(np.abs(vv) < 0.9)
    alb = lerp(hexc('7a3f1f')[None, None, :], hexc('b06a3a')[None, None, :], sig(fib*1.4+0.4)[..., None])
    alb = lerp(alb, hexc('4a2310')[None, None, :], np.clip(0.8*seam + 0.3*ring, 0, 1)[..., None])
    alb *= (0.85 + 0.15*smoothstep(-1, 1, vv))[..., None]
    return m, shade(H, alb, m, 1.1, 0.05, 14)

# ---------------- Kordel um die Zimtstangen ----------------
def twine(c, ang, w, ln):
    t = np.array([np.cos(ang), np.sin(ang)]); n = np.array([-t[1], t[0]])
    u = (xx-c[0])*t[0] + (yy-c[1])*t[1]; v = (xx-c[0])*n[0] + (yy-c[1])*n[1]
    m = smoothstep(w+1, w-1, np.abs(v))*smoothstep(ln/2+1, ln/2-1, np.abs(u))
    twist = np.sin((u*0.9 + v*1.6))
    wrap = np.cos(np.clip(u/(ln/2), -1, 1)*np.pi/2)          # Kordel läuft an den Enden um die Stangen herum
    H = 2.2*np.sqrt(np.clip(1-(v/w)**2, 0, 1)) + 0.7*twist + 3.0*wrap
    alb = lerp(hexc('a5845a')[None, None, :], hexc('d8bf92')[None, None, :], (0.5+0.5*twist)[..., None])
    alb *= (0.55 + 0.45*wrap)[..., None]
    return m, shade(H, alb, m, 1.3, 0.04, 10)

# ---------------- getrocknete Orangenscheibe ----------------
def orange(cx, cy, R):
    dx, dy = xx-cx, yy-cy; rr = np.hypot(dx, dy); th = np.arctan2(dy, dx)
    Rn = R*(1 + 0.014*np.sin(5*th+.4) + 0.009*np.sin(11*th+1) + 0.006*nz(th*40+60, 30))
    m = smoothstep(Rn+1.2, Rn-1.2, rr)
    rho = rr/Rn
    N = 11; ph = (th/(2*np.pi) + 0.5)*N; fr = ph - np.floor(ph)
    w = 0.035 + 0.06*np.clip(1-rho, 0, 1)**1.5
    memb = np.exp(-(fr/w)**2) + np.exp(-((1-fr)/w)**2)
    flesh = smoothstep(0.85, 0.83, rho)
    rind = smoothstep(0.885, 0.9, rho)
    pith = (1-flesh)*(1-rind)
    core = smoothstep(0.11, 0.07, rho)
    ves = nz(rho*210, (ph*23))                              # Saftbläschen: radial gestreckt
    H = 3.2*rind*(1 - 0.5*smoothstep(0.96, 1.0, rho)) + 1.8*pith + flesh*(0.8 + 1.0*memb + 0.45*ves) + 1.6*core
    pores = smoothstep(1.2, 2.2, nz(xx*0.9, yy*0.9))
    H -= 0.6*rind*pores
    amber = lerp(hexc('b94e0e')[None, None, :], hexc('f2a43a')[None, None, :], np.clip(0.55 + 0.35*ves - 0.25*rho, 0, 1)[..., None])
    alb = amber
    alb = lerp(alb, hexc('f1d7a2')[None, None, :], np.clip(0.75*memb*flesh + core, 0, 1)[..., None])
    alb = lerp(alb, hexc('ead1a0')[None, None, :], pith[..., None])
    rind_c = lerp(hexc('9a3c12')[None, None, :], hexc('c8611f')[None, None, :], sig(nz(th*80, rho*40)*1.2)[..., None])*(1-0.25*pores)[..., None]
    alb = lerp(alb, rind_c, rind[..., None])
    # durchscheinendes Fruchtfleisch: etwas eigenes Leuchten
    col = shade(H, alb, m, 1.0, 0.22, 30, amb=0.42)
    col += (0.10*flesh*(1-memb))[..., None]*hexc('ffb347')[None, None, :]
    return m, col

# ---------------- Sternanis ----------------
def anise(cx, cy, R, rot):
    m = np.zeros((S, S), np.float32); H = np.zeros((S, S), np.float32); seedm = np.zeros((S, S), np.float32)
    for k in range(8):
        a = rot + k*np.pi/4
        t = np.array([np.cos(a), np.sin(a)]); n = np.array([-t[1], t[0]])
        u = (xx-cx)*t[0] + (yy-cy)*t[1]; v = (xx-cx)*n[0] + (yy-cy)*n[1]
        L0, L1 = R*0.08, R*(0.95 + 0.06*np.sin(k*2.3))
        s = np.clip((u-L0)/(L1-L0), 0, 1)
        wd = R*0.2*np.sin(np.pi*s)**0.75 + 0.5
        pm = smoothstep(wd+1, wd-1, np.abs(v))*(u > L0-2)*(u < L1+1)
        hp = wd*np.sqrt(np.clip(1-(v/np.maximum(wd, 1e-3))**2, 0, 1))*0.9
        slit = np.exp(-(v/(wd*0.22+0.4))**2)*smoothstep(0.25, 0.4, s)*smoothstep(0.85, 0.7, s)
        hp -= 2.2*slit
        sd = smoothstep(1, 0, np.hypot((u-(L0+(L1-L0)*0.55))/(R*0.17), v/(R*0.085)))*pm
        hp += 1.6*sd
        m = np.maximum(m, pm); H = np.maximum(H, hp*pm); seedm = np.maximum(seedm, sd)
    hub = smoothstep(R*0.13, R*0.1, np.hypot(xx-cx, yy-cy))
    m = np.maximum(m, hub); H = np.maximum(H, 3.5*hub)
    H += 0.5*nz(xx*1.3, yy*1.3)
    alb = lerp(hexc('5c2a14')[None, None, :], hexc('8a4524')[None, None, :], sig(nz(xx*0.7+90, yy*0.7)*1.3)[..., None])
    alb = lerp(alb, hexc('b9814a')[None, None, :], (0.9*seedm)[..., None])
    col = shade(H, alb, m, 1.4, 0.05 + 0.5*0, 16)
    nx, ny, nzv = normals(gaussian_filter(H, 0.7), 1.4); _, ndh = lighting(nx, ny, nzv)
    col += (0.6*seedm*ndh**40)[..., None]*hexc('fff3e2')[None, None, :]
    return m, col

layers = [
    stick((70, 590), (560, 360), 25, 1.0),
    stick((95, 633), (566, 412), 23, 2.3),
    twine((303, 504), np.radians(64.8), 5.2, 108),
    twine((313, 500), np.radians(64.8), 5.2, 108),
    orange(455, 330, 175),
    anise(215, 300, 88, 0.3),
]
P = np.zeros((S, S, 3), np.float32); A = np.zeros((S, S), np.float32)
for (m, c) in layers:
    s = gaussian_filter(shift(m, 7, 11), 7)*0.55*(1-m)
    P *= (1-s)[..., None]
    A = A + s*(1-A)                                     # Schatten auf dem Tisch
    P = P*(1-m)[..., None] + c*m[..., None]
    A = A + m*(1-A)
    A = np.maximum(A, m)
rgb = np.where(A[..., None] > 1e-4, P/np.maximum(A, 1e-4)[..., None], 0)
save(rgb, OUT, q=88, alpha=A)
print("deco ok")
