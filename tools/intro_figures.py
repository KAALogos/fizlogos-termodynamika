"""Rysuje schematy SVG do wstępów i lekcji o pracy (src/figures/*.svg)."""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src" / "figures"
INK, ACC, GREEN, GRID, FILL = "#22203a", "#5232aa", "#17654d", "#d9dce6", "#e7e1f7"
FONT = 'font-family="Georgia,serif"'


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" '
            f'font-size="15" {FONT} fill="{INK}">'
            '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            '<path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>' + body + "</svg>")


def line(x1, y1, x2, y2, c=INK, w=1.6, arrow=False, dash=""):
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"'
            + (f' stroke-dasharray="{dash}"' if dash else "") + (' marker-end="url(#ar)"' if arrow else "") + "/>")


def text(x, y, s, anchor="middle", size=15, c=INK, italic=False, weight=""):
    size = round(size * 1.2, 1)
    return (f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-size="{size}" fill="{c}"'
            + (' font-style="italic"' if italic else "") + (f' font-weight="{weight}"' if weight else "") + f">{s}</text>")


def rect(x, y, w, h, fill="none", c=INK, sw=1.6, rx=0, dash=""):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{c}" stroke-width="{sw}"'
            + (f' stroke-dasharray="{dash}"' if dash else "") + "/>")


class Axes:
    def __init__(self, x0, y0, w, h, xlim, ylim):
        self.x0, self.y0, self.w, self.h, self.xlim, self.ylim = x0, y0, w, h, xlim, ylim

    def p(self, x, y):
        return (self.x0 + (x - self.xlim[0]) / (self.xlim[1] - self.xlim[0]) * self.w,
                self.y0 - (y - self.ylim[0]) / (self.ylim[1] - self.ylim[0]) * self.h)

    def draw(self, xticks, yticks, xlabel, ylabel):
        out = []
        for t in xticks:
            x, _ = self.p(t, self.ylim[0])
            out += [line(x, self.y0, x, self.y0 - self.h, GRID, 1), text(x, self.y0 + 19, fmt(t), size=13)]
        for t in yticks:
            _, y = self.p(self.xlim[0], t)
            out += [line(self.x0, y, self.x0 + self.w, y, GRID, 1), text(self.x0 - 8, y + 4, fmt(t), "end", 13)]
        out += [line(self.x0, self.y0, self.x0 + self.w + 14, self.y0, arrow=True),
                line(self.x0, self.y0, self.x0, self.y0 - self.h - 14, arrow=True),
                text(self.x0 + self.w + 14, self.y0 - 9, xlabel, "end", 14, italic=False),
                text(self.x0 + 6, self.y0 - self.h - 16, ylabel, "start", 14)]
        return "".join(out)


def fmt(t):
    return f"{t:g}".replace(".", ",")


def scatter(rnd, x0, y0, w, h, cols, rows, jitter=0.3):
    pts = []
    for r in range(rows):
        for c in range(cols):
            pts.append((x0 + (c + 0.5 + (rnd.random() - 0.5) * jitter * 2) * w / cols,
                        y0 + (r + 0.5 + (rnd.random() - 0.5) * jitter * 2) * h / rows))
    return pts


def cylinder(x, y, w, h, piston_y, prev_y=None, n=12, seed=1, label=None):
    out = [f'<path d="M{x} {y}V{y + h}H{x + w}V{y}" fill="none" stroke="{INK}" stroke-width="2.2"/>',
           rect(x + 2, piston_y, w - 4, 12, "#b9b4c9", INK, 1.4)]
    if prev_y is not None:
        out.append(line(x + 2, prev_y + 6, x + w - 2, prev_y + 6, ACC, 1.6, dash="6 4"))
    rnd = random.Random(seed)
    top = max(piston_y, prev_y or 0) + 22
    for cx, cy in scatter(rnd, x + 8, top, w - 16, y + h - top - 8, 4, 3):
        out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="3.2" fill="{ACC}"/>')
    if label:
        out.append(text(x + w / 2, y + h + 22, label, size=14))
    return "".join(out)


