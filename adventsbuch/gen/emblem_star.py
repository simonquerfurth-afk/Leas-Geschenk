"""Prägemotiv für das Wachssiegel der versiegelten Kapitel: Weihnachtsstern (weiß = erhaben) -> sealstar.png"""
import numpy as np
from PIL import Image, ImageDraw
W, H, SS = 512, 522, 4
im = Image.new('L', (W*SS, H*SS), 0); d = ImageDraw.Draw(im)
def star(cx, cy, r, k=.45, rot=-np.pi/2):
    return [((cx + (r if i % 2 == 0 else r*k)*np.cos(rot+i*np.pi/5))*SS, (cy + (r if i % 2 == 0 else r*k)*np.sin(rot+i*np.pi/5))*SS) for i in range(10)]
cx, cy = 256, 272
d.polygon(star(cx, cy, 230), fill=255)          # äußerer Stern
d.polygon(star(cx, cy, 196), fill=0)            # ausgespart -> doppelte Kontur
d.polygon(star(cx, cy, 176), fill=255)
d.polygon(star(cx, cy, 150), fill=0)
d.polygon(star(cx, cy, 70, .42), fill=255)      # kleiner Stern in der Mitte
for (x, y, r) in [(256, 20, 14), (60, 470, 10), (452, 470, 10)]:
    d.polygon(star(x, y, r, .3), fill=255)
im = im.resize((W, H), Image.LANCZOS)
im.save('sealstar.png'); print('sealstar.png')
