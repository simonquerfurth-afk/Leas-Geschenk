"""Mathematical marbling (ink drops + stylus strokes, inverse mapped) -> stone/Ebru-like endpaper."""
import numpy as np
from tex import *

def marble(h, w, seed=3, ss=1.5, scale=1.0):
    H2, W2 = int(h*ss), int(w*ss)
    r = np.random.default_rng(seed)
    pal = [hexc('241611'), hexc('6c2230'), hexc('21454a'), hexc('b08a42'), hexc('cfbb93'), hexc('8a3a33'), hexc('3f5a60')]
    ops = []
    area = H2*W2
    def drops(n, colors, probs, rmin, rmax):
        for i in range(n):
            k = r.choice(colors, p=probs)
            ops.append(('drop', r.random()*W2, r.random()*H2, (rmin + (rmax-rmin)*r.random()**1.5)*ss*scale, k))
    drops(260, [0], [1.0], 6, 14)
    drops(1500, [1, 2, 3, 4, 5, 6, 0], [0.24, 0.22, 0.12, 0.16, 0.10, 0.10, 0.06], 9, 26)
    ops.append(('wave', 'x', 11*ss*scale, 170*ss*scale, 0.0))
    ops.append(('wave', 'y', 7*ss*scale, 240*ss*scale, 1.3))
    drops(50, [1, 2, 3, 6], [0.3, 0.3, 0.2, 0.2], 3, 8)
    yy, xx = np.mgrid[0:H2, 0:W2].astype(np.float64)
    qx, qy = xx.copy(), yy.copy()
    col = np.full((H2, W2), -1, np.int16)
    for op in reversed(ops):
        if op[0] == 'wave':
            _, ax, A, lam, ph = op
            if ax == 'x': qx -= A*np.sin(2*np.pi*qy/lam + ph)
            else: qy -= A*np.sin(2*np.pi*qx/lam + ph)
            continue
        if op[0] == 'tine':
            _, px, py, mx, my, z, c = op
            d = np.abs((qx-px)*(-my) + (qy-py)*mx)
            disp = z*np.exp(-d/c)
            qx -= disp*mx; qy -= disp*my
        else:
            _, cx, cy, rr, k = op
            un = col < 0
            dx, dy = qx-cx, qy-cy
            d2 = dx*dx + dy*dy
            inside = un & (d2 < rr*rr)
            col[inside] = k
            out = un & ~inside
            f = np.sqrt(np.clip(1 - rr*rr/np.maximum(d2, 1e-9), 0, 1))
            qx = np.where(out, cx + dx*f, qx); qy = np.where(out, cy + dy*f, qy)
    col[col < 0] = 0
    P = np.array(pal, np.float32)
    rgb = P[col]
    # soft edges via downsample
    from PIL import Image
    img = np.stack([np.asarray(Image.fromarray(rgb[..., i]).resize((w, h), Image.LANCZOS)) for i in range(3)], -1)
    return np.clip(img, 0, 1)

if __name__ == "__main__":
    import sys
    m = marble(820, 600)
    save(m, sys.argv[1], q=86)
