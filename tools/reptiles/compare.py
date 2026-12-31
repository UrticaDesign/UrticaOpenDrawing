"""Original (dyret slik det står på siden) ved siden av tegningen. python3 compare.py <skannmappe> <ut.png> <kolonner> dyr …"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from ink import draw
from export import load
S, out, cols, names = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3]), sys.argv[4:]
W, H = 900, 620
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
rows = -(-len(names) // cols)
sheet = Image.new('RGB', (cols * W * 2, rows * H + 50), 'white')
t = ImageDraw.Draw(sheet)
for c in range(cols):
    t.text((c * 2 * W + 20, 8), 'Originalen', fill='black', font=ImageFont.truetype(F, 28))
    t.text((c * 2 * W + W + 20, 8), 'Tegningen, med penn 0,3 mm på A4', fill='black', font=ImageFont.truetype(F, 28))
for i, k in enumerate(names):
    Z, d = load(k, S)
    im = Image.open(S / f'{k}_o.png').convert('RGB')
    a = [np.asarray(q) / Z for q in d['animal']['lines'] + [q for r in d['animal']['dark'] for q in r] + d['outline']]
    dr = draw(im.size, a, d['penPx'] / Z, 3, 1).convert('RGB')
    p = np.vstack(a); lo = np.maximum(p.min(0) - 12, 0).astype(int); hi = (p.max(0) + 12).astype(int)
    for j, x in enumerate((im, dr)):
        x = x.crop((*lo, *hi)); x.thumbnail((W - 40, H - 40), Image.LANCZOS)
        sheet.paste(x, ((i % cols) * 2 * W + j * W + (W - x.width) // 2, 50 + (i // cols) * H + (H - x.height) // 2))
sheet.save(out)
