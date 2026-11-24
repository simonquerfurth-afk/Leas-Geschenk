"""Exlibris-Schild mit Stern statt Herz: ersetzt das Motiv in plate.png -> plate-star.png"""
import numpy as np
from PIL import Image, ImageDraw
pl = Image.open('plate.png').convert('RGB'); W, H = pl.size
a = np.asarray(pl).copy()
y0, y1, x0, x1 = 92, 214, 96, 236                     # Bereich des Herzens
a[y0:y1, x0:x1] = 255
SS = 4; im = Image.fromarray(a).resize((W*SS, H*SS), Image.LANCZOS); d = ImageDraw.Draw(im)
INK = (122, 34, 48)
def star(cx, cy, r, k=.45):
    return [((cx + (r if i % 2 == 0 else r*k)*np.cos(-np.pi/2+i*np.pi/5))*SS, (cy + (r if i % 2 == 0 else r*k)*np.sin(-np.pi/2+i*np.pi/5))*SS) for i in range(10)]
cx, cy = 165, 156
d.polygon(star(cx, cy, 56), fill=INK); d.polygon(star(cx, cy, 51), fill=(255, 255, 255))
d.polygon(star(cx, cy, 45), fill=INK); d.polygon(star(cx, cy, 42.5), fill=(255, 255, 255))
d.polygon(star(cx, cy, 15, .42), fill=INK)
for (x, y, r) in [(cx+50, cy-38, 5), (cx-52, cy+34, 3.6)]:
    d.polygon(star(x, y, r, .3), fill=INK)
im.resize((W, H), Image.LANCZOS).save('plate-star.png'); print('plate-star.png')
