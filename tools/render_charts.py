"""Generuje wektorowe wykresy own-1.svg .. own-4.svg w palecie Monografii."""
import html
from math import hypot
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src" / "assets"
INK = "#171614"
ACC = "#1B4D6E"
FONT = 'Georgia, "Times New Roman", serif'


class Graph:
    def __init__(self, xlim, ylim, dense=False):
        self.w, self.h = 495, 274
        self.xlim, self.ylim = xlim, ylim
        self.left, self.top, self.right, self.bottom = (52, 33, 438, 232)
        self.dense = dense
        self.els = []

    def xy(self, p):
        x, y = p
        x0, x1 = self.xlim
        y0, y1 = self.ylim
        return (
            self.left + (x - x0) * (self.right - self.left) / (x1 - x0),
            self.bottom - (y - y0) * (self.bottom - self.top) / (y1 - y0),
        )

    def line(self, a, b, color=INK, width=0.8, dash="", arrow=False):
        end = ' marker-end="url(#ar)"' if arrow else ""
        da = f' stroke-dasharray="{dash}"' if dash else ""
        self.els.append(
            f'<line x1="{a[0]:.2f}" y1="{a[1]:.2f}" x2="{b[0]:.2f}" y2="{b[1]:.2f}" '
            f'stroke="{color}" stroke-width="{width}"{da}{end}/>'
        )

    def arrow_at(self, tip, dx, dy, color=INK, size=7.2):
        mag = hypot(dx, dy)
        if mag == 0:
            return
        dx, dy = dx / mag, dy / mag
        x, y = tip
        bx, by = x - size * dx, y - size * dy
        span = size * 0.42
        pts = [
            (x, y),
            (bx - span * dy, by + span * dx),
            (bx + span * dy, by - span * dx),
        ]
        s = " ".join(f"{px:.2f},{py:.2f}" for px, py in pts)
        self.els.append(f'<polygon points="{s}" fill="{color}"/>')

    def text(self, x, baseline, value, *, size=13.0, italic=False, align="start", color=INK):
        anchor = {"left": "start", "center": "middle", "right": "end"}.get(align, align)
        it = ' font-style="italic"' if italic else ""
        self.els.append(
            f'<text x="{x:.2f}" y="{baseline:.2f}" text-anchor="{anchor}" '
            f'font-size="{size:.1f}" fill="{color}"{it}>{html.escape(value)}</text>'
        )

    def axis_title(self, x, baseline, name, unit):
        self.text(x, baseline, f"{name}, {unit}", size=13.5, align="right")

    def grid(self, xs, ys, xticks, yticks):
        xt, yt = set(xticks), set(yticks)
        for values, ticks, vertical in ((xs, xt, True), (ys, yt, False)):
            for value in values:
                pos = self.xy((value, self.ylim[0]) if vertical else (self.xlim[0], value))
                a, b = ((pos[0], self.top), (pos[0], self.bottom)) if vertical else (
                    (self.left, pos[1]), (self.right, pos[1])
                )
                if self.dense:
                    col = "#C8C1B4" if value in ticks else "#E5E0D5"
                    self.line(a, b, col, 0.65 if value in ticks else 0.45)
                else:
                    col = "#B7AFA2" if value in ticks else "#D7D0C4"
                    self.line(a, b, col, 0.7 if value in ticks else 0.55, "3 2")

    def axes(self, x_ticks, y_ticks, x_title, y_title):
        self.line((self.left - 3, self.bottom), (self.right + 18, self.bottom), INK, 1.25, arrow=True)
        self.line((self.left, self.bottom + 3), (self.left, self.top - 14), INK, 1.25, arrow=True)
        for i in x_ticks:
            x, y = self.xy((i, self.ylim[0]))
            self.line((x, y), (x, y + 4), INK, 1.0)
            self.text(x, y + 17, str(i), align="center")
        for i in y_ticks:
            x, y = self.xy((self.xlim[0], i))
            self.line((x - 4, y), (x, y), INK, 1.0)
            if i != 0:
                self.text(x - 7, y + 4, str(i), align="right")
        self.text(self.right + 16, self.bottom + 34, f"{x_title[0]}, {x_title[1]}", size=13.5, italic=True, align="right")
        self.text(self.left - 6, self.top - 20, f"{y_title[0]}, {y_title[1]}", size=13.5, italic=True, align="left")

    def path(self, points, *, color=ACC, arrows=True):
        coords = [self.xy(p) for p in points]
        s = " ".join(f"{x:.2f},{y:.2f}" for x, y in coords)
        self.els.append(f'<polyline points="{s}" fill="none" stroke="{color}" stroke-width="1.8" stroke-linejoin="round"/>')
        if arrows:
            for (x1, y1), (x2, y2) in zip(coords, coords[1:]):
                dx, dy = x2 - x1, y2 - y1
                self.arrow_at((x1 + 0.56 * dx, y1 + 0.56 * dy), dx, dy, color, size=7.5)

    def point(self, p, label, offset, color=ACC):
        x, y = self.xy(p)
        self.els.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="2.4" fill="{color}"/>')
        self.text(x + offset[0], y + offset[1], label, italic=True, size=14.5)

    def to_svg(self):
        defs = (
            '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" '
            'markerHeight="6.5" orient="auto-start-reverse">'
            '<path d="M0 1L9.5 5L0 9L2.2 5z" fill="context-stroke"/></marker></defs>'
        )
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" '
            f'viewBox="0 0 {self.w} {self.h}" font-family=\'{FONT}\' fill="{INK}">'
            f'{defs}{"".join(self.els)}</svg>'
        )


