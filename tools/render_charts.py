from math import hypot
from pathlib import Path

import pymupdf as fitz
from PIL import Image


OUT = Path(__file__).resolve().parents[1] / "src" / "assets"
FONT_DIR = Path("C:/Windows/Fonts")
REG = FONT_DIR / "times.ttf"
ITALIC = FONT_DIR / "timesi.ttf"
BLACK = (0.055, 0.055, 0.055)
VIOLET = (0.42, 0.16, 0.62)
FORMATS = (
    "own-1.png",
    "own-2.png",
    "own-3.png",
    "own-4.png",
)


class Graph:
    def __init__(self, doc, xlim, ylim, dense=False):
        self.page = doc.new_page(width=495, height=274)
        self.xlim, self.ylim = xlim, ylim
        self.left, self.top, self.right, self.bottom = (52, 33, 438, 232)
        self.dense = dense
        self.fonts = {
            "TimesRegular": (REG, fitz.Font(fontfile=str(REG))),
            "TimesItalic": (ITALIC, fitz.Font(fontfile=str(ITALIC))),
        }
        for key, (path, _) in self.fonts.items():
            self.page.insert_font(fontname=key, fontfile=str(path))

    def xy(self, p):
        x, y = p
        x0, x1 = self.xlim
        y0, y1 = self.ylim
        return (
            self.left + (x - x0) * (self.right - self.left) / (x1 - x0),
            self.bottom - (y - y0) * (self.bottom - self.top) / (y1 - y0),
        )

    def line(self, a, b, color=BLACK, width=0.8, dashes=None):
        self.page.draw_line(a, b, color=color, width=width, dashes=dashes)

    def arrow(self, tip, dx, dy, color=BLACK, size=6.0):
        mag = hypot(dx, dy)
        dx, dy = dx / mag, dy / mag
        x, y = tip
        bx, by = x - size * dx, y - size * dy
        span = size * 0.38
        self.page.draw_polyline(
            [tip, (bx - span * dy, by + span * dx), (bx + span * dy, by - span * dx)],
            closePath=True, color=None, fill=color,
        )

    def text(self, x, baseline, value, *, size=13.0, italic=False, align="left"):
        key = "TimesItalic" if italic else "TimesRegular"
        length = self.fonts[key][1].text_length(value, fontsize=size)
        if align == "center":
            x -= length / 2
        elif align == "right":
            x -= length
        self.page.insert_text((x, baseline), value, fontname=key, fontsize=size, color=BLACK)
        return length

    def axis_title(self, x, baseline, name, unit):
        width = self.text(x, baseline, name, italic=True, size=14)
        self.text(x + width, baseline, f", {unit}", size=13)

    def grid(self, xs, ys, xticks, yticks):
        for values, ticks, vertical in ((xs, xticks, True), (ys, yticks, False)):
            for value in values:
                pos = self.xy((value, self.ylim[0]) if vertical else (self.xlim[0], value))
                a, b = ((pos[0], self.top), (pos[0], self.bottom)) if vertical else (
                    (self.left, pos[1]), (self.right, pos[1])
                )
                if self.dense:
                    shade = 0.71 if value in ticks else 0.85
                    self.line(a, b, (shade,) * 3, 0.42)
                else:
                    shade = 0.56 if value in ticks else 0.73
                    self.line(a, b, (shade,) * 3, 0.56, "[3 2] 0")

    def axes(self, x_ticks, y_ticks, x_title, y_title):
        self.line((self.left - 3, self.bottom), (self.right + 18, self.bottom), width=1.1)
        self.line((self.left, self.bottom + 3), (self.left, self.top - 13), width=1.1)
        self.arrow((self.right + 20, self.bottom), 1, 0)
        self.arrow((self.left, self.top - 15), 0, -1)
        for i in x_ticks:
            x, y = self.xy((i, self.ylim[0]))
            self.line((x, y), (x, y + 3.8))
            self.text(x, y + 17, str(i), align="center")
        for i in y_ticks:
            x, y = self.xy((self.xlim[0], i))
            self.line((x - 3.8, y), (x, y))
            if i != 0:
                self.text(x - 7, y + 4, str(i), align="right")
        self.axis_title(self.right - 5, self.bottom + 34, *x_title)
        self.axis_title(self.left - 4, self.top - 21, *y_title)

    def path(self, points, *, color=VIOLET, arrows=True):
        coords = [self.xy(p) for p in points]
        self.page.draw_polyline(coords, color=color, width=1.38)
        if arrows:
            for (x1, y1), (x2, y2) in zip(coords, coords[1:]):
                dx, dy = x2 - x1, y2 - y1
                self.arrow((x1 + 0.56 * dx, y1 + 0.56 * dy), dx, dy, color, size=7.8)

    def point(self, p, label, offset, color=VIOLET):
        x, y = self.xy(p)
        self.page.draw_circle((x, y), 1.65, color=None, fill=color)
        self.text(x + offset[0], y + offset[1], label, italic=True, size=15)


