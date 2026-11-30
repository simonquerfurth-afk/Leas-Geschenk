"""Einband „Die Prinzessin und der Narr“ (Einheiten: 300 breit x H hoch).
Motiv: zwei Tarotkarten – links die Prinzessin (Krone), rechts der Narr (Narrenkappe) – und dazwischen ein
geschlossenes Auge: die beiden sehen sich nicht. Gruppen: gold (Prägung), blind (Blindprägung), brass (Ecken).
Aufruf: python3 cover_art2.py <outdir> <H> <fontdir>"""
import numpy as np, json, sys
from heart import sparkle, f

CX = 162.0
W = "#fff"

def frame_dots(x1, y1, x2, y2, step=3.6, r=0.78):
    out = []
    for (ax, ay, bx, by) in [(x1, y1, x2, y1), (x2, y1, x2, y2), (x2, y2, x1, y2), (x1, y2, x1, y1)]:
        L = np.hypot(bx-ax, by-ay); n = int(round(L/step))
        for i in range(n):
            t = i/n
            out.append(f'<circle cx="{f(ax+(bx-ax)*t)}" cy="{f(ay+(by-ay)*t)}" r="{r}"/>')
    return "".join(out)

def lozenge(x, y, rx, ry):
    return f'<path d="M{f(x)} {f(y-ry)}L{f(x+rx)} {f(y)}L{f(x)} {f(y+ry)}L{f(x-rx)} {f(y)}Z" fill="{W}" stroke="none"/>'

CW, CH = 60.0, 100.0   # Kartengröße

def card(kind):
    """Eine Tarotkarte, Mitte (0,0). Strichzeichnung in Weiß (wird zur Goldprägung)."""
    w2, h2 = CW/2, CH/2
    g = [f'<rect x="{-w2}" y="{-h2}" width="{CW}" height="{CH}" rx="4" fill="none" stroke-width="1.5"/>',
         f'<rect x="{-w2+3.6}" y="{-h2+3.6}" width="{CW-7.2}" height="{CH-7.2}" rx="1.6" fill="none" stroke-width=".55"/>']
    # Kopf: kleiner Stern zwischen zwei Strichen; Fuß: Namensband
    g.append(f'<path d="{sparkle(0, -h2+11, 3.4)}" fill="{W}" stroke="none"/>')
    g.append(f'<path d="M-15 {f(-h2+11)}H-6M6 {f(-h2+11)}H15" stroke-width=".55"/>')
    by = h2-15
    g.append(f'<path d="M{-w2+7} {by-5}H{w2-7}M{-w2+7} {by+5}H{w2-7}" stroke-width=".55"/>')
    name = "Die Prinzessin" if kind == "p" else "Der Narr"
    fs = 6.2 if kind == "p" else 7.0
    g.append(f'<text x="0" y="{f(by+2.1)}" text-anchor="middle" font-family="IM Fell English SC" font-size="{fs}" letter-spacing=".25" fill="{W}" stroke="none">{name}</text>')
    # Bild: Krone bzw. Narrenkappe auf gleichem Stirnband, darunter feine Bogenlinie
    oy = -1
    art_from = len(g)
    band = (f'<path d="M-17 {oy+6}H17M-17 {oy+11}H17M-17 {oy+6}V{oy+11}M17 {oy+6}V{oy+11}" stroke-width="1.2"/>')
    g.append(band)
    if kind == "p":
        pts = [(-17, 6), (-20, -12), (-9.5, -2.5), (0, -21), (9.5, -2.5), (20, -12), (17, 6)]
        d = "M" + "L".join(f"{f(x)} {f(y+oy)}" for x, y in pts)
        g.append(f'<path d="{d}" fill="none" stroke-width="1.3" stroke-linejoin="round"/>')
        for x, y, r in [(-20, -14.6, 2.0), (0, -24, 2.3), (20, -14.6, 2.0)]:
            g.append(f'<circle cx="{x}" cy="{f(y+oy)}" r="{r}" fill="{W}" stroke="none"/>')
        g.append(lozenge(0, oy+1.2, 2.6, 3.8))
        g.append(f'<circle cx="-8.6" cy="{f(oy+3)}" r="1.1" fill="{W}" stroke="none"/><circle cx="8.6" cy="{f(oy+3)}" r="1.1" fill="{W}" stroke="none"/>')
        for x in (-11.5, -5.8, 0, 5.8, 11.5):
            g.append(f'<circle cx="{x}" cy="{f(oy+8.5)}" r=".8" fill="{W}" stroke="none"/>')
    else:
        # Narrenkappe: zwei Zipfel fallen nach außen herab, der mittlere kippt nach rechts; Schellen an den Spitzen
        L = (f"M-16 {f(oy+6)}C-17 {f(oy-6)} -20 {f(oy-15)} -25 {f(oy-15)}C-29 {f(oy-15)} -31 {f(oy-10)} -30 {f(oy-4)}"
             f"C-27 {f(oy-9)} -22 {f(oy-9)} -18 {f(oy-5)}C-13 {f(oy-1)} -8 {f(oy+2)} -6 {f(oy+6)}")
        C = (f"M-6.5 {f(oy+6)}C-7 {f(oy-6)} -4 {f(oy-17)} 3 {f(oy-21)}C8 {f(oy-24)} 13 {f(oy-21)} 13 {f(oy-16)}"
             f"C9 {f(oy-18)} 5 {f(oy-15)} 5 {f(oy-8)}C5 {f(oy-3)} 6.5 {f(oy+2)} 6.5 {f(oy+6)}")
        R = (f"M16 {f(oy+6)}C17 {f(oy-6)} 20 {f(oy-15)} 25 {f(oy-15)}C29 {f(oy-15)} 31 {f(oy-10)} 30 {f(oy-4)}"
             f"C27 {f(oy-9)} 22 {f(oy-9)} 18 {f(oy-5)}C13 {f(oy-1)} 8 {f(oy+2)} 6 {f(oy+6)}")
        for d in (L, C, R):
            g.append(f'<path d="{d}" transform="scale(.74 1)" fill="none" stroke-width="1.45" stroke-linejoin="round"/>')
        for x, y in [(-30*.74, -1), (13.4*.74, -13), (30*.74, -1)]:
            g.append(f'<circle cx="{x}" cy="{f(y+oy)}" r="2.4" fill="none" stroke-width="1.1"/>')
            g.append(f'<path d="M{f(x-1)} {f(y+oy+.7)}H{f(x+1)}" stroke-width=".6"/>')
        for x in (-11.5, -5.8, 0, 5.8, 11.5):
            g.append(lozenge(x, oy+8.5, 1.3, 1.9))
    g[art_from:] = [f'<g transform="translate(0 -1) scale(1.1)">{"".join(g[art_from:])}</g>']
    # feine Linie unter dem Bild (Boden), mit zwei Pünktchen
    g.append(f'<path d="M-14 21Q0 25 14 21" fill="none" stroke-width=".6"/>')
    g.append(f'<circle cx="-18" cy="21.6" r=".8" fill="{W}" stroke="none"/><circle cx="18" cy="21.6" r=".8" fill="{W}" stroke="none"/>')
    return f'<g fill="none" stroke="{W}" stroke-linecap="round">{"".join(g)}</g>'

