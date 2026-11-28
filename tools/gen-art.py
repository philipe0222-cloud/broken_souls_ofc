#!/usr/bin/env python3
"""Gera as composições SVG provisórias em public/static/art/.
Substitua por artes oficiais quando houver (veja o README, seção "Como adicionar artes")."""
import random, math, os
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'static', 'art')
os.makedirs(OUT, exist_ok=True)

def star4(cx, cy, r, op=1, fill='#E8E2F5'):
    k = r * .22
    return (f'<path d="M{cx} {cy-r} L{cx+k} {cy-k} L{cx+r} {cy} L{cx+k} {cy+k} L{cx} {cy+r} '
            f'L{cx-k} {cy+k} L{cx-r} {cy} L{cx-k} {cy-k}Z" fill="{fill}" opacity="{op}"/>')

def stars(rnd, n, w, h, ymax):
    out = []
    for _ in range(n):
        x, y = rnd.uniform(0, w), rnd.uniform(0, ymax)
        r = rnd.choice([1.2, 1.6, 2, 2.6, 4])
        if r >= 2.6:
            out.append(star4(round(x), round(y), r * 2.2, rnd.uniform(.5, .95)))
        else:
            out.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#E8E2F5" opacity="{rnd.uniform(.3,.8):.2f}"/>')
    return ''.join(out)

def bat(x, y, s, rot=0):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})" fill="#07060A">'
            '<path d="M0 0C-4-6-14-10-26-6-22-4-20 0-22 4-16 1-12 2-8 6-6 3-3 2 0 6 3 2 6 3 8 6 12 2 16 1 22 4 20 0 22-4 26-6 14-10 4-6 0 0Z"/></g>')

def defs(bg1, bg2, glow='#AA83FF'):
    return (f'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{bg1}"/>'
            f'<stop offset="1" stop-color="{bg2}"/></linearGradient>'
            f'<radialGradient id="moonglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="{glow}" stop-opacity=".45"/>'
            f'<stop offset="1" stop-color="{glow}" stop-opacity="0"/></radialGradient>'
            '<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/>'
            '<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0"/></filter></defs>')

