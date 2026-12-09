"""Jednorazowa normalizacja indeksów: wszystkie indeksy dolne zapisywane jako _x lub _{xy}.

Portal (rich() w app.js, inline() w intros_md.py, text() w intro_figures.py) zamienia ten zapis na indeks dolny.
"""
import re
import sys
from pathlib import Path

SUB = dict(zip("₀₁₂₃₄₅₆₇₈₉ₐₑₒₓₕₖₗₘₙₚₛₜᵢᵣᵤᵥᵧ", "0123456789aeoxhklmnpstiruvy"))
CAPS = dict(zip("ᴬᴮᴀᴅᶜᴰˣ", "ABADCDX"))
WORD = "A-Za-z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ"
FIXED = [("v₀A", "v_{0A}"), ("v₀B", "v_{0B}"), ("Wg,cykl", "W_{g,cykl}"), ("ΔUcykl", "ΔU_cykl")]
GLUED = ["Qpob", "Qodd", "Qmetal", "Qciecz", "Qnetto", "Ttop", "Tgor", "Tzim", "Estrat", "Ppróbki", "Pstrat",
         "Wcal", "Wcykl", "EPCmax", "Wg"]


def run_sub(text, table):
    def repl(m):
        idx = "".join(table[ch] for ch in m.group(2))
        nxt = text[m.end():m.end() + 1]
        return m.group(1) + ("_{" + idx + "}" if nxt and re.match(f"[{WORD}]", nxt) else "_" + idx)
    return re.sub(rf"([^\s_])([{''.join(table)}]+)", repl, text)


def normalize(text):
    for old, new in FIXED:
        text = text.replace(old, new)
    for word in GLUED:
        base = "EPC" if word.startswith("EPC") else word[0]
        text = re.sub(f"(?<![{WORD}_]){word}(?![{WORD}])", f"{base}_{word[len(base):]}", text)
    text = run_sub(text, CAPS)
    return run_sub(text, SUB)


if __name__ == "__main__":
    for name in sys.argv[1:]:
        path = Path(name)
        old = path.read_text("utf8")
        new = normalize(old)
        path.write_text(new, "utf8")
        print(name, sum(a != b for a, b in zip(old.splitlines(), new.splitlines())), "linii")
