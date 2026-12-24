# The Gateway of Doom (GrailQuest 3): Avalon (the Crossroads of the Oak, Camelot, the village, its crypt and the moor of
# the Gateway, with the places Merlin's spells send you astray), and the three Levels of the Ghastly Kingdom of the Dead
# drawn on squared paper from the book's own four maps, corridors shaded square by square. Plus the Dreamtime.
import json, sys, collections
sys.path.insert(0, '/tmp/gq3/map')
import levels as LV
CS = 0.9
O1, O2, O3 = (0.0, 16.0), (20.6, 16.0), (0.0, 38.4)
OD = (27.4, 0.0)
def cell(o, r, c): return (round(o[0] + 0.6 + (c + 0.5) * CS, 2), round(o[1] + 1.5 + (r + 0.5) * CS, 2))
def rect(o, r0, c0, r1, c1): return (round(o[0] + 0.6 + c0 * CS, 2), round(o[1] + 1.5 + r0 * CS, 2), round(o[0] + 0.6 + (c1 + 1) * CS, 2), round(o[1] + 1.5 + (r1 + 1) * CS, 2))
P = {}; SH = {'a_': [], 'b_': [], 'e_': [], 'd_': []}; LABELS = {}
def pl(k, name, xy, kind, secs): P[k] = (name, xy[0], xy[1], kind, [str(s) for s in secs])
RR = {}; NAMES = {}
def room(pre, o, k, name, kind, secs, *rects, at=None):
    RR[k] = (o, rects); NAMES[k] = name; name = name.split(':')[0]
    for (r0, c0, r1, c1) in rects: SH[pre].append(('room',) + rect(o, r0, c0, r1, c1) + ('',))
    r0, c0, r1, c1 = rects[0]
    xy = at or (round(o[0] + 0.6 + (c0 + c1 + 1) / 2 * CS, 2), round(o[1] + 1.5 + (r0 + r1 + 1) / 2 * CS, 2))
    pl(k, name, xy, kind, secs)

# ---- Avalon
pl('o_oak', 'The Crossroads of the Oak', (2.2, 1.6), 'bigtree', ['start', 8, 20, 30, 40, 50, 60])
pl('o_lair', 'Merlin\u2019s lair beneath the oak', (2.2, 4.4), 'crystal', [55, 1, 21, 41, 2])
pl('o_cam', 'Camelot: the Table Round', (6.6, 1.4), 'fortbattle', [9, 3])
pl('o_street', 'The village street', (10.0, 6.2), 'village', [4, 52])
pl('o_store', 'The provisions store (closed)', (8.4, 7.2), 'store', [12])
pl('o_smith', 'The smithy', (11.6, 7.2), 'shop', [17, 29])
pl('o_apoth', 'Apothecary Davydd', (8.2, 5.0), 'shop', [27, 18])
pl('o_church', 'The Village Church', (10.0, 4.4), 'temple', [22])
pl('o_crypt', 'The crypt', (10.0, 3.0), 'stones', [6])
pl('o_ghoul', 'The Ghouls\u2019 chamber', (8.4, 2.4), 'skull', [13, 7])
pl('o_fiend', 'The Crypt of the Fiend', (11.6, 2.4), 'crypt' if False else 'casket', [46, 37, 44, 53, 48, 49, 61, 54, 62])
pl('o_corr', 'The long corridor up from the crypt', (13.4, 1.4), 'mark', [28])
pl('o_gate', 'The Gateway on the moor', (16.6, 1.2), 'arch', [24, 63, 47, 57])
pl('o_green', 'The village green: pogolfit', (10.0, 9.4), 'arena', [25, 58])
pl('o_tun', 'The tunnels under the green', (14.0, 6.0), 'manhole', [34])
pl('o_west', 'The fork of the road west', (5.4, 9.0), 'sign', [10])
pl('o_sav', 'The hot road south: Africa!', (3.6, 12.2), 'beast', [15, 38, 35])
pl('o_shack', 'The deserted shack on the mountain', (2.0, 7.6), 'hut', [32, 43])
pl('o_wood', 'The gloomy wood', (14.2, 9.6), 'copse', [42, 39])
pl('o_stock', 'Ansalom\u2019s stockade of Savage Chickens', (17.0, 8.2), 'fence', [19, 23, 33])
pl('o_isle', 'The tiny island in the glassy lake', (21.6, 11.6), 'island', [45, 5, 26, 51, 56, 64, 31, 16, 36, 11])

