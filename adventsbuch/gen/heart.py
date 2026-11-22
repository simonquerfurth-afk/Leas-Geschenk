"""Heart motif A ("Träumendes Auge"), redrawn so every line either joins cleanly or keeps a clear gap.
Outputs SVG markup (viewBox 0 0 200 204) with a colour placeholder {C}."""
import numpy as np

def cubic(p0, p1, p2, p3, n):
    t = np.linspace(0, 1, n)[:, None]
    p0, p1, p2, p3 = map(np.array, (p0, p1, p2, p3))
    return (1-t)**3*p0 + 3*(1-t)**2*t*p1 + 3*(1-t)*t**2*p2 + t**3*p3

def quad(p0, c, p2, t):
    t = np.asarray(t)[:, None]
    p0, c, p2 = map(np.array, (p0, c, p2))
    return (1-t)**2*p0 + 2*(1-t)*t*c + t**2*p2

def quad_d(p0, c, p2, t):
    t = np.asarray(t)[:, None]
    p0, c, p2 = map(np.array, (p0, c, p2))
    return 2*(1-t)*(c-p0) + 2*t*(p2-c)

def f(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s

def poly_to_path(pts, closed=False):
    """Catmull-Rom through points -> cubic Bezier path (smooth, compact)."""
    pts = np.asarray(pts)
    n = len(pts)
    d = f"M{f(pts[0,0])} {f(pts[0,1])}"
    for i in range(n-1):
        p0 = pts[i-1] if i > 0 else (pts[-2] if closed else pts[i])
        p1, p2 = pts[i], pts[i+1]
        p3 = pts[i+2] if i+2 < n else (pts[1] if closed else pts[i+1])
        c1 = p1 + (p2-p0)/6
        c2 = p2 - (p3-p1)/6
        d += f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}"
    return d + ("Z" if closed else "")

def resample(pts, step):
    pts = np.asarray(pts)
    seg = np.r_[0, np.cumsum(np.hypot(*np.diff(pts, axis=0).T))]
    s = np.arange(0, seg[-1], step)
    s = np.r_[s, seg[-1]]
    return np.c_[np.interp(s, seg, pts[:, 0]), np.interp(s, seg, pts[:, 1])]

# ---------- outer contour (unchanged shape) ----------
OUTER = ("M100 176 C34 128 8 94 8 60 C8 32 30 12 56 12 C76 12 92 24 100 40 "
         "C108 24 124 12 144 12 C170 12 192 32 192 60 C192 94 166 128 100 176Z")

# left half of the outer contour, tip -> notch, densely sampled
left = np.vstack([cubic((100,176),(34,128),(8,94),(8,60),400),
                  cubic((8,60),(8,32),(30,12),(56,12),400)[1:],
                  cubic((56,12),(76,12),(92,24),(100,40),400)[1:]])

def inner_half(off=12.5, stop_x=86.0, curl_r=6.2, turns=1.15):
    d = np.gradient(left, axis=0)
    d /= np.hypot(d[:, 0], d[:, 1])[:, None]
    nrm = np.c_[-d[:, 1], d[:, 0]]          # inward normal for this travel direction
    pts = left + off*nrm
    # begin exactly on the centre line (bottom V of the inner contour)
    k = np.argmax(pts[:, 0] < 100)
    a, b = pts[k-1], pts[k]
    u = (100-a[0])/(b[0]-a[0])
    pts = np.vstack([[100, a[1]+u*(b[1]-a[1])], pts[k:]])
    # walk until we come down toward the notch and reach stop_x
    keep = []
    passed_top = False
    for i, p in enumerate(pts):
        if p[1] < 40: passed_top = True
        if passed_top and p[0] >= stop_x and i > 10:
            break
        keep.append(p)
    pts = np.array(keep)
    pts = resample(pts, 2.0)
    # volute: keep turning to the right (clockwise on screen) with shrinking radius
    p = pts[-1]; h = pts[-1]-pts[-2]; h /= np.hypot(*h)
    ang = np.arctan2(h[1], h[0])
    curl = []
    steps = 90
    for k in range(1, steps+1):
        u = k/steps
        r = curl_r*(1-0.62*u)
        ang += (turns*2*np.pi/steps)
        p = p + np.array([np.cos(ang), np.sin(ang)])*(2*np.pi*r*turns/steps)
        curl.append(p.copy())
    return np.vstack([pts, np.array(curl)])

def mirror(pts):
    q = np.array(pts, dtype=float).copy(); q[:, 0] = 200-q[:, 0]; return q

def tapered(center, w0, w1, round_start=False):
    """Filled outline around a centreline whose width goes w0 -> w1."""
    c = np.asarray(center)
    d = np.gradient(c, axis=0); d /= np.hypot(d[:, 0], d[:, 1])[:, None]
    n = np.c_[-d[:, 1], d[:, 0]]
    t = np.linspace(0, 1, len(c))[:, None]
    w = (w0 + (w1-w0)*t**0.9)/2
    a = c + n*w; b = c - n*w
    outline = np.vstack([a, b[::-1]])
    return poly_to_path(resample(outline, 1.8), closed=True)