def f_cylinders():
    b = []
    b.append(cylinder(60, 40, 110, 170, 110, prev_y=70, seed=2, label="A: tłok w dół"))
    b.append(line(115, 84, 115, 104, ACC, 2, arrow=True))
    b.append(line(205, 140, 178, 140, GREEN, 2.4, arrow=True))
    b.append(text(212, 136, "energia", "start", 13, GREEN))
    b.append(text(212, 152, "do gazu", "start", 13, GREEN))
    b.append(cylinder(330, 40, 110, 170, 70, prev_y=110, seed=3, label="B: tłok w górę"))
    b.append(line(385, 104, 385, 84, ACC, 2, arrow=True))
    b.append(line(446, 140, 474, 140, GREEN, 2.4, arrow=True))
    b.append(text(480, 136, "energia", "start", 13, GREEN))
    b.append(text(480, 152, "od gazu", "start", 13, GREEN))
    return svg(560, 240, "".join(b))


def f_piston_area():
    x, y, w = 150, 30, 150
    b = [f'<path d="M{x} {y}V230H{x + w}V{y}" fill="none" stroke="{INK}" stroke-width="2.2"/>',
         rect(x + 2, 140, w - 4, 12, "#ece9f3", INK, 1.2, dash="5 4"),
         f'<rect x="{x + 2}" y="76" width="{w - 4}" height="64" fill="{FILL}" stroke="none"/>',
         rect(x + 2, 64, w - 4, 12, "#b9b4c9", INK, 1.4),
         line(x + w + 22, 76, x + w + 22, 140, ACC, 1.4), line(x + w + 15, 76, x + w + 29, 76, ACC, 1.4),
         line(x + w + 15, 140, x + w + 29, 140, ACC, 1.4), text(x + w + 34, 113, "h", "start", 16, ACC, True),
         text(x + w / 2, 114, "ΔV = S·h", size=15),
         line(x + w / 2, 58, x + w / 2, 18, GREEN, 2.4, arrow=True), text(x + w / 2 + 10, 28, "F = p·S", "start", 15, GREEN),
         text(x - 10, 72, "S", "end", 16, italic=True), line(x - 6, 70, x + 8, 70, INK, 1)]
    return svg(460, 250, "".join(b))