# ---- Level I (Maps 1 and 2)
A, pa = 'a_', O1
room(A, pa, 'a_65', '65: the chamber with no door', 'roomx', [59, 65], (7, 7, 10, 10))
room(A, pa, 'a_125', '125: straw and bones', 'bones', [125], (6, 8, 6, 10))
room(A, pa, 'a_85', '85: the Great Danish Spider', 'den', [85], (11, 8, 14, 10))
room(A, pa, 'a_75', '75: the smoky chamber', 'hfire', [75, 67, 139], (0, 0, 3, 7))
room(A, pa, 'a_70', '70: the throne and the emerald', 'hhall', [70, 128], (5, 0, 13, 6))
room(A, pa, 'a_90', '90: the ant mound', 'bush', [90], (14, 0, 15, 4))
room(A, pa, 'a_110', '110', 'roomx', [110], (16, 0, 16, 0))
room(A, pa, 'a_95', '95: the pit', 'pitx', [95], (17, 0, 19, 2))
room(A, pa, 'a_105', '105: the archways', 'arch', [105], (16, 4, 18, 5))
room(A, pa, 'a_120', '120: the Shark\u2019s pool', 'water', [120], (16, 6, 19, 8))
room(A, pa, 'a_82', '82', 'roomx', [82], (15, 9, 15, 9))
room(A, pa, 'a_97', '97: the cricket', 'roomx', [97, 68], (16, 9, 16, 9))
room(A, pa, 'a_115', '115: the oak chest', 'chest', [115, 73, 134], (15, 10, 16, 11))
room(A, pa, 'a_100', '100: the Little Old Lady Monster', 'chest', [100, 136], (17, 9, 19, 11))
room(A, pa, 'a_80', '80: broken furniture', 'roomx', [80], (0, 14, 1, 15))
room(A, pa, 'a_72', '72: the greenhouse of pot plants', 'hplants', [72, 103, 111, 132], (1, 16, 8, 18))
room(A, pa, 'a_133', '133: the guards', 'roomx', [133], (1, 11, 3, 13))
room(A, pa, 'a_66', '66: the Nerd\u2019s Treasure Room', 'coins', [66, 124, 101, 127], (4, 11, 4, 13))
room(A, pa, 'a_138', '138: the locked stairs', 'stairs', [138], (7, 12, 8, 13))
room(A, pa, 'a_69', '69: the cold crystals', 'ice', [69], (9, 12, 12, 13), (13, 12, 13, 14), (14, 13, 14, 14))
room(A, pa, 'a_77', '77: the unguarded chest', 'chest', [77, 104, 141], (10, 15, 11, 16))
room(A, pa, 'a_92', '92: the Gallery of Mirrors', 'hmirror', [92, 109, 130], (9, 17, 16, 18))
room(A, pa, 'a_123', '123: the man and the carrot', 'roomx', [123, 112, 145, 158, 143, 149, 114], (17, 12, 18, 18))
# ---- Level II (Map 3)
B, pb = 'b_', O2
room(B, pb, 'b_74', '74: bones, and the sketch map', 'bones', [74], (6, 11, 8, 12))
pl('b_71', '71', (round(cell(pb, 6, 11)[0], 2), round(cell(pb, 6, 11)[1] - 0.05, 2)), 'stairs', [71])
room(B, pb, 'b_140', '140: the Magic Zapper', 'light', [140], (1, 1, 8, 6))
room(B, pb, 'b_96', '96: the great pit', 'pitx', [96], (0, 9, 1, 12))
room(B, pb, 'b_108', '108: the Golls\u2019 machine', 'hlab', [108, 116, 137], (2, 8, 4, 12), (5, 8, 7, 9))
room(B, pb, 'b_76', '76: the Manticores\u2019 den', 'den', [76, 107], (9, 7, 9, 10))
room(B, pb, 'b_135', '135: the Spif', 'bush', [135, 165], (9, 12, 10, 13))
room(B, pb, 'b_87', '87: stairs down', 'stairs', [87], (7, 14, 8, 15))
room(B, pb, 'b_113', '113: the Invisible Wizard', 'necro', [113, 142], (1, 14, 6, 18))
room(B, pb, 'b_102', '102: the Minches', 'roomx', [102], (7, 16, 8, 18))
room(B, pb, 'b_126', '126: the Bota-Botas', 'hcage', [126, 146], (9, 15, 18, 18))
room(B, pb, 'b_81', '81: the room within a room', 'hhall', [81], (11, 0, 19, 12), at=cell(pb, 12, 6))
SH[B].append(('room',) + rect(pb, 15, 1, 15, 11) + ('',))
MZ = {'78': (9, 6), '118': (9, 5), '93': (9, 4), '121': (9, 3), '79': (9, 2), '88': (9, 1), '106': (9, 0),
      '129': (10, 6), '83': (10, 5), '89': (10, 4), '86': (10, 3), '98': (10, 2), '84': (10, 1), '91': (10, 0)}
