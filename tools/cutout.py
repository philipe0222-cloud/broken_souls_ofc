#!/usr/bin/env python3
"""Remove o fundo cinza chapado (#808080) de artes geradas e salva em WebP com transparência.

Uso:
  python3 tools/cutout.py ENTRADA.png public/static/img/skins/nome.webp
  python3 tools/cutout.py logo.png public/static/img/logo.webp --sem-erosao

Requer: pip install pillow numpy scipy
O fundo é detectado por flood-fill a partir das bordas e por áreas cinzas fechadas
(ex.: o vão entre as pernas), então o cinza dentro de letras/roupas não é apagado.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi


def cutout(src, out, tol=3, minarea=12, erode=1, soft=0.6):
    im = Image.open(src).convert('RGB')
    a = np.array(im).astype(np.uint8)
    d = np.abs(a.astype(int) - 128).max(axis=2)
    cand = d <= tol
    lab, n = ndi.label(cand)
    sizes = ndi.sum(cand, lab, range(1, n + 1))
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.zeros_like(cand)
    for i, s in enumerate(sizes, start=1):
        if i in border or s >= minarea:
            bg |= (lab == i)
    bg = (ndi.binary_dilation(bg, iterations=1) & (d <= 40)) | bg
    fg = ndi.binary_opening(~bg, iterations=1)
    lab2, n2 = ndi.label(fg)
    sz2 = ndi.sum(fg, lab2, range(1, n2 + 1))
    fg = np.isin(lab2, [i for i, s in enumerate(sz2, start=1) if s >= 60])
    if erode:
        fg = ndi.binary_erosion(fg, iterations=erode)
    # descontamina a cor da borda (evita halo cinza)
    inner = ndi.binary_erosion(fg, iterations=2)
    idx = ndi.distance_transform_edt(~inner, return_distances=False, return_indices=True)
    rgb = a.copy()
    edge = fg & ~inner
    rgb[edge] = a[idx[0][edge], idx[1][edge]]
    alpha = Image.fromarray((fg * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(soft))
    rgba = Image.fromarray(rgb).convert('RGBA')
    rgba.putalpha(alpha)
    rgba = rgba.crop(alpha.point(lambda v: 255 if v > 10 else 0).getbbox())
    rgba.save(out, 'WEBP', quality=90, method=6)
    print(f'{out}  {rgba.size[0]}x{rgba.size[1]}  (use w/h no campo da skin)')


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    flat = '--sem-erosao' in sys.argv
    cutout(sys.argv[1], sys.argv[2], erode=0 if flat else 1, minarea=40 if flat else 12)