def f_pv_curve():
    a = Axes(70, 250, 380, 205, (0, 5), (0, 180))
    b = [a.draw(range(0, 6), range(0, 181, 30), "V [dm³]", "p [kPa]")]
    for i in range(8):
        v0 = 2 + i * 0.25
        x0, y0 = a.p(v0, 0)
        x1, y1 = a.p(v0 + 0.25, 300 / (v0 + 0.125))
        b.append(f'<rect x="{x0:.1f}" y="{y1:.1f}" width="{x1 - x0:.1f}" height="{y0 - y1:.1f}" fill="{FILL}" stroke="{ACC}" stroke-width=".8"/>')
    pts = " ".join("%.1f,%.1f" % a.p(v, 300 / v) for v in [1.6 + k * 0.05 for k in range(65)])
    b.append(f'<polyline points="{pts}" fill="none" stroke="{INK}" stroke-width="2.4"/>')
    for v in (2, 4):
        x, y = a.p(v, 300 / v)
        b += [line(x, y, x, a.y0, INK, 1.2, dash="4 3"), f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.5" fill="{INK}"/>']
    b += [text(*map(lambda t: t, (a.p(2, 150)[0] + 10, a.p(2, 150)[1] - 6)), "X", "start", 15, weight="bold"),
          text(a.p(4, 75)[0] + 10, a.p(4, 75)[1] - 6, "Y", "start", 15, weight="bold")]
    x1, y1 = a.p(3.35, 300 / 3.35)
    x2, y2 = a.p(2.75, 300 / 2.75)
    b.append(line(x1 + 6, y1 - 10, x2 + 6, y2 - 10, ACC, 2.2, arrow=True))
    return svg(480, 280, "".join(b))


def f_energy_box(w_label, q_label, inside):
    b = [rect(190, 60, 140, 90, "#f4f1fb", INK, 2, 10), text(260, 98, "GAZ", size=17, weight="bold"),
         text(260, 124, inside, size=15),
         line(60, 105, 186, 105, GREEN, 3, arrow=True), text(118, 94, w_label, size=15, c=GREEN),
         line(334, 105, 460, 105, ACC, 3, arrow=True), text(400, 94, q_label, size=15, c=ACC)]
    return svg(520, 200, "".join(b))


def f_temperature():
    a = Axes(70, 230, 380, 180, (0, 90), (280, 340))
    b = [a.draw(range(0, 91, 15), range(280, 341, 10), "t [s]", "T [K]")]
    pts = [(0, 295), (35, 325), (90, 295)]
    b.append(f'<polyline points="{" ".join("%.1f,%.1f" % a.p(*q) for q in pts)}" fill="none" stroke="{INK}" stroke-width="2.4"/>')
    for t, T in pts:
        x, y = a.p(t, T)
        b += [f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.5" fill="{ACC}"/>', text(x + (10 if t == 0 else -10 if t == 90 else 0), y + (22 if t == 0 else -12), f"{T} K", "start" if t == 0 else "end" if t == 90 else "middle", 14, ACC)]
    return svg(480, 262, "".join(b))


def f_cycle():
    a = Axes(70, 250, 360, 205, (0, 5), (0, 200))
    b = [a.draw(range(0, 6), range(0, 201, 40), "V [dm³]", "p [kPa]")]
    K, M, N, P = a.p(2, 160), a.p(3.5, 160), a.p(3.5, 100), a.p(2, 100)
    b.append(f'<polygon points="{K[0]},{K[1]} {M[0]},{M[1]} {N[0]},{N[1]} {P[0]},{P[1]}" fill="{FILL}" stroke="{INK}" stroke-width="2.4"/>')
    for (p1, p2) in ((K, M), (M, N), (N, P), (P, K)):
        mx, my = (p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2
        dx, dy = (p2[0] - p1[0]), (p2[1] - p1[1])
        L = math.hypot(dx, dy)
        b.append(line(mx - dx / L * 9, my - dy / L * 9, mx + dx / L * 9, my + dy / L * 9, ACC, 3, arrow=True))
    for name, p_, dx, dy in (("K", K, -8, -8), ("M", M, 8, -8), ("N", N, 8, 18), ("P", P, -8, 18)):
        b.append(text(p_[0] + dx, p_[1] + dy, name, "end" if dx < 0 else "start", 15, weight="bold"))
    return svg(460, 280, "".join(b))


def f_molecules():
    b = []
    for i, (T, scale, seed) in enumerate((("T₁ = 280 K", 14, 4), ("T₂ = 340 K", 26, 5))):
        x0 = 40 + i * 260
        b.append(rect(x0, 30, 200, 150, "#faf9fd", INK, 2.4, 4))
        rnd = random.Random(seed)
        for cx, cy in scatter(rnd, x0 + 15, 45, 170, 120, 4, 3, 0.2):
            ang = rnd.random() * 2 * math.pi
            L = scale * (0.75 + rnd.random() * 0.5)
            b += [f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="4" fill="{ACC}"/>',
                  line(cx, cy, cx + L * math.cos(ang), cy + L * math.sin(ang), GREEN, 1.6, arrow=True)]
        b.append(text(x0 + 100, 205, T, size=15))
    b.append(text(270, 232, "V = const, n = const", size=14))
    return svg(540, 245, "".join(b))


def f_isochores():
    a = Axes(70, 250, 360, 205, (0, 500), (0, 250))
    b = [a.draw(range(0, 501, 100), range(0, 251, 50), "T [K]", "p [kPa]")]
    for slope, name in ((0.5, "V₁"), (0.3, "V₂")):
        p0, p1, p2 = a.p(0, 0), a.p(200, 200 * slope), a.p(450, 450 * slope)
        b += [line(*p0, *p1, ACC, 2, dash="6 4"), line(*p1, *p2, ACC, 2.6),
              text(p2[0] + 8, p2[1] + 5, name, "start", 16, ACC, True)]
    return svg(470, 280, "".join(b))


def f_cp_split():
    x, w = 70, 140
    b = [f'<path d="M{x} 30V210H{x + w}V30" fill="none" stroke="{INK}" stroke-width="2.2"/>',
         rect(x + 2, 70, w - 4, 12, "#b9b4c9", INK, 1.4), rect(x + 45, 48, 50, 22, "#8f88a8", INK, 1.2),
         text(x + w / 2, 150, "ΔU", size=17, italic=True),
         line(x + w / 2, 250, x + w / 2, 214, ACC, 2.6, arrow=True), text(x + w / 2 + 10, 246, "Q", "start", 16, ACC, True),
         line(x + w + 10, 90, x + w + 10, 50, GREEN, 2.6, arrow=True), text(x + w + 18, 62, "Wg", "start", 16, GREEN, True),
         text(420, 70, "Q", size=18, c=ACC, italic=True),
         line(410, 80, 360, 140, INK, 1.6, arrow=True), line(430, 80, 480, 140, INK, 1.6, arrow=True),
         text(355, 162, "ΔU", size=17, italic=True), text(485, 162, "Wg", size=17, c=GREEN, italic=True),
         text(420, 196, "Q = ΔU + Wg", size=15)]
    return svg(540, 262, "".join(b))


def f_two_bodies():
    b = [rect(30, 30, 460, 150, "none", INK, 1.6, 12, "8 5"),
         rect(70, 65, 140, 80, "#fde9e1", INK, 1.8, 8), text(140, 100, "A", size=17, weight="bold"), text(140, 124, "65°C", size=15),
         rect(310, 65, 140, 80, "#e1eefb", INK, 1.8, 8), text(380, 100, "B", size=17, weight="bold"), text(380, 124, "18°C", size=15),
         line(216, 105, 304, 105, ACC, 3, arrow=True), text(260, 94, "Q", size=16, c=ACC, italic=True),
         text(140, 168, "Q₁ &lt; 0", size=15), text(380, 168, "Q₂ &gt; 0", size=15)]
    return svg(520, 205, "".join(b))


def f_phases():
    b = []
    rnd = random.Random(7)
    for i, title in enumerate(("ciało stałe", "ciało stałe i ciecz", "ciecz")):
        x0 = 20 + i * 190
        b.append(rect(x0, 30, 140, 120, "#faf9fd", INK, 1.8, 6))
        for r in range(5):
            for c in range(6):
                cx, cy = x0 + 22 + c * 19.5, 50 + r * 20
                lattice = i == 0 or (i == 1 and c < 3)
                if not lattice:
                    cx += (rnd.random() - 0.5) * 9 + (6 if i == 1 else 0)
                    cy += (rnd.random() - 0.5) * 12
                b.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="6" fill="{ACC}" fill-opacity=".8"/>')
        b += [text(x0 + 70, 172, title, size=14), text(x0 + 70, 194, "T = Ttop", size=14, italic=True)]
        if i < 2:
            b.append(line(x0 + 146, 90, x0 + 184, 90, GREEN, 2.6, arrow=True))
    b.append(text(285, 222, "dopływ energii", size=13, c=GREEN))
    return svg(570, 232, "".join(b))


def f_heater():
    b = [rect(20, 85, 120, 56, "#fdf0d8", INK, 1.8, 8), text(80, 118, "GRZAŁKA", size=14, weight="bold"),
         line(140, 113, 220, 113, INK, 3), text(180, 103, "E", size=16, italic=True),
         f'<path d="M220 113C255 113 255 60 290 60" fill="none" stroke="{GREEN}" stroke-width="3" marker-end="url(#ar)"/>',
         f'<path d="M220 113C255 113 255 166 290 166" fill="none" stroke="{ACC}" stroke-width="3" marker-end="url(#ar)"/>',
         rect(295, 34, 160, 52, "#e5f4ec", INK, 1.8, 8), text(375, 58, "PRÓBKA", size=14, weight="bold"), text(375, 78, "Qpob", size=14, c=GREEN, italic=True),
         rect(295, 140, 250, 52, "#efeaf9", INK, 1.8, 8), text(420, 164, "NACZYNIE I OTOCZENIE", size=13, weight="bold"), text(420, 184, "Estrat", size=14, c=ACC, italic=True)]
    return svg(560, 210, "".join(b))


def f_pv_point():
    a = Axes(70, 210, 330, 165, (0, 5), (0, 200))
    b = [a.draw(range(0, 6), range(0, 201, 50), "V [dm³]", "p [kPa]")]
    x, y = a.p(3, 120)
    b += [line(x, y, x, a.y0, ACC, 1.2, dash="4 3"), line(a.x0, y, x, y, ACC, 1.2, dash="4 3"),
          f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5.5" fill="{ACC}"/>', text(x + 10, y - 8, "stan gazu", "start", 14, ACC)]
    return svg(440, 240, "".join(b))


def f_first_law():
    b = [rect(160, 50, 160, 90, "#f4f1fb", INK, 2, 10, "8 5"), text(240, 90, "GAZ", size=17, weight="bold"), text(240, 116, "ΔU", size=16, italic=True),
         line(40, 95, 156, 95, ACC, 3, arrow=True), text(95, 84, "Q", size=16, c=ACC, italic=True),
         line(240, 200, 240, 144, GREEN, 3, arrow=True), text(250, 186, "W", "start", 16, GREEN, True),
         text(240, 230, "ΔU = Q + W,  W = −Wg", size=15)]
    return svg(480, 245, "".join(b))


FIGURES = {
    "t3-cylindry": (f_cylinders, "Dwa cylindry z gazem. W cylindrze A tłok przesuwa się w dół, energia przez pracę dopływa do gazu. W cylindrze B tłok przesuwa się w górę, energia odpływa od gazu."),
    "t3-tlok": (lambda: f_piston_area(), "Cylinder z tłokiem o powierzchni S przesuniętym o h. Dodatkowa objętość ΔV = S·h, siła gazu F = p·S skierowana w górę."),
    "t3-pole": (f_pv_curve, "Wykres p(V): krzywa od X (2 dm³; 150 kPa) do Y (4 dm³; 75 kPa), kierunek od Y do X. Obszar pod krzywą przybliżony wąskimi prostokątami."),
    "t3-bilans": (lambda: f_energy_box("W = +90 J", "Q = −35 J", "ΔU = ?"), "Schemat gazu: praca nad gazem W = +90 J dopływa, ciepło Q = −35 J odpływa, zmiana energii wewnętrznej nieznana."),
    "t3-temperatura": (f_temperature, "Wykres T(t): temperatura rośnie od 295 K w chwili 0 s do 325 K w chwili 35 s, potem spada do 295 K w chwili 90 s."),
    "t3-cykl": (f_cycle, "Wykres p(V): prostokątny cykl K (2; 160) → M (3,5; 160) → N (3,5; 100) → P (2; 100) → K, zgodnie z ruchem wskazówek zegara."),
    "t1-czasteczki": (f_molecules, "Dwa jednakowe sztywne naczynia z 12 cząsteczkami. W naczyniu o temperaturze 340 K strzałki prędkości są średnio dłuższe niż w naczyniu o temperaturze 280 K."),
    "t1-izochory": (f_isochores, "Wykres p(T) z dwiema prostymi przez początek układu: V₁ przez (200 K; 100 kPa), V₂ przez (200 K; 60 kPa). Prosta V₁ jest bardziej stroma."),
    "t1-cp": (f_cp_split, "Cylinder z obciążonym tłokiem: ciepło Q dopływa do gazu, gaz zwiększa energię wewnętrzną ΔU i wykonuje pracę Wg. Obok podział Q na ΔU i Wg."),
    "t2-ciala": (f_two_bodies, "Układ izolowany: ciało A o temperaturze 65°C przekazuje ciepło ciału B o temperaturze 18°C. Q₁ < 0, Q₂ > 0."),
    "t2-fazy": (f_phases, "Trzy schematy cząstek w temperaturze topnienia: uporządkowane ciało stałe, ciało stałe razem z cieczą oraz ciecz. Między nimi dopływ energii."),
    "t2-grzalka": (f_heater, "Energia E z grzałki dzieli się na ciepło pobrane przez próbkę Qpob i energię przekazaną naczyniu i otoczeniu Estrat."),
    "lekcja-punkt": (f_pv_point, "Osie wykresu p(V) z jednym punktem oznaczającym stan gazu."),
    "lekcja-tlok": (lambda: f_piston_area(), "Cylinder z tłokiem o powierzchni S, siła gazu F = p·S."),
    "lekcja-bilans": (f_first_law, "Granica gazu: ciepło Q i praca nad gazem W zmieniają energię wewnętrzną ΔU."),
}

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for key, (fn, _) in FIGURES.items():
        (OUT / f"{key}.svg").write_text(fn(), encoding="utf8")
    print(len(FIGURES), "rysunków")
