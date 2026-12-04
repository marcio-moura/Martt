"""Padrão de cor das fotos da Academia Golfinho Azul.

Uso:
  python3 padronizar.py ENTRADA [ENTRADA ...] --saida PASTA [--logo logo.png] [--foco 0.4]

ENTRADA pode ser foto ou pasta. Sai em 1080x1350 (4:5, feed).
--foco: onde cortar na vertical quando a foto é mais alta que 4:5 (0 = topo, 0.5 = centro, 1 = base).

O visual: luz natural, branco limpo, pele com cor de pele, contraste suave,
saturação contida (nada de azul estourado). Toda foto passa pela mesma receita,
então o feed fica com cara de uma sessão só.
"""
import argparse
import os
import sys

import numpy as np
from PIL import Image, ImageFilter, ImageOps

W, H = 1080, 1350


def _lum(a):
    return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722


def recorte(im, foco=0.5):
    """Corta em 4:5 e redimensiona para 1080x1350."""
    w, h = im.size
    alvo = W / H
    if w / h > alvo:  # larga demais: corta laterais no centro
        nw = int(h * alvo)
        x = (w - nw) // 2
        im = im.crop((x, 0, x + nw, h))
    else:  # alta demais: corta em cima/embaixo segundo o foco
        nh = int(w / alvo)
        y = int((h - nh) * foco)
        im = im.crop((0, y, w, y + nh))
    im = im.resize((W, H), Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))


def colorir(im):
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255.0

    # 1) Balanço de branco: tira a dominante (amarelo de lâmpada, verde/ciano de piscina).
    #    Usa os tons médios (ignora preto e estouro) e corrige só 70% para não ficar frio.
    l = _lum(a)
    m = (l > 0.15) & (l < 0.85)
    med = a[m].mean(axis=0) if m.sum() > 1000 else a.reshape(-1, 3).mean(axis=0)
    ganho = med.mean() / np.maximum(med, 1e-4)
    ganho = 1 + (ganho - 1) * 0.7
    ganho *= np.array([1.035, 1.0, 0.95])  # tom quente: pele dourada, luz de fim de tarde
    a = np.clip(a * ganho, 0, 1)

    # 2) Exposição igual em todas: leva a mediana de luz para ~0.53 (mais clara).
    med_l = float(np.median(_lum(a)))
    gama = np.clip(np.log(0.53) / np.log(max(min(med_l, 0.95), 0.05)), 0.5, 1.45)
    a = a ** gama
    # Fotos escuras: além do gama, abre as sombras com suavidade (sem lavar o preto).
    if med_l < 0.35:
        k = (0.35 - med_l) / 0.35 * 0.5
        a = a + k * a * (1 - a) ** 2

    # 3) Curva de cinema: S nos tons médios, pretos abertos (fosco) e
    #    altas luzes que "deitam" suave, sem estourar.
    x = a
    s = x + 0.24 * (x - 0.5) * (1 - np.abs(2 * x - 1))
    s = np.where(s > 0.75, 0.75 + (s - 0.75) * (1 - 0.35 * (s - 0.75) / 0.25), s)
    a = 0.045 + s * (0.95 - 0.045)

    # 4) Saturação contida, mais contida ainda nos azuis/cianos fortes.
    l = _lum(a)[..., None]
    sat = np.full(a.shape[:2], 0.84, np.float32)
    azul = np.clip((a[..., 2] - np.maximum(a[..., 0], a[..., 1])) * 4, 0, 1)
    sat -= 0.16 * azul
    a = l + (a - l) * sat[..., None]

    # 5) Separação de tons (look de cinema, bem sutil): sombras levemente
    #    petróleo, meios e luzes âmbar.
    l = _lum(a)[..., None]
    sombra = np.clip(1 - l * 2, 0, 1)
    luz = np.clip(l * 1.4 - 0.2, 0, 1)
    a = a + sombra * np.array([-0.012, 0.004, 0.010]) + luz * np.array([0.022, 0.008, -0.020])

    # 6) Vinheta bem leve para segurar o olhar no centro.
    yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
    r = np.sqrt(((xx / a.shape[1]) - 0.5) ** 2 + ((yy / a.shape[0]) - 0.5) ** 2) / 0.7071
    a = a * (1 - 0.16 * r[..., None] ** 2.0)

    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def com_logo(im, logo_path, largura=200, margem=70):
    """Logo no canto superior esquerdo, com sombra suave para ler em qualquer foto."""
    lg = Image.open(logo_path).convert("RGBA")
    h = int(lg.height * largura / lg.width)
    lg = lg.resize((largura, h), Image.LANCZOS)
    sombra = Image.new("RGBA", lg.size, (0, 0, 0, 0))
    sombra.putalpha(lg.getchannel("A").point(lambda v: int(v * 0.35)))
    sombra = sombra.filter(ImageFilter.GaussianBlur(10))
    # Fundo claro atrás da logo? escurece o canto de leve (degradê redondo) só o necessário.
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255.0
    zona = _lum(a[margem:margem + h, margem:margem + largura]).mean()
    forca = float(np.clip((zona - 0.35) / 0.45, 0, 1)) * 0.55
    if forca > 0:
        yy, xx = np.mgrid[0:im.height, 0:im.width]
        cx, cy = margem + largura / 2, margem + h / 2
        d = np.sqrt(((xx - cx) / (largura * 1.6)) ** 2 + ((yy - cy) / (h * 2.2)) ** 2)
        sh = np.clip(1 - d, 0, 1) ** 1.6 * forca
        a = a * (1 - sh[..., None])
        im = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))
    base = im.convert("RGBA")
    base.alpha_composite(sombra, (margem, margem + 3))
    base.alpha_composite(lg, (margem, margem))
    return base.convert("RGB")


def arquivos(entradas):
    ext = (".jpg", ".jpeg", ".png", ".webp", ".heic", ".tif", ".tiff")
    for e in entradas:
        if os.path.isdir(e):
            for n in sorted(os.listdir(e)):
                if n.lower().endswith(ext):
                    yield os.path.join(e, n)
        else:
            yield e


def main():
    p = argparse.ArgumentParser()
    p.add_argument("entradas", nargs="+")
    p.add_argument("--saida", required=True)
    p.add_argument("--logo")
    p.add_argument("--foco", type=float, default=0.4)
    a = p.parse_args()
    os.makedirs(a.saida, exist_ok=True)
    for f in arquivos(a.entradas):
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        im = colorir(recorte(im, a.foco))
        if a.logo:
            im = com_logo(im, a.logo)
        nome = os.path.splitext(os.path.basename(f))[0] + ".jpg"
        im.save(os.path.join(a.saida, nome), quality=93, subsampling=0)
        print("ok", nome, file=sys.stderr)


if __name__ == "__main__":
    main()
