"""Gjør strekene klare til core/<mappe>/<motiv>.js: hele tall, pakket som tekst. Hentet fra UrticaOpenPlot (tools/birds og tools/build_plates.py)."""
import numpy as np
from scipy.ndimage import gaussian_filter1d

SIGNS = ''.join(chr(c) for c in range(33, 127) if chr(c) not in '\'"\\`$<')[:88]


def pack(lines):
    """Strekene som én kort tekst, omtrent en femdel så stor som tallene (formatet er fra skjelett-tråden, pack.py).
    Hver strek starter der den forrige sluttet. Tallene er forskjellen fra punktet før, i siffer med grunntall 44:
    de første 44 tegnene avslutter et tall, de neste 44 betyr at det kommer flere siffer. Et mellomrom skiller strekene.
    unpackLines() i core/tracedPlate.js pakker dem ut igjen."""
    out, x, y = [], 0, 0
    for line in lines:
        word = ''
        for px, py in np.asarray(line).reshape(-1, 2).tolist():
            for v in (px - x, py - y):
                v = 2 * v if v >= 0 else -2 * v - 1
                while v >= 44:
                    word += SIGNS[44 + v % 44]
                    v //= 44
                word += SIGNS[v]
            x, y = px, py
        out.append(word)
    return ' '.join(out)


def flat(line):
    return np.round(np.asarray(line)).astype(int).ravel().tolist()


def pick(part, ok, dark):
    """Bare strekene der ok er sann, og forbindelsene mellom dem."""
    new = np.cumsum(ok) - 1
    keep = lambda values: [v for v, o in zip(values, ok) if o]
    return dict(lines=keep(part['lines']), groups=keep(part['groups']), dark=[[q for q in r if dark(q)] for r in part['dark']],
                joins=[(*j[:4], int(new[j[4]]), int(new[j[5]])) for j in part['joins'] if ok[j[4]] and ok[j[5]]])


def trim(part, w, h, rim=15):
    """Uten restene av nabostreker og skygge som ligger helt inne i den ytterste kanten av utsnittet."""
    def inside(q):
        x, y = np.asarray(q).T
        return x.max() >= rim and y.max() >= rim and x.min() <= w - rim and y.min() <= h - rim
    return pick(part, [inside(q) for q in part['lines']], inside)


def region(part):
    """Fuglen eller omgivelsene. Et hull som er smalere enn halve pennen, synes ikke på papiret og trenger ingen forbindelse."""
    joins = [list(map(int, j)) for j in part['joins'] if np.hypot(j[2] - j[0], j[3] - j[1]) > 2]
    dark = [r for r in part['dark'] if r]
    # Rundene innenfor den sjette er noen få små ringer i store svarte flater
    dark = dark[:6] + ([[q for r in dark[6:] for q in r]] if len(dark) > 6 else [])
    # Gruppenumrene ligger to og to i én lang «strek», og hver forbindelse har strekene den møter i en egen liste
    groups = part['groups'] + [0] * (len(part['groups']) % 2)
    return dict(lines=pack([flat(q) for q in part['lines']]), groups=pack([groups]), joins=pack([j[:4] for j in joins]), ends=pack([[v for j in joins for v in j[4:]]]), dark=[pack([flat(q) for q in r]) for r in dark])


def edge(line, bird):
    """Kanten av en hvit buk: jevnet, og begge endene føres fram til nærmeste strek på fuglen."""
    q = np.asarray(line, float)
    along = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]
    t = np.linspace(0, along[-1], max(12, int(along[-1] / 40)))
    q = np.c_[np.interp(t, along, q[:, 0]), np.interp(t, along, q[:, 1])]
    q = gaussian_filter1d(q, 3, axis=0, mode='nearest')
    ink = np.vstack([np.asarray(s, float) for s in bird['lines']])
    near = lambda p: ink[np.argmin(np.hypot(*(ink - p).T))]
    return np.vstack([near(q[0]), q, near(q[-1])])
