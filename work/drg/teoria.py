# Wstępy GPT (drgania.md, część B) → src/intros.md jako Temat 16–18, z moimi tekstami alternatywnymi
import re
from pathlib import Path
md = Path("work/drg/gpt/drgania.md").read_text("utf8")
B = md[md.index("## Temat 1\n"):md.index("# C. Wskazówki")].rstrip() + "\n"
ALT = {
 "d-membrana": "Trzy położenia membrany zawieszonej na sprężystym zawieszeniu między dwiema ramami: x = −4 cm, siła wypadkowa skierowana w prawo; x = 0, siła wypadkowa równa zeru; x = +2 cm, siła wypadkowa skierowana w lewo i o połowę krótsza niż przy x = −4 cm.",
 "d-fazy": "Wykres wychylenia x od czasu dla dwóch drgań o amplitudzie 6 mm i okresie 0,2 s. Krzywa A ma maksimum w chwili 0, krzywa B w chwili 0,05 s; przesunięcie między maksimami wynosi T/4.",
 "d-wykresy-faza": "Trzy wykresy od t/T = 0 do 1,25: x/A zaczyna od 1, v_x/v_max od 0 i maleje do −1 w chwili T/4, a_x/a_max zaczyna od −1. Krzywe są przesunięte względem siebie o ćwierć okresu.",
 "d-sprezyna-pionowa": "Lampa na pionowej sprężynie w równowadze. Długość swobodna sprężyny 20 cm, wydłużenie w równowadze 10 cm. Na lampę działają siła sprężystości skierowana w górę i siła grawitacji skierowana w dół, o równych długościach.",
 "d-wahadlo": "Wahadło o długości 100 cm wychylone o kąt θ = 8° od pionu. Na kulkę działają siła grawitacji pionowo w dół i siła naciągu nici wzdłuż nici ku punktowi O; składowa styczna F_t jest prostopadła do nici i skierowana ku położeniu równowagi.",
 "d-pomiar-wahadla": "Wykres T² od długości l: punkty (0,25 m; 1 s²), (0,5; 2), (0,75; 3), (1; 4) leżą na prostej przez początek układu. Trójkąt nachylenia: Δl = 0,75 m, Δ(T²) = 3,00 s².",
 "d-energia-sprezyny": "Wykres wartości siły F od odkształcenia u: prosta od (0; 0) do (10 cm; 12 N). Zacieniowany trójkąt pod prostą do u = 6 cm, gdzie F = 7,2 N, przedstawia energię sprężystości E_s.",
 "d-energia-drgan": "Wykres energii od x/A od −1 do 1: energia potencjalna jest parabolą równą 0 w środku i 1 na krańcach, energia kinetyczna odwrotnie, a energia całkowita jest stała i równa 1.",
 "d-bilans-zderzenia": "Słupki energii w trzech chwilach zderzenia sprężystego: przed kontaktem E_k = 1 i E_s = 0, podczas kontaktu E_k = 0,75 i E_s = 0,25, po rozłączeniu E_k = 1 i E_s = 0. Suma w każdej chwili wynosi 1.",
}
def alt(m):
    k = m.group(1)
    return f":::rysunek {k}\n{ALT.pop(k)}\n:::"
B = re.sub(r":::rysunek (\S+)\n.*?\n:::", alt, B, flags=re.S)
assert not ALT, ALT
B = re.sub(r"^## Temat (\d+)", lambda m: f"## Temat {int(m.group(1)) + 15}", B, flags=re.M)
p = Path("src/intros.md")
s = p.read_text("utf8").rstrip() + "\n\n" + B
p.write_text(s, encoding="utf8")
print(re.findall(r"^## Temat \d+", s, flags=re.M)[-3:])