doc = fitz.open()
g = Graph(doc, (0, 500), (0, 250))
tx, ty = range(0, 501, 50), range(0, 251, 50)
g.grid(range(50, 501, 50), range(25, 251, 25), tx, ty)
g.axes(tx, ty, ("T", "K"), ("p", "kPa"))
a, b, c, d = (300, 100), (450, 150), (450, 225), (300, 225)
g.path((a, b, c, d))
for p, letter, offset in ((a, "A", (-14, 15)), (b, "B", (8, 12)),
                          (c, "C", (7, -7)), (d, "D", (-15, -7))):
    g.point(p, letter, offset)

g = Graph(doc, (0, 360), (15, 45), dense=True)
tx, ty = range(0, 361, 40), range(15, 46, 5)
g.grid(range(10, 361, 10), range(16, 46), tx, ty)
g.axes(tx, ty, ("t", "s"), ("T", "°C"))
a, b, c, d = (0, 20), (60, 30), (260, 30), (340, 40)
g.path((a, b, c, d), color=BLACK, arrows=False)
for p, letter, offset in ((a, "A", (7, 14)), (b, "B", (-6, -8)),
                          (c, "C", (-3, 17)), (d, "D", (5, -7))):
    g.point(p, letter, offset, BLACK)
x, y = g.xy((311, 35))
g.text(x, y + 11, "T(t)", italic=True, size=13)

g = Graph(doc, (0, 6), (0, 250))
tx, ty = range(0, 7), range(0, 251, 50)
g.grid(range(1, 7), range(25, 251, 25), tx, ty)
g.axes(tx, ty, ("V", "dm³"), ("p", "kPa"))
a, b, c = (2, 100), (5, 200), (2, 200)
g.path((a, b))
g.path((a, c, b))
for p, letter, offset in ((a, "A", (-14, 15)), (b, "B", (8, -7)), (c, "C", (-14, -7))):
    g.point(p, letter, offset)

g = Graph(doc, (0, 12), (0, 350))
tx, ty = range(0, 13), range(0, 351, 50)
g.grid(range(1, 13), range(25, 351, 25), tx, ty)
g.axes(tx, ty, ("V", "dm³"), ("p", "kPa"))
a, b, c, d = (5, 100), (5, 300), (11, 300), (11, 100)
g.path((a, b, c, d, a))
for p, letter, offset in ((a, "A", (-14, 15)), (b, "B", (-14, -7)), (c, "C", (7, -7)), (d, "D", (7, 15))):
    g.point(p, letter, offset)

for page, name in zip(doc, FORMATS):
    pixmap = page.get_pixmap(matrix=fitz.Matrix(3, 3), alpha=False)
    image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
    image.thumbnail((1050, 670))
    image.save(OUT / name, optimize=True)
