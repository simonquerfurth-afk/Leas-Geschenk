"""Vector art of the front board (units 300 x HU, original HU = 410). Groups: gold, blind, brass, rivets.
   Taller boards: frame and spacing grow, title, heart/wreath and name keep their size (blocks move apart).
   Shorter boards: the inner art is scaled down a little so it fits."""
import numpy as np, json
from heart import build, sparkle, f

CX = 162.0

def frame_dots(x1, y1, x2, y2, step=3.6, r=0.78):
    out = []
    for (ax, ay, bx, by) in [(x1, y1, x2, y1), (x2, y1, x2, y2), (x2, y2, x1, y2), (x1, y2, x1, y1)]:
        L = np.hypot(bx-ax, by-ay); n = int(round(L/step))
        for i in range(n):
            t = i/n
            out.append(f'<circle cx="{f(ax+(bx-ax)*t)}" cy="{f(ay+(by-ay)*t)}" r="{r}"/>')
    return "".join(out)

def leaf(px, py, ang, L, Wd):
    """pointed leaf with its base at (px,py), pointing along ang (radians)."""
    ca, sa = np.cos(ang), np.sin(ang)
    def P(u, v):  # u along leaf, v across
        return px + ca*u - sa*v, py + sa*u + ca*v
    b = P(0, 0); t = P(L, 0)
    c1 = P(L*0.22, Wd*0.80); c2 = P(L*0.70, Wd*0.86)
    c3 = P(L*0.70, -Wd*0.86); c4 = P(L*0.22, -Wd*0.80)
    v0 = P(L*0.16, 0); v1 = P(L*0.80, 0)
    return (f'<path d="M{f(b[0])} {f(b[1])}C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(t[0])} {f(t[1])}'
            f'C{f(c3[0])} {f(c3[1])} {f(c4[0])} {f(c4[1])} {f(b[0])} {f(b[1])}Z" stroke="none"/>'
            f'<path d="M{f(v0[0])} {f(v0[1])}L{f(v1[0])} {f(v1[1])}" stroke="#000" stroke-width=".42" stroke-linecap="round" fill="none" class="vein"/>')

def branch(side, cx=CX, cy=262, rx=66, ry=60, a0=90, a1=224, n=9):
    """laurel branch on one side (side=-1 left, +1 right). Stem + leaves attached to it."""
    A = np.radians(np.linspace(a0, a1, 200))
    xs = cx + side*(-1)*rx*np.cos(A)*(-1)  # left: cos negative region
    xs = cx + rx*np.cos(A) if side < 0 else cx - rx*np.cos(A)
    ys = cy + ry*np.sin(A)
    stem = "M" + " L".join(f"{f(x)} {f(y)}" for x, y in zip(xs[::4], ys[::4]))
    parts = [f'<path d="{stem}" fill="none" stroke-width="1.15" stroke-linecap="round"/>']
    # leaves
    ts = np.linspace(0.12, 0.90, n)
    for i, t in enumerate(ts):
        k = int(t*199)
        x, y = xs[k], ys[k]
        dx, dy = xs[min(k+1, 199)]-xs[max(k-1, 0)], ys[min(k+1, 199)]-ys[max(k-1, 0)]
        tang = np.arctan2(dy, dx)
        size = 1.0 - 0.36*t
        L, Wd = 11.5*size, 3.7*size
        for s in (+1, -1):
            # offset the base slightly so pairs alternate a little along the stem
            kk = min(199, k + (3 if s > 0 else 0))
            bx, by = xs[kk], ys[kk]
            parts.append(leaf(bx, by, tang + s*np.radians(33), L, Wd))
    # terminal leaf at the tip, continuing the stem
    dx, dy = xs[-1]-xs[-6], ys[-1]-ys[-6]
    parts.append(leaf(xs[-1], ys[-1], np.arctan2(dy, dx), 8.6, 2.9))
    return "".join(parts)

HU = 410.0

def blocks():
    """vertical offsets of the three blocks (title, heart with wreath, name) for the current HU"""
    k = (HU - 44)/366
    if k >= 1:  # taller board: blocks move apart, each block keeps its size
        Y = lambda y: 22 + (y - 22)*k
        return Y(130) - 130, Y(262) - 262, Y(358) - 358, 1.0
    return 0.0, 0.0, 0.0, k