def gothic_tower(x, base, w, h, fill, spire=True, win=None, rnd=None):
    s = f'<rect x="{x}" y="{base-h}" width="{w}" height="{h}" fill="{fill}"/>'
    if spire:
        s += f'<path d="M{x-4} {base-h} L{x+w/2} {base-h-w*1.9} L{x+w+4} {base-h}Z" fill="{fill}"/>'
        s += f'<path d="M{x+w/2} {base-h-w*1.9} v-10" stroke="{fill}" stroke-width="2"/>'
    if win:
        for i in range(int(h // 34)):
            wx, wy = x + w / 2 - 3, base - h + 14 + i * 34
            if rnd.random() < .55:
                s += f'<path d="M{wx} {wy+12} v-8 a3 3 0 0 1 6 0 v8z" fill="{win}" opacity=".85"/>'
    return s

def modern_tower(x, base, w, h, fill, win, rnd):
    s = f'<rect x="{x}" y="{base-h}" width="{w}" height="{h}" fill="{fill}"/>'
    s += f'<rect x="{x+w/2-1}" y="{base-h-22}" width="2" height="22" fill="{fill}"/>'
    s += f'<rect x="{x+w/2-3}" y="{base-h-26}" width="6" height="3" fill="#AA83FF"/>'
    for r in range(int(h // 16)):
        for c in range(int(w // 12)):
            if rnd.random() < .22:
                s += f'<rect x="{x+4+c*12}" y="{base-h+6+r*16}" width="5" height="7" fill="{win}" opacity="{rnd.uniform(.35,.9):.2f}"/>'
    return s

def skyline(rnd, w, h, base, moon=True, bats=True, big_moon=True):
    s = defs('#0B0A0F', '#241A3A')
    s += f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    s += stars(rnd, 70, w, h, base * .6)
    if moon:
        mx, my, mr = w * .70, h * .26, h * (.14 if big_moon else .09)
        s += f'<circle cx="{mx}" cy="{my}" r="{mr*3}" fill="url(#moonglow)"/>'
        s += f'<circle cx="{mx}" cy="{my}" r="{mr}" fill="#EDE8F7"/>'
        s += f'<circle cx="{mx-mr*.3}" cy="{my-mr*.2}" r="{mr*.18}" fill="#CFC6E6" opacity=".7"/>'
        s += f'<circle cx="{mx+mr*.35}" cy="{my+mr*.25}" r="{mr*.12}" fill="#CFC6E6" opacity=".6"/>'
    # camadas
    far = ''
    x = -10
    while x < w:
        bw = rnd.randint(30, 60)
        bh = rnd.randint(int(h*.14), int(h*.32))
        far += f'<rect x="{x}" y="{base-bh}" width="{bw}" height="{bh}" fill="#1A1428"/>'
        x += bw + rnd.randint(0, 6)
    s += far
    mid = ''
    x = 10
    while x < w:
        bw = rnd.randint(36, 70)
        bh = rnd.randint(int(h*.22), int(h*.5))
        if rnd.random() < .5:
            mid += gothic_tower(x, base, bw, bh, '#100D18', True, '#C9A8FF', rnd)
        else:
            mid += modern_tower(x, base, bw, bh, '#120F1C', '#B9A6EA', rnd)
        x += bw + rnd.randint(8, 30)
    s += mid
    # ponte / transporte elevado
    s += f'<path d="M0 {base-40} H{w}" stroke="#07060A" stroke-width="5"/>'
    s += f'<path d="M0 {base-34} H{w}" stroke="#AA83FF" stroke-opacity=".35" stroke-width="1"/>'
    for i in range(0, w, 90):
        s += f'<rect x="{i}" y="{base-40}" width="4" height="40" fill="#07060A"/>'
    s += f'<rect x="0" y="{base-6}" width="{w}" height="{h-base+6}" fill="#07060A"/>'
    if bats:
        for _ in range(7):
            s += bat(rnd.uniform(w*.1, w*.9), rnd.uniform(h*.08, h*.45), rnd.uniform(.4, 1.0), rnd.uniform(-15, 15))
    s += f'<rect width="{w}" height="{h}" filter="url(#grain)" opacity=".18"/>'
    return s

def wrap(w, h, inner):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice" role="img">'
            f'{inner}</svg>')

def save(name, svg):
    with open(os.path.join(OUT, name), 'w', encoding='utf8') as f:
        f.write(svg)

# HERO
rnd = random.Random(7)
save('hero.svg', wrap(1600, 900, skyline(rnd, 1600, 900, 820)))
# SKYLINE
rnd = random.Random(3)
save('skyline.svg', wrap(800, 500, skyline(rnd, 800, 500, 455, big_moon=False)))

def scene_base(w, h, c1, c2, rnd, moon=True):
    s = defs(c1, c2)
    s += f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    s += stars(rnd, 40, w, h, h * .5)
    if moon:
        s += f'<circle cx="{w*.78}" cy="{h*.22}" r="{h*.2}" fill="url(#moonglow)"/>'
        s += f'<circle cx="{w*.78}" cy="{h*.22}" r="{h*.07}" fill="#EDE8F7"/>'
    return s
def finish(s, w, h):
    return s + f'<rect width="{w}" height="{h}" filter="url(#grain)" opacity=".18"/>'

W, H = 800, 500
# CANAL
rnd = random.Random(11)
s = scene_base(W, H, '#0B0A0F', '#2A1F3F', rnd)
x = -5
while x < W:
    bw = rnd.randint(50, 90); bh = rnd.randint(110, 210)
    s += f'<rect x="{x}" y="{300-bh}" width="{bw}" height="{bh}" fill="#13101C"/>'
    s += f'<path d="M{x} {300-bh} l{bw/2} -26 l{bw/2} 26z" fill="#13101C"/>'
    for i in range(int(bh // 40)):
        if rnd.random() < .6: s += f'<rect x="{x+bw/2-3}" y="{300-bh+14+i*40}" width="6" height="12" fill="#C9A8FF" opacity=".7"/>'
    x += bw + 4
# torre de relógio
s += '<rect x="360" y="70" width="70" height="230" fill="#0E0B16"/><path d="M356 70 L395 10 L434 70Z" fill="#0E0B16"/>'
s += '<circle cx="395" cy="110" r="22" fill="#EDE8F7" opacity=".9"/><path d="M395 110v-14M395 110l9 5" stroke="#0E0B16" stroke-width="2.5" stroke-linecap="round"/>'
s += '<rect y="300" width="800" height="200" fill="#0A0810"/>'
for i in range(9):
    y = 315 + i * 20
    s += f'<path d="M0 {y} Q200 {y-5} 400 {y} T800 {y}" stroke="#AA83FF" stroke-opacity="{.25-i*.02:.2f}" fill="none"/>'
s += '<path d="M0 300 H800" stroke="#AA83FF" stroke-opacity=".5"/>'
save('canal.svg', wrap(W, H, finish(s, W, H)))

# VALLE (outono) com roxo/laranja suave
rnd = random.Random(21)
s = scene_base(W, H, '#0B0A0F', '#3A2547', rnd)
for k, (col, yb) in enumerate([('#1B1428', 330), ('#140F1F', 380), ('#0C0912', 440)]):
    pts = ' '.join(f'{i*40},{yb + math.sin(i*.6 + k*1.7)*28 + rnd.uniform(-6, 6):.0f}' for i in range(0, 21))
    s += f'<polygon points="0,{H} {pts} {W},{H}" fill="{col}"/>'
for _ in range(46):
    x = rnd.uniform(0, W); y = rnd.uniform(340, 470); r = rnd.uniform(8, 17)
    s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="#D98A4A" opacity="{rnd.uniform(.12,.28):.2f}"/>'
for _ in range(14):
    x = rnd.uniform(40, W-40); y = rnd.uniform(380, 470)
    s += f'<rect x="{x:.0f}" y="{y:.0f}" width="12" height="9" fill="#0A0810"/><path d="M{x-2:.0f} {y:.0f} l8 -7 l8 7z" fill="#0A0810"/><rect x="{x+4:.0f}" y="{y+3:.0f}" width="3" height="4" fill="#FFC27A"/>'
save('valley.svg', wrap(W, H, finish(s, W, H)))

# FLORESTA
rnd = random.Random(31)
s = scene_base(W, H, '#0A0A10', '#1B1A2B', rnd)
for layer, (col, op) in enumerate([('#171526', .7), ('#100E1B', .85), ('#08070D', 1)]):
    for _ in range(14 + layer * 3):
        x = rnd.uniform(-10, W); w = rnd.uniform(10, 22) + layer * 6
        s += f'<rect x="{x:.0f}" y="0" width="{w:.0f}" height="{H}" fill="{col}" opacity="{op}"/>'
    s += f'<rect y="{250+layer*60}" width="{W}" height="120" fill="#CFC6E6" opacity="{.09-layer*.02:.2f}"/>'
s += '<g transform="translate(560 330)"><rect width="46" height="40" fill="#0A0810"/><path d="M-5 0 L23 -34 L51 0Z" fill="#0A0810"/><path d="M23 -34v-14M17 -42h12" stroke="#0A0810" stroke-width="2"/><path d="M19 40v-14a4 4 0 0 1 8 0v14z" fill="#C9A8FF" opacity=".8"/></g>'
save('forest.svg', wrap(W, H, finish(s, W, H)))

# SERRA NEVADA
rnd = random.Random(41)
s = scene_base(W, H, '#0B0A12', '#2B2D4A', rnd)
for col, yb, amp in [('#3A3C5C', 300, 120), ('#25263D', 340, 100), ('#141425', 390, 70)]:
    pts = []
    for i in range(0, 17):
        pts.append(f'{i*50},{yb - rnd.uniform(20, amp):.0f}')
    s += f'<polygon points="0,{H} 0,{yb} {" ".join(pts)} {W},{yb} {W},{H}" fill="{col}"/>'
s += '<path d="M120 300 l30 -62 l30 62z M520 290 l40 -80 l40 80z" fill="#EDE8F7" opacity=".55"/>'
s += '<ellipse cx="400" cy="440" rx="240" ry="34" fill="#0A0810"/><ellipse cx="400" cy="438" rx="220" ry="26" fill="#2A2C4C" opacity=".8"/>'
s += star4(400, 438, 7, .9, '#EDE8F7')
save('mountain.svg', wrap(W, H, finish(s, W, H)))

# PLANALTO CARMESIM
rnd = random.Random(51)
s = scene_base(W, H, '#0B0A0F', '#4A1F3B', rnd, moon=True)
s += '<rect y="360" width="800" height="140" fill="#1A0D18"/>'
for i, (x, w, h) in enumerate([(120, 46, 220), (230, 60, 280), (360, 40, 190), (470, 70, 300), (620, 50, 240)]):
    s += f'<path d="M{x} 380 L{x+4} {380-h} H{x+w-4} L{x+w} 380Z" fill="#2A1226"/>'
    s += f'<path d="M{x+w*.55} 380 L{x+w*.55+2} {380-h} H{x+w-4} L{x+w} 380Z" fill="#14091A" opacity=".8"/>'
    s += f'<rect x="{x+4}" y="{380-h-6}" width="{w-8}" height="8" fill="#6A2A4A"/>'
for _ in range(60):
    x = rnd.uniform(0, W); y = rnd.uniform(385, 495)
    s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(2,5):.0f}" fill="#C0305A" opacity="{rnd.uniform(.2,.5):.2f}"/>'
save('mesa.svg', wrap(W, H, finish(s, W, H)))

# FAVICON
save('../favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 24 24"><rect x="-12" y="-12" width="24" height="24" rx="5" fill="#0B0A0F"/><path d="M0-9 1.800-1.800 9 0 1.800 1.800 0 9-1.800 1.800-9 0-1.800-1.800Z" fill="#AA83FF"/></svg>')
print('ok')
