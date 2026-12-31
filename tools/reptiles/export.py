"""Skriver sporingen av dyrene til core/reptiles/<dyr>.js, og et lite bilde av originalen til assets/plates/reptile-<dyr>.jpg.

python3 tools/reptiles/export.py <mappe med .pk3 og skann> [dyr …]
"""
import json
import pickle
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

from ink import cov
from plates import P
from region import edge, flat, region, trim

ROOT = Path(__file__).resolve().parents[2]


def own_edges(d, Z, away=7, least=15):
    """Bare kanter der dyret ikke har noe eget omriss i nærheten. Ellers ble det en dobbel strek utenfor omrisset i trykket."""
    ink = [q for q in d['animal']['lines']] + [q for r in d['animal']['dark'] for q in r]
    far = ndi.distance_transform_edt(~cov((d['h'], d['w']), ink, Z)) > away * Z
    out = []
    for q in d['outline']:
        q = np.asarray(q, float)
        l = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]
        t = np.arange(0, l[-1], Z)
        s = np.c_[np.interp(t, l, q[:, 0]), np.interp(t, l, q[:, 1])]
        x, y = np.round(s).astype(int).T
        on = far[np.clip(y, 0, d['h'] - 1), np.clip(x, 0, d['w'] - 1)]
        lab, n = ndi.label(ndi.binary_opening(on, np.ones(least)))
        out += [s[lab == i] for i in range(1, n + 1)]
    return out


def load(name, scans):
    _, Z, d = pickle.load(open(scans / f'{name}.pk3', 'rb'))
    d['outline'] = own_edges(d, Z)
    return Z, d


def export(name, scans):
    _, d = load(name, scans)
    animal, ground = (trim(d[part], d['w'], d['h']) for part in ('animal', 'ground'))
    data = dict(w=d['w'], h=d['h'], penPx=d['penPx'], outline=[flat(edge(q, animal)) for q in d['outline']],
                **region(animal), ground=region(ground))
    out = ROOT / 'core/reptiles' / f'{name}.js'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f'// Laget av tools/reptiles/export.py\nexport default {json.dumps(data, separators=(",", ":"))};\n')
    im = Image.open(scans / f'{name}.jpg').convert('RGB').crop(P[name]['box'])
    im.thumbnail((1000, 1000), Image.LANCZOS)
    to = ROOT / 'assets/plates' / f'reptile-{name}.jpg'
    to.parent.mkdir(parents=True, exist_ok=True)
    im.save(to, quality=72)
    print(name, 'omriss', len(d['outline']), out.stat().st_size // 1000, 'kB')


if __name__ == '__main__':
    for name in sys.argv[2:] or list(P):
        export(name, Path(sys.argv[1]))