for s, (r, c) in MZ.items():
    SH[B].append(('room',) + rect(pb, r, c, r, c) + ('',))
    pl('b_' + s, s, cell(pb, r, c), 'roomx', [s])
pl('b_144', '144', cell(pb, 8, 0), 'mark', [144])
for i, s in enumerate(['117', '94', '122', '131', '99', '119']):
    pl('b_' + s, s, cell(pb, 15, 6 - i), 'pitx' if s != '119' else 'whirl', [s])
# ---- Level III (Map 4)
E, pe = 'e_', O3
room(E, pe, 'e_150', '150: the foot of the stairs', 'stairs', [150], (2, 14, 3, 15), at=cell(pe, 3, 14))
room(E, pe, 'e_160', '160', 'whirl', [160], (2, 2, 2, 3))
room(E, pe, 'e_147', '147: the rubbish tip and the Gerofla', 'beast', [147, 152, 177, 186, 199], (0, 6, 4, 7))
room(E, pe, 'e_167', '167', 'whirl', [167], (0, 8, 4, 11))
room(E, pe, 'e_153', '153', 'whirl', [153], (6, 0, 8, 5))
room(E, pe, 'e_148', '148: poison gas', 'hlab', [148], (7, 7, 8, 11))
room(E, pe, 'e_170', '170: the chessboard', 'square', [170, 163, 195], (7, 12, 10, 15))
room(E, pe, 'e_173', '173: Ghoul Mensa', 'skull', [173, 166, 178, 188, 192], (0, 18, 6, 21))
room(E, pe, 'e_176', '176', 'whirl', [176], (0, 22, 6, 24))
room(E, pe, 'e_179', '179: the Seven Dwarves', 'arena', [179, 168, 171, 174, 183, 191], (0, 25, 4, 31))
room(E, pe, 'e_162', '162: the urns', 'barrel', [162, 154], (5, 25, 8, 31))
room(E, pe, 'e_190', '190: the octagonal room', 'roomx', [190, 175, 180, 182], (0, 34, 2, 36))
room(E, pe, 'e_193', '193', 'whirl', [193], (0, 37, 2, 39))
room(E, pe, 'e_198', '198: the Maths Teacher', 'hbooks', [198, 194, 189], (4, 35, 14, 38))
room(E, pe, 'e_200', '200: the Black Knight\u2019s lair', 'fortbattle', [200, 201], (10, 1, 16, 14))
room(E, pe, 'e_164', '164: the zone of darkness', 'dark', [164, 155, 159], (17, 0, 19, 15))
room(E, pe, 'e_156', '156: the Vampire Crypt', 'casket', [156], (10, 17, 14, 22))
room(E, pe, 'e_151', '151: Superfrog', 'statue', [151, 157], (16, 16, 19, 22))
room(E, pe, 'e_181', '181', 'whirl', [181], (10, 24, 14, 27))
room(E, pe, 'e_196', '196', 'whirl', [196], (10, 30, 14, 33))
room(E, pe, 'e_184', '184', 'whirl', [184], (16, 24, 18, 27))
room(E, pe, 'e_187', '187: the spectacles', 'roomx', [187, 172], (16, 30, 18, 33))
room(E, pe, 'e_169', '169: Gnome Crippen\u2019s cages', 'hcage', [169, 161, 185, 197], (16, 35, 19, 39))
# ---- the Dreamtime
for i in range(2, 13):
    pl(f'd_{i}', {2:'Over the edge of the world', 3:'The Ragged Rogue', 4:'The drunken brawl', 5:'The crystal casket', 6:'The Poetic Fiend\u2019s limerick', 7:'The GNURLBASH spell',
                  8:'The bowl of sago', 9:'The leg down the well', 10:'Burned as a witch', 11:'Buried alive', 12:'Lost in the fog'}[i],
       (round(OD[0] + 2.0 + (i - 2) % 3 * 4.2, 2), round(OD[1] + 2.2 + (i - 2) // 3 * 2.4, 2)), 'whirl', [f'd{i}'])

# ---- the corridors, square by square, and the walks along them
CORR = {1: (LV.L1, LV.D1, O1, 'a_'), 2: (LV.L2, LV.D2, O2, 'b_'), 3: (LV.L3, LV.D3, O3, 'e_')}
DOORROOM = {'65nw':'65', '65sw':'65', '105w':'105', '105s':'105', '80e':'80', '80w':'80', '129n':'144', '96w':'96', '96e':'96', '108e':'108', '108s':'108', '129e':'129',
            '170w':'170', '170s':'170', '151n':'151', '151e':'151', '164w':'164', '164e':'164', '196w':'196', '196e':'196', '169n':'169', '169w':'169'}
POINTS = {}; ROADS = []; npt = [0]
def ptat(xy):
    npt[0] += 1; k = f'w{npt[0]}'; POINTS[k] = xy; return k
def bfs(sq, a, b, BL):
    S = set(sq); prev = {a: None}; q = collections.deque([a])
    while q:
        p = q.popleft()
        if p == b: break
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            n = (p[0]+dr, p[1]+dc)
            if n in S and n not in prev and (p, n) not in BL and (n, p) not in BL: prev[n] = p; q.append(n)
    if b not in prev: return None
    out = [b]
    while prev[out[-1]] is not None: out.append(prev[out[-1]])
    return out[::-1]
def approach(k, dq, o):
    # from a room's spot to its door square: straight across the room to the square inside the door, never through a wall
    if k not in RR: return []
    _, rects = RR[k]; inside = lambda r, c: any(r0 <= r <= r1 and c0 <= c <= c1 for (r0, c0, r1, c1) in rects)
    nb = [(dq[0] + a, dq[1] + b) for a, b in ((1,0),(-1,0),(0,1),(0,-1)) if inside(dq[0] + a, dq[1] + b)]
    if not nb: return []
    ic = nb[0]; ix, iy = cell(o, *ic); cx, cy = P[k][1], P[k][2]
    mid = (cx, iy) if ic[0] == dq[0] else (ix, cy)
    out = []
    if abs(mid[0] - cx) > 0.05 or abs(mid[1] - cy) > 0.05: out.append(ptat(mid))
    if abs(mid[0] - ix) > 0.05 or abs(mid[1] - iy) > 0.05: out.append(ptat((ix, iy)))
    return out
def corners(path):
    if len(path) <= 2: return path
    out = [path[0]]
    for i in range(1, len(path) - 1):
        a, b, c = path[i-1], path[i], path[i+1]
        if (b[0]-a[0], b[1]-a[1]) != (c[0]-b[0], c[1]-b[1]): out.append(b)
    out.append(path[-1]); return out
for lv, (Lc, D, o, pre) in CORR.items():
    BL = LV.BLOCK if lv == 3 else set()
    cells = sorted(set(q for v in Lc.values() for q in v))
    SH[pre].insert(0, ('cells', [(o[0] + 0.6 + c * CS, o[1] + 1.5 + r * CS, o[0] + 0.6 + (c + 1) * CS, o[1] + 1.5 + (r + 1) * CS) for r, c in cells]))
    doors = list(D.keys())
    for i, a in enumerate(doors):
        for b in doors[i+1:]:
            ca, sa = D[a]; cb, sb = D[b]
            if ca != cb: continue
            path = bfs(Lc[ca], sa, sb, BL)
            if not path: continue
            others = {D[x][1] for x in doors if x not in (a, b) and D[x][0] == ca}
            if any(q in others for q in path[1:-1]): continue
            ra, rb = DOORROOM.get(a, a), DOORROOM.get(b, b)
            ka, kb = pre + ra, pre + rb
            if ka == kb: continue
            seq = [ka] + approach(ka, path[0], o) + [ptat(cell(o, *q)) for q in corners(path)] + approach(kb, path[-1], o)[::-1] + [kb]
            ROADS.append(('', seq, 'pass'))
# doors from room to room, and the stairs
def door(a, b, kind='pass'): ROADS.append(('', [a, b], kind))
for a, b in [('a_65', 'a_125'), ('a_65', 'a_85'), ('a_90', 'a_110'), ('a_110', 'a_95'), ('a_82', 'a_97'), ('a_97', 'a_115'), ('a_97', 'a_100'), ('a_97', 'a_120'),
             ('a_80', 'a_72'), ('a_133', 'a_66'), ('a_69', 'a_138'), ('a_77', 'a_92'), ('a_92', 'a_123'),
             ('b_74', 'b_71'), ('b_87', 'b_113'), ('b_87', 'b_102'), ('b_113', 'b_102'), ('b_102', 'b_126'), ('b_135', 'b_81'), ('b_81', 'b_117'),
             ('e_173', 'e_176'), ('e_176', 'e_179'), ('e_147', 'e_167'), ('e_151', 'e_156')]:
    door(a, b)
MZD = {'129':['78','83'], '78':['118'], '83':['118','89'], '118':['93'], '89':['93','86'], '93':['121'], '86':['121','98'], '121':['79'], '98':['79','84'], '79':['88'], '84':['88','91'], '88':['106'], '91':['106'], '106':['144']}
for a, bs in MZD.items():
    for b in bs: door('b_' + a, 'b_' + b)
for a, b in [('117', '94'), ('94', '122'), ('122', '131'), ('131', '99'), ('99', '119')]: door('b_' + a, 'b_' + b)
for s in ['94', '122', '131', '99']: pass
# Avalon's roads and paths
for a, b, k in [('o_oak', 'o_lair', 'path'), ('o_street', 'o_store', 'road'), ('o_street', 'o_smith', 'road'), ('o_street', 'o_apoth', 'road'), ('o_street', 'o_church', 'road'),
                ('o_church', 'o_crypt', 'pass'), ('o_crypt', 'o_ghoul', 'pass'), ('o_crypt', 'o_fiend', 'pass'), ('o_crypt', 'o_corr', 'pass'), ('o_corr', 'o_gate', 'pass'),
                ('o_street', 'o_green', 'road'), ('o_green', 'o_west', 'road'), ('o_west', 'o_sav', 'road'), ('o_west', 'o_shack', 'path'), ('o_green', 'o_wood', 'path'),
                ('o_wood', 'o_stock', 'path'), ('o_green', 'o_tun', 'bore'), ('o_tun', 'o_gate', 'bore'), ('o_street', 'o_wood', 'path'), ('o_smith', 'o_green', 'path')]:
    ROADS.append(('', [a, b], k))
LBL = {k: (0, 24, 'middle') for k in P if k[:2] in ('a_', 'b_', 'e_')}
LBL.update({k: (0, 30, 'middle') for k in P if k[:2] == 'd_'})
json.dump({'LBL': LBL, 'NAMES': NAMES, 'P': P, 'POINTS': POINTS, 'ROADS': ROADS, 'SH': SH}, open('/tmp/gq3/map2/model.json', 'w'))
print(len(P), 'places', len(ROADS), 'roads', len(POINTS), 'points')