def tapered2(center, w_end, w_mid):
    c = np.asarray(center)
    d = np.gradient(c, axis=0); d /= np.hypot(d[:, 0], d[:, 1])[:, None]
    n = np.c_[-d[:, 1], d[:, 0]]
    t = np.linspace(0, 1, len(c))
    w = (w_end + (w_mid-w_end)*np.sin(np.pi*t)**0.7)/2
    a = c + n*w[:, None]; b = c - n*w[:, None]
    return poly_to_path(resample(np.vstack([a, b[::-1]]), 2.0), closed=True)

def eye(cx=100, cy=92):
    P0, C1, P2 = (cx-44, cy-6), (cx, cy+30), (cx+44, cy-6)
    t = np.linspace(0, 1, 120)
    lidc = quad(P0, C1, P2, t)
    # wing: continues from the right end, sweeping up and out
    tw = np.linspace(0, 1, 40)
    wing = quad((cx+44, cy-6), (cx+53, cy-9), (cx+57, cy-19), tw)[1:]
    centre = np.vstack([lidc, wing])
    s = np.r_[np.linspace(0, 1, len(lidc)), np.ones(len(wing)-0)]
    # width profile: thin at left end, full in middle, tapering out along the wing
    L = len(centre); idx = np.arange(L)
    wl = np.interp(idx, [0, 18, 60, 105, 119, L-1], [0.4, 4.4, 6.4, 5.4, 4.4, 0.6])
    d = np.gradient(centre, axis=0); d /= np.hypot(d[:, 0], d[:, 1])[:, None]
    n = np.c_[-d[:, 1], d[:, 0]]
    a = centre + n*(wl/2)[:, None]; b = centre - n*(wl/2)[:, None]
    lid = poly_to_path(resample(np.vstack([a, b[::-1]]), 1.6), closed=True)
    # crease: parallel arc above the lid, clearly separate
    tc = np.linspace(0.22, 0.78, 56)
    cp = quad(P0, C1, P2, tc); cd = quad_d(P0, C1, P2, tc)
    cd /= np.hypot(cd[:, 0], cd[:, 1])[:, None]
    up = np.c_[cd[:, 1], -cd[:, 0]]        # pointing up/away from the lashes
    offs = 4.8 + 4.4*np.sin(np.pi*(tc-0.22)/0.56)
    crease = cp + up*offs[:, None]
    crease_d = tapered2(crease, 0.3, 1.45)
    # lashes: from the lower edge of the lid, fanning outward, tapered
    lashes = []
    ts = np.linspace(0.175, 0.805, 7)
    for i, tt in enumerate(ts):
        p = quad(P0, C1, P2, [tt])[0]; dd = quad_d(P0, C1, P2, [tt])[0]; dd /= np.hypot(*dd)
        down = np.array([-dd[1], dd[0]])     # away from the crease
        spread = (tt-0.5)*1.5
        L = 13.5*(0.86+0.28*np.sin(np.pi*tt))
        base = p + down*2.2
        tip = base + down*L + dd*spread*L*0.85
        ctrl = base + down*L*0.62 + dd*spread*L*0.15
        pts = quad(base, ctrl, tip, np.linspace(0, 1, 24))
        lashes.append(tapered(pts, 2.7, 0.5))
    return lid, crease_d, lashes

def sparkle(x, y, r):
    k = 0.2
    return (f"M{f(x)} {f(y-r)}Q{f(x+r*k)} {f(y-r*k)} {f(x+r)} {f(y)}Q{f(x+r*k)} {f(y+r*k)} {f(x)} {f(y+r)}"
            f"Q{f(x-r*k)} {f(y+r*k)} {f(x-r)} {f(y)}Q{f(x-r*k)} {f(y-r*k)} {f(x)} {f(y-r)}Z")

TIP = "M100 175q-3.6 9.2-11.6 12.6q7.8 2.3 11.6 8.4q3.8-6.1 11.6-8.4q-8-3.4-11.6-12.6z"

def build(outer_w=6.0, inner_w=1.7):
    li = inner_half()
    ri = mirror(li)
    full = np.vstack([li[::-1], ri[1:]])
    inner_l = poly_to_path(resample(full, 2.4))
    inner_r = None
    lid, crease, lashes = eye()
    parts = {
        "outer": f'<path d="{OUTER}" fill="none" stroke="{{C}}" stroke-width="{outer_w}" stroke-linejoin="round"/>',
        "inner": f'<path d="{inner_l}" fill="none" stroke="{{C}}" stroke-width="{inner_w}" stroke-linecap="round" stroke-linejoin="round"/>',
        "eye": f'<path d="{lid}" fill="{{C}}"/>' + "".join(f'<path d="{l}" fill="{{C}}"/>' for l in lashes),
        "sparkle": f'<path d="{sparkle(150, 53, 8.5)}" fill="{{C}}"/><path d="{sparkle(168, 64, 4.2)}" fill="{{C}}"/>',
        "tip": f'<path d="{TIP}" fill="{{C}}"/>',
    }
    return parts

if __name__ == "__main__":
    import sys, json
    p = build()
    svg = "".join(p.values())
    json.dump({"svg": svg, "parts": p}, open(sys.argv[1], "w"))
    print(len(svg), "chars")