def make_charts():
    # own-1: p(T)
    g1 = Graph((0, 500), (0, 250))
    tx, ty = range(0, 501, 50), range(0, 251, 50)
    g1.grid(range(50, 501, 50), range(25, 251, 25), tx, ty)
    g1.axes(tx, ty, ("T", "K"), ("p", "kPa"))
    a, b, c, d = (300, 100), (450, 150), (450, 225), (300, 225)
    g1.path((a, b, c, d))
    for p, letter, offset in ((a, "A", (-14, 15)), (b, "B", (8, 12)), (c, "C", (7, -7)), (d, "D", (-15, -7))):
        g1.point(p, letter, offset)

    # own-2: T(t) dense grid (aligns pixel-for-pixel with .phase-window in .melting-lesson)
    g2 = Graph((0, 360), (15, 45), dense=True)
    tx, ty = range(0, 361, 40), range(15, 46, 5)
    g2.grid(range(10, 361, 10), range(16, 46), tx, ty)
    g2.axes(tx, ty, ("t", "s"), ("T", "°C"))
    a, b, c, d = (0, 20), (60, 30), (260, 30), (340, 40)
    g2.path((a, b, c, d), color=INK, arrows=False)
    for p, letter, offset in ((a, "A", (7, 14)), (b, "B", (-6, -8)), (c, "C", (-3, 17)), (d, "D", (5, -7))):
        g2.point(p, letter, offset, INK)
    x, y = g2.xy((311, 35))
    g2.text(x, y + 11, "T(t)", italic=True, size=13)

    # own-3: p(V) paths AB and ACB
    g3 = Graph((0, 6), (0, 250))
    tx, ty = range(0, 7), range(0, 251, 50)
    g3.grid(range(1, 7), range(25, 251, 25), tx, ty)
    g3.axes(tx, ty, ("V", "dm³"), ("p", "kPa"))
    a, b, c = (2, 100), (5, 200), (2, 200)
    g3.path((a, b))
    g3.path((a, c, b))
    for p, letter, offset in ((a, "A", (-14, 15)), (b, "B", (8, -7)), (c, "C", (-14, -7))):
        g3.point(p, letter, offset)

    # own-4: p(V) rectangular cycle ABCD
    g4 = Graph((0, 12), (0, 350))
    tx, ty = range(0, 13), range(0, 351, 50)
    g4.grid(range(1, 13), range(25, 351, 25), tx, ty)
    g4.axes(tx, ty, ("V", "dm³"), ("p", "kPa"))
    a, b, c, d = (5, 100), (5, 300), (11, 300), (11, 100)
    g4.path((a, b, c, d, a))
    for p, letter, offset in ((a, "A", (-14, 15)), (b, "B", (-14, -7)), (c, "C", (7, -7)), (d, "D", (7, 15))):
        g4.point(p, letter, offset)

    for idx, g in enumerate((g1, g2, g3, g4), 1):
        (OUT / f"own-{idx}.svg").write_text(g.to_svg(), encoding="utf8")
        old_png = OUT / f"own-{idx}.png"
        if old_png.exists():
            old_png.unlink()
    print("Wygenerowano wektorowe own-1.svg .. own-4.svg")


if __name__ == "__main__":
    make_charts()
