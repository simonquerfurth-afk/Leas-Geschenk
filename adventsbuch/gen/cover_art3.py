"""Einband, zweite Fassung: Fächer aus drei Tarotkarten.
Hinten in der Mitte die Karte mit dem geschlossenen Auge (VI), davor links die Prinzessin (III), rechts der Narr (0).
Jede Karte: Rahmen, Zahl oben, Bogenfenster mit Strahlenkranz, Bild, Namensband unten.
Nutzt Titel, Rahmen und Messingecken aus cover_art2. Aufruf: python3 cover_art3.py <outdir> <H> <fontdir>"""
import numpy as np, json, sys
import cover_art2 as base
from heart import sparkle, f

W = "#fff"
CW, CH = 60.0, 100.0

def crown():
    g = ['<path d="M-17 6H17M-17 11H17M-17 6V11M17 6V11" stroke-width="1.2"/>']
    pts = [(-17, 6), (-20, -12), (-9.5, -2.5), (0, -21), (9.5, -2.5), (20, -12), (17, 6)]
    g.append('<path d="M' + "L".join(f"{f(x)} {f(y)}" for x, y in pts) + '" stroke-width="1.3" stroke-linejoin="round"/>')
    for x, y, r in [(-20, -14.6, 2.0), (0, -24, 2.3), (20, -14.6, 2.0)]:
        g.append(f'<circle cx="{x}" cy="{f(y)}" r="{r}" fill="{W}" stroke="none"/>')
    g.append(base.lozenge(0, 1.2, 2.6, 3.8))
    g.append(f'<circle cx="-8.6" cy="3" r="1.1" fill="{W}" stroke="none"/><circle cx="8.6" cy="3" r="1.1" fill="{W}" stroke="none"/>')
    for x in (-11.5, -5.8, 0, 5.8, 11.5):
        g.append(f'<circle cx="{x}" cy="8.5" r=".8" fill="{W}" stroke="none"/>')
    return "".join(g)

def cap():
    L = ("M-16 6C-17 -6 -20 -15 -25 -15C-29 -15 -31 -10 -30 -4"
         "C-27 -9 -22 -9 -18 -5C-13 -1 -8 2 -6 6")
    C = ("M-6.5 6C-7 -6 -4 -17 3 -21C8 -24 13 -21 13 -16"
         "C9 -18 5 -15 5 -8C5 -3 6.5 2 6.5 6")
    R = ("M16 6C17 -6 20 -15 25 -15C29 -15 31 -10 30 -4"
         "C27 -9 22 -9 18 -5C13 -1 8 2 6 6")
    g = ['<path d="M-17 6H17M-17 11H17M-17 6V11M17 6V11" stroke-width="1.2"/>']
    for d in (L, C, R):
        g.append(f'<path d="{d}" transform="scale(.74 1)" stroke-width="1.45" stroke-linejoin="round"/>')
    for x, y in [(-30*.74, -1), (13.4*.74, -13), (30*.74, -1)]:
        g.append(f'<circle cx="{f(x)}" cy="{y}" r="2.4" stroke-width="1.1"/>')
        g.append(f'<path d="M{f(x-1)} {f(y+.7)}H{f(x+1)}" stroke-width=".6"/>')
    for x in (-11.5, -5.8, 0, 5.8, 11.5):
        g.append(base.lozenge(x, 8.5, 1.3, 1.9))
    return "".join(g)

def eye():
    g = ['<path d="M-15 -2Q0 11 15 -2" stroke-width="1.7"/>']
    for t in np.linspace(0.18, 0.82, 5):
        x = (1-t)**2*-15 + t**2*15
        y = (1-t)**2*-2 + 2*(1-t)*t*11 + t**2*-2
        dx, dy = 30.0, 2*(1-t)*13 + 2*t*-13
        nx, ny = -dy, dx; n = np.hypot(nx, ny); nx, ny = nx/n, ny/n
        if ny < 0: nx, ny = -nx, -ny
        g.append(f'<path d="M{f(x)} {f(y)}L{f(x+nx*5.2)} {f(y+ny*5.2)}" stroke-width="1"/>')
    g.append(base.lozenge(0, 17, 1.6, 2.4))
    return f'<g transform="translate(0 -4) scale(1.15)">{"".join(g)}</g>'

ARCH_T, ARCH_B, ARCH_W = -24.0, 24.0, 20.5   # Bogenfenster: Oberkante (Scheitel), Unterkante, halbe Breite