def gold_group():
    hp = build(outer_w=6.0, inner_w=2.2)
    heart = "".join(hp.values()).replace("{C}", "#fff")
    s = 0.5
    dt, dh, dn, sc = blocks()
    hx, hy = CX - 100*s, 262 - 104*s
    g = []
    g.append(f'<rect x="44" y="22" width="236" height="{f(HU-44)}" fill="none" stroke="#fff" stroke-width="1.5"/>')
    g.append(f'<g fill="#fff">{frame_dots(49, 27, 275, HU-27)}</g>')
    for (x, y) in [(59, 37), (265, 37), (59, HU-37), (265, HU-37)]:
        g.append(f'<path d="{sparkle(x, y, 4.4)}" fill="#fff"/>')
    c = []
    t = []
    t.append(f'<text x="{CX}" y="104" text-anchor="middle" font-family="IM Fell English SC" font-size="28.6" letter-spacing=".6" fill="#fff">Herzen</text>')
    t.append(f'<text x="{CX}" y="136" text-anchor="middle" font-family="IM Fell English SC" font-size="28.6" letter-spacing=".6" fill="#fff">im Gleichtakt</text>')
    # rule with a small lozenge
    t.append(f'<path d="M{CX-46} 155.6 Q{CX-26} 154.4 {CX-7} 155.6 Q{CX-26} 156.8 {CX-46} 155.6Z M{CX+46} 155.6 Q{CX+26} 154.4 {CX+7} 155.6 Q{CX+26} 156.8 {CX+46} 155.6Z" fill="#fff"/>')
    t.append(f'<path d="M{CX} 152.4 L{CX+3.2} 155.6 L{CX} 158.8 L{CX-3.2} 155.6Z" fill="#fff"/>')
    h = []
    h.append(f'<g transform="translate({f(hx)} {f(hy)}) scale({s})">{heart}</g>')
    h.append(f'<g fill="#fff" stroke="#fff">{branch(-1)}{branch(+1)}</g>')
    h.append(f'<circle cx="{CX}" cy="322" r="2.3" fill="#fff"/>')
    h.append(f'<path d="{sparkle(CX, 201.5, 4.0)}" fill="#fff"/>')
    n = f'<text x="{CX}" y="358" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-weight="500" font-size="16" fill="#fff">für Lea</text>'
    mv = lambda parts, d: "".join(parts) if d == 0 else f'<g transform="translate(0 {f(d)})">{"".join(parts)}</g>'
    c = mv(t, dt) + mv(h, dh) + mv([n], dn)
    if sc < 1:
        c = f'<g transform="translate({CX} {f(HU/2)}) scale({f(sc)}) translate({-CX} -205)">{c}</g>'
    g.append(c)
    return "".join(g)

def blind_group():
    return (f'<rect x="34" y="12" width="254" height="{f(HU-24)}" fill="none" stroke="#fff" stroke-width="1.3"/>'
            f'<rect x="37.6" y="15.6" width="246.8" height="{f(HU-31.2)}" fill="none" stroke="#fff" stroke-width=".55"/>')

BRASS_TR = ("M252 0 L300 0 L300 48 C293 46.5 286.5 40 284 32.5 C279 31 275 27.5 273 22.5 "
            "C266.5 21 259.5 13.5 257 7 C255 4.5 253.4 2.3 252 0Z")
RIVETS_TR = [(291.5, 9.5), (279.5, 7.0), (294.0, 21.5)]

def brass_group():
    tr = f'<path d="{BRASS_TR}" fill="#fff"/>'
    br = f'<g transform="translate(0 {f(HU)}) scale(1 -1)">{tr}</g>'
    return tr + br

def rivets():
    pts = RIVETS_TR + [(x, HU-y) for x, y in RIVETS_TR]
    return pts

def svg(which):
    body = {"gold": gold_group, "blind": blind_group, "brass": brass_group}[which]()
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 {f(HU)}" width="100%" height="100%" preserveAspectRatio="none">{body}</svg>'

if __name__ == "__main__":
    import sys
    out = sys.argv[1]
    if len(sys.argv) > 2: HU = float(sys.argv[2])                       # board height in units (width 300)
    FONTS = sys.argv[3] if len(sys.argv) > 3 else "/fonts/fonts.css"
    for which in ("gold", "blind", "brass"):
        html = (f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{FONTS}"><style>html,body{{margin:0;background:#000}}'
                f'svg{{display:block;width:100vw;height:100vh}}</style></head><body>{svg(which)}</body></html>')
        open(f"{out}/cover-{which}.html", "w").write(html)
    json.dump({"rivets": rivets()}, open(f"{out}/cover-meta.json", "w"))
    # preview of the art in colour
    allsvg = svg("gold").replace("#fff", "#d9b25c").replace('stroke="#000"','stroke="#3b2314"')
    open(f"{out}/cover-art-preview.html", "w").write(
        f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{FONTS}"><style>html,body{{margin:0;background:#3b2314}}svg{{display:block;width:100vw;height:100vh}}</style></head><body>{allsvg}</body></html>')
