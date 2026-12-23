"""Tone-modulated halftone plates in printing blue on newsprint.
usage: python halftone.py <images_dir>
Writes <images_dir>/print/<name>.png (2-colour palette PNG)."""
import sys, os, math
from PIL import Image, ImageOps, ImageDraw, ImageFilter

PAPER = (226, 223, 213)
BLUE = (28, 60, 107)
JOBS = {  # name: (output width, cell px, gamma lift)
    "tuba": (1200, 6, 0.75),
    "orquesta": (1200, 6, 0.45),
    "familia": (1080, 5, 0.5),
    "grado-diplomas": (960, 5, 0.75),
    "grado-companeros": (592, 5, 0.7),
    "retrato": (460, 4, 0.6),
}
SS = 3  # supersampling for smooth dots

def plate(src, dst, width, cell, gamma):
    im = Image.open(src).convert("L")
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im = ImageOps.autocontrast(im, cutoff=1)
    im = Image.blend(im, ImageOps.equalize(im), 0.5)  # local tone separation so faces hold
    if gamma != 1.0:
        im = im.point(lambda v: round(255 * (v / 255) ** gamma))
    w, h = im.size
    small = im.resize((math.ceil(w / cell), math.ceil(h / cell)), Image.BOX)
    big = Image.new("L", (w * SS, h * SS), 0)
    d = ImageDraw.Draw(big)
    c = cell * SS
    for gy in range(small.height):
        for gx in range(small.width):
            ink = (1 - small.getpixel((gx, gy)) / 255) * 0.8  # cap: shadows never fill solid
            if ink < 0.04:
                continue
            r = c * 0.5 * math.sqrt(ink) * 1.3  # area-proportional, dots merge in shadows
            cx = gx * c + c / 2 + (c / 2 if gy % 2 else 0)
            cy = gy * c + c / 2
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=255)
    mask = big.resize((w, h), Image.LANCZOS)
    out = Image.composite(Image.new("RGB", (w, h), BLUE), Image.new("RGB", (w, h), PAPER), mask)
    out = out.quantize(colors=8, method=Image.Quantize.MEDIANCUT)
    out.save(dst, optimize=True)
    print(dst, out.size, os.path.getsize(dst) // 1024, "KB")

if __name__ == "__main__":
    root = sys.argv[1]
    os.makedirs(os.path.join(root, "print"), exist_ok=True)
    for name, (w, cell, g) in JOBS.items():
        plate(os.path.join(root, name + ".jpg"), os.path.join(root, "print", name + ".png"), w, cell, g)