def closed_eye():
    """Geschlossenes Auge, Mitte (0,0): Lidbogen nach unten, Wimpern nach unten, Stern darüber."""
    g = ['<path d="M-15 -2Q0 11 15 -2" fill="none" stroke-width="1.7"/>']
    # Wimpern entlang des Bogens
    for t in np.linspace(0.18, 0.82, 5):
        x = (1-t)**2*-15 + 2*(1-t)*t*0 + t**2*15
        y = (1-t)**2*-2 + 2*(1-t)*t*11 + t**2*-2
        dx, dy = 2*(1-t)*(15) + 2*t*(15), 2*(1-t)*(13) + 2*t*(-13)
        nx, ny = -dy, dx; n = np.hypot(nx, ny); nx, ny = nx/n, ny/n
        if ny < 0: nx, ny = -nx, -ny
        g.append(f'<path d="M{f(x)} {f(y)}L{f(x+nx*5.2)} {f(y+ny*5.2)}" stroke-width="1"/>')
    g.append(f'<path d="{sparkle(0, -22, 3.6)}" fill="{W}" stroke="none"/>')
    g.append(lozenge(0, 22, 1.8, 2.6))
    return f'<g fill="none" stroke="{W}" stroke-linecap="round">{"".join(g)}</g>'

def motif():
    """Beide Karten (leicht nach außen gekippt) und das Auge; lokale Mitte (0,0), ca. 186 x 112."""
    return (f'<g transform="translate(-60 0) rotate(-5)">{card("p")}</g>'
            f'<g transform="translate(60 0) rotate(5)">{card("n")}</g>'
            f'<g transform="scale(1.25)">{closed_eye()}</g>')

