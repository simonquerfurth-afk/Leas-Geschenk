"""Small procedural-texture toolkit (numpy/scipy)."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt, map_coordinates

def srgb2lin(c): c = np.asarray(c, dtype=np.float32); return np.where(c <= 0.04045, c/12.92, ((c+0.055)/1.055)**2.4)
def lin2srgb(c): c = np.clip(c, 0, 1); return np.where(c <= 0.0031308, c*12.92, 1.055*np.power(c, 1/2.4)-0.055)
def hexc(h): h = h.lstrip('#'); return srgb2lin([int(h[i:i+2], 16)/255 for i in (0, 2, 4)])
def lerp(a, b, t): return a + (b-a)*t
def smoothstep(e0, e1, x): t = np.clip((x-e0)/(e1-e0), 0, 1); return t*t*(3-2*t)
def sig(x): return 1/(1+np.exp(-x))

def spectral(h, w, beta=2.0, seed=0, fmax=None, fmin=None, aniso=(1.0, 1.0)):
    """Periodic (tileable) 1/f^beta noise, zero mean, unit std."""
    r = np.random.default_rng(seed)
    F = np.fft.fft2(r.standard_normal((h, w)))
    fy = np.fft.fftfreq(h)[:, None]*aniso[0]; fx = np.fft.fftfreq(w)[None, :]*aniso[1]
    f = np.sqrt(fx*fx + fy*fy); f[0, 0] = 1
    amp = f**(-beta/2)
    if fmax: amp = amp*np.exp(-(f/fmax)**2)
    if fmin: amp = amp/(1+(fmin/f)**4)
    amp[0, 0] = 0
    n = np.real(np.fft.ifft2(F*amp)).astype(np.float32)
    return (n-n.mean())/(n.std()+1e-9)

def worley(h, w, cell, seed=0, jitter=0.9, warp=None):
    """F1, F2 and nearest-cell id; periodic if h and w are multiples of cell (and warp is periodic)."""
    r = np.random.default_rng(seed)
    gh, gw = int(np.ceil(h/cell)), int(np.ceil(w/cell))
    pts = (r.random((gh, gw, 2))-0.5)*jitter + 0.5
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    if warp is not None:
        xx = xx + warp[0]; yy = yy + warp[1]
    cy = np.floor(yy/cell).astype(np.int32); cx = np.floor(xx/cell).astype(np.int32)
    F1 = np.full((h, w), 1e9, np.float32); F2 = F1.copy(); ID = np.zeros((h, w), np.int32)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            ny, nx = cy+dy, cx+dx
            my, mx = ny % gh, nx % gw
            py = (ny + pts[my, mx, 0])*cell; px = (nx + pts[my, mx, 1])*cell
            d = np.hypot(yy-py, xx-px)
            closer = d < F1
            F2 = np.where(closer, F1, np.minimum(F2, d))
            ID = np.where(closer, my*gw+mx, ID)
            F1 = np.where(closer, d, F1)
    return F1, F2, ID

def normals(H, strength):
    gy, gx = np.gradient(H.astype(np.float32))
    nx, ny = -gx*strength, -gy*strength
    inv = 1/np.sqrt(nx*nx + ny*ny + 1)
    return nx*inv, ny*inv, inv

LIGHT = np.array([-0.42, -0.58, 0.70]); LIGHT = LIGHT/np.linalg.norm(LIGHT)
HALF = LIGHT + np.array([0, 0, 1.0]); HALF = HALF/np.linalg.norm(HALF)

def lighting(nx, ny, nz, L=LIGHT, Hv=HALF):
    ndl = nx*L[0] + ny*L[1] + nz*L[2]
    ndh = nx*Hv[0] + ny*Hv[1] + nz*Hv[2]
    return np.clip(ndl, 0, 1), np.clip(ndh, 0, 1)

def load_mask(path):
    a = np.asarray(Image.open(path).convert('L'), dtype=np.float32)/255.0
    return a

def save(rgb_lin, path, q=82, alpha=None, dither=True):
    s = lin2srgb(rgb_lin)
    if dither: s = s + (np.random.default_rng(99).random(s.shape)-0.5)/255
    arr = np.clip(s*255+0.5, 0, 255).astype(np.uint8)
    if alpha is not None:
        a = np.clip(alpha*255+0.5, 0, 255).astype(np.uint8)
        arr = np.dstack([arr, a])
        Image.fromarray(arr, 'RGBA').save(path, 'WEBP', quality=q, method=6, alpha_quality=90)
    else:
        Image.fromarray(arr, 'RGB').save(path, 'WEBP', quality=q, method=6)

def ridged(h, w, beta, seed, aniso=(1.0, 1.0), sharp=6.0):
    n = spectral(h, w, beta, seed=seed, aniso=aniso)
    return (1-np.clip(np.abs(n)/1.2, 0, 1))**sharp

def leather_height(H, W, seed=1, scale=1.0, periodic=False):
    """Pebble grain with two scales, domain-warped so it reads organic rather than scaly."""
    wx = spectral(H, W, 2.4, seed=seed+100)*3.2*scale; wy = spectral(H, W, 2.4, seed=seed+101)*3.2*scale
    c1, c2 = 9.0*scale, 4.6*scale
    if periodic:
        c1 = H/round(H/c1); c2 = H/round(H/c2)
    F1, F2, ID = worley(H, W, c1, seed=seed, warp=(wx, wy))
    e = np.clip((F2-F1)/(0.55*c1), 0, 1); peb = 1-(1-e)**2.2
    peb *= (np.random.default_rng(seed+2).random(ID.max()+1)*0.4+0.6)[ID]
    F1s, F2s, _ = worley(H, W, c2, seed=seed+3, warp=(wx*0.6, wy*0.6))
    e2 = np.clip((F2s-F1s)/(0.55*c2), 0, 1); peb2 = 1-(1-e2)**2.0
    wr = ridged(H, W, 2.3, seed+4, aniso=(1.0, 2.6), sharp=7) + 0.7*ridged(H, W, 2.3, seed+5, aniso=(2.2, 1.0), sharp=8)
    und = spectral(H, W, 3.0, seed=seed+6)
    return 0.42*peb + 0.22*peb2 - 0.42*wr, peb, wr, und

def shift(a, dx, dy):
    return np.roll(np.roll(a, dy, axis=0), dx, axis=1)