def card(kind, cid):
    w2, h2 = CW/2, CH/2
    num, name, art = {"p": ("III", "Die Prinzessin", crown()),
                      "n": ("0", "Der Narr", cap()),
                      "e": ("VI", None, eye())}[kind]
    g = []
    # Kartenkörper deckt alles dahinter ab (schwarz = keine Prägung), dann die Ränder
    g.append(f'<rect x="{-w2-2.2}" y="{-h2-2.2}" width="{CW+4.4}" height="{CH+4.4}" rx="5.6" fill="#000" stroke="none"/>')
    g.append(f'<rect x="{-w2}" y="{-h2}" width="{CW}" height="{CH}" rx="4" fill="#000" stroke-width="1.5"/>')
    g.append(f'<rect x="{-w2+3.4}" y="{-h2+3.4}" width="{CW-6.8}" height="{CH-6.8}" rx="1.6" stroke-width=".55"/>')
    for sx in (-1, 1):
        for sy in (-1, 1):
            g.append(f'<circle cx="{f(sx*(w2-6.6))}" cy="{f(sy*(h2-6.6))}" r=".9" fill="{W}" stroke="none"/>')
    # Zahl oben
    if num == "0":
        g.append(f'<ellipse cx="0" cy="{f(-h2+10.6)}" rx="2.1" ry="2.9" stroke-width=".95"/>')
    else:
        g.append(f'<text x="0" y="{f(-h2+13.2)}" text-anchor="middle" font-family="IM Fell English SC" font-size="7.6" fill="{W}" stroke="none">{num}</text>')
    g.append(f'<path d="M-15 {f(-h2+10.6)}H-7M7 {f(-h2+10.6)}H15" stroke-width=".55"/>')
    # Bogenfenster mit Strahlenkranz (auf das Fenster beschnitten)
    arch = (f"M{-ARCH_W} {ARCH_B}V{ARCH_T+ARCH_W}A{ARCH_W} {ARCH_W} 0 0 1 {ARCH_W} {ARCH_T+ARCH_W}V{ARCH_B}Z")
    g.append(f'<clipPath id="a{cid}"><path d="{arch}"/></clipPath>')
    rays = []
    cy = -6.0
    for i in range(13 if kind == "e" else 0):
        a = -np.pi + (i+.5)*np.pi/13
        r0 = 15.0
        x0, y0 = np.cos(a)*r0, cy+np.sin(a)*r0
        x1, y1 = np.cos(a)*60, cy+np.sin(a)*60
        rays.append(f'M{f(x0)} {f(y0)}L{f(x1)} {f(y1)}')
    g.append(f'<g clip-path="url(#a{cid})"><path d="{"".join(rays)}" stroke-width=".45"/></g>')
    g.append(f'<path d="{arch}" stroke-width=".8"/>')
    # kleine Sterne im Fenster
    for x, y, r in ([(-12, -16, 2.2), (12, -19, 1.7), (14, -8, 1.2)] if kind != "e" else [(-12, -16, 1.8), (12, -16, 1.8), (0, -24, 2.6)]):
        g.append(f'<path d="{sparkle(x, y, r)}" fill="{W}" stroke="none"/>')
    # Bild
    g.append(f'<g transform="translate(0 {7 if kind != "e" else 0}) scale({0.82 if kind != "e" else 1})">{art}</g>')
    # Boden im Fenster
    g.append(f'<path d="M{-ARCH_W} 20Q0 16 {ARCH_W} 20" stroke-width=".6"/>')
    # Namensband mit Schwalbenschwanz
    by = h2-13.5
    band = (f"M-24 {f(by-4.6)}H24L21 {f(by)}L24 {f(by+4.6)}H-24L-21 {f(by)}Z")
    g.append(f'<path d="{band}" fill="#000" stroke-width=".7"/>')
    if name:
        fs = 5.9 if kind == "p" else 6.8
        g.append(f'<text x="0" y="{f(by+2)}" text-anchor="middle" font-family="IM Fell English SC" font-size="{fs}" letter-spacing=".25" fill="{W}" stroke="none">{name}</text>')
    else:
        g.append(f'<path d="M-12 {f(by)}H-4M4 {f(by)}H12" stroke-width=".55"/>' + base.lozenge(0, by, 1.6, 2.2))
    return f'<g fill="none" stroke="{W}" stroke-linecap="round">{"".join(g)}</g>'

def motif():
    """Fächer: Augenkarte hinten mittig und etwas höher, Prinzessin links und Narr rechts davor, nach außen gedreht."""
    return (f'<g transform="translate(0 -10)">{card("e", "e")}</g>'
            f'<g transform="translate(-44 6) rotate(-17 0 40)">{card("p", "p")}</g>'
            f'<g transform="translate(44 6) rotate(17 0 40)">{card("n", "n")}</g>')

base.motif = motif
_layout = base.layout
def layout(H):
    y1, y2, rule, fl, s, my = _layout(H)
    top, bot = rule + 10, fl - 20
    s = min(1.04, (bot-top)/128)
    return y1, y2, rule, fl, s, (top+bot)/2 - 2*s
base.layout = layout

if __name__ == "__main__":
    out, H, fontdir = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    ff = (f'@font-face{{font-family:"IM Fell English SC";src:url(file://{fontdir}/im-fell-english-sc-latin-400-normal.woff2)}}'
          f'@font-face{{font-family:"Cormorant Garamond";font-style:italic;font-weight:500;src:url(file://{fontdir}/cormorant-garamond-latin-500-italic.woff2)}}')
    for which in ("gold", "blind", "brass"):
        html = (f'<!doctype html><html><head><meta charset="utf-8"><style>{ff}html,body{{margin:0;background:#000}}'
                f'svg{{display:block;width:100vw;height:100vh}}</style></head><body>{base.svg(which, H)}</body></html>')
        open(f"{out}/cover-{which}.html", "w").write(html)
    json.dump({"rivets": base.RIVETS_TR + [(x, H-y) for x, y in base.RIVETS_TR]}, open(f"{out}/cover-meta.json", "w"))
    prev = base.svg("gold", H).replace(W, "#d9b25c").replace('fill="#000"', 'fill="#3b2314"')
    open(f"{out}/preview.html", "w").write(f'<!doctype html><html><head><meta charset="utf-8"><style>{ff}html,body{{margin:0;background:#3b2314}}svg{{display:block;width:100vw;height:100vh}}</style></head><body>{prev}</body></html>')