def layout(H):
    y1 = 22 + max(52, (H-44)*0.2)
    y2 = y1 + 31
    rule = y2 + 18
    fl = H - 52
    top, bot = rule + 10, fl - 20
    s = min(1.08, (bot-top)/118)
    my = (top+bot)/2
    return y1, y2, rule, fl, s, my

def gold_group(H):
    y1, y2, rule, fl, s, my = layout(H)
    g = [f'<rect x="44" y="22" width="236" height="{H-44}" fill="none" stroke="{W}" stroke-width="1.5"/>',
         f'<g fill="{W}">{frame_dots(49, 27, 275, H-27)}</g>']
    for (x, y) in [(59, 37), (265, 37), (59, H-37), (265, H-37)]:
        g.append(f'<path d="{sparkle(x, y, 4.4)}" fill="{W}"/>')
    g.append(f'<text x="{CX}" y="{f(y1)}" text-anchor="middle" font-family="IM Fell English SC" font-size="27" letter-spacing=".5" fill="{W}">Die Prinzessin</text>')
    g.append(f'<text x="{CX}" y="{f(y2)}" text-anchor="middle" font-family="IM Fell English SC" font-size="27" letter-spacing=".5" fill="{W}">und der Narr</text>')
    g.append(f'<path d="M{CX-46} {f(rule)} Q{CX-26} {f(rule-1.2)} {CX-7} {f(rule)} Q{CX-26} {f(rule+1.2)} {CX-46} {f(rule)}Z M{CX+46} {f(rule)} Q{CX+26} {f(rule-1.2)} {CX+7} {f(rule)} Q{CX+26} {f(rule+1.2)} {CX+46} {f(rule)}Z" fill="{W}"/>')
    g.append(f'<path d="M{CX} {f(rule-3.2)} L{CX+3.2} {f(rule)} L{CX} {f(rule+3.2)} L{CX-3.2} {f(rule)}Z" fill="{W}"/>')
    g.append(f'<g transform="translate({f(CX)} {f(my)}) scale({s:.3f})">{motif()}</g>')
    g.append(f'<text x="{CX}" y="{f(fl)}" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-weight="500" font-size="16" fill="{W}">für Lea</text>')
    return "".join(g)

def blind_group(H):
    return (f'<rect x="34" y="12" width="254" height="{H-24}" fill="none" stroke="{W}" stroke-width="1.3"/>'
            f'<rect x="37.6" y="15.6" width="246.8" height="{H-31.2}" fill="none" stroke="{W}" stroke-width=".55"/>')

BRASS_TR = ("M252 0 L300 0 L300 48 C293 46.5 286.5 40 284 32.5 C279 31 275 27.5 273 22.5 "
            "C266.5 21 259.5 13.5 257 7 C255 4.5 253.4 2.3 252 0Z")
RIVETS_TR = [(291.5, 9.5), (279.5, 7.0), (294.0, 21.5)]

def brass_group(H):
    tr = f'<path d="{BRASS_TR}" fill="{W}"/>'
    return tr + f'<g transform="translate(0 {H}) scale(1 -1)">{tr}</g>'

def svg(which, H):
    body = {"gold": gold_group, "blind": blind_group, "brass": brass_group}[which](H)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 {H}" width="100%" height="100%" preserveAspectRatio="none">{body}</svg>'

if __name__ == "__main__":
    out, H, fontdir = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    ff = (f'@font-face{{font-family:"IM Fell English SC";src:url(file://{fontdir}/im-fell-english-sc-latin-400-normal.woff2)}}'
          f'@font-face{{font-family:"Cormorant Garamond";font-style:italic;font-weight:500;src:url(file://{fontdir}/cormorant-garamond-latin-500-italic.woff2)}}')
    for which in ("gold", "blind", "brass"):
        html = (f'<!doctype html><html><head><meta charset="utf-8"><style>{ff}html,body{{margin:0;background:#000}}'
                f'svg{{display:block;width:100vw;height:100vh}}</style></head><body>{svg(which, H)}</body></html>')
        open(f"{out}/cover-{which}.html", "w").write(html)
    json.dump({"rivets": RIVETS_TR + [(x, H-y) for x, y in RIVETS_TR]}, open(f"{out}/cover-meta.json", "w"))
    prev = svg("gold", H).replace(W, "#d9b25c")
    open(f"{out}/preview.html", "w").write(f'<!doctype html><html><head><meta charset="utf-8"><style>{ff}html,body{{margin:0;background:#3b2314}}svg{{display:block;width:100vw;height:100vh}}</style></head><body>{prev}</body></html>')
