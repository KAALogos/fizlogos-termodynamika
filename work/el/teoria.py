# Wstępy GPT (elektrostatyka.md, część B) → src/intros.md jako Temat 19–21, z moimi tekstami alternatywnymi
import re
from pathlib import Path
md = Path("work/el/gpt/elektrostatyka.md").read_text("utf8")
B = md[md.index("## Temat 1\n"):md.index("# C. Wskazówki")].rstrip() + "\n"
B = B.replace("**Uzupełnienie — pojemność kondensatora (poza bezpośrednimi wymaganiami VII PP 2024)**",
              "**Uzupełnienie — pojemność kondensatora (poza wymaganiami działu VII)**")
ALT = {
 "e-zachowanie-ladunku": "Dwa prostokąty A i B, każdy z czterema znakami plus i czterema minus: oba ciała są obojętne. Po przeniesieniu jednego elektronu z A do B ciało A ma trzy minusy, a B pięć: Q_A = +e, Q_B = −e.",
 "e-coulomb": "Dwa ładunki A i B w odległości r = 6 cm. Dla ładunków jednoimiennych siły F_A i F_B mają jednakowe długości i są skierowane od siebie, dla różnoimiennych – ku sobie.",
 "e-skladowe-sily": "Układ współrzędnych w mN. Wektory F_1 = (4, 3) i F_2 = (−2, 1) zaczepione w O; F_2 przeniesiony do końca F_1. Wektor wypadkowy F_w = (2, 4) łączy O z końcem przeniesionego F_2.",
 "e-linie-pola": "Trzy obrazy linii pola: promieniowe linie wychodzące z ładunku dodatniego, promieniowe linie wchodzące do ładunku ujemnego oraz równoległe linie między płytą dodatnią a ujemną. W każdym obrazie wektor E jest styczny do linii pola.",
 "e-sfera": "Kula o promieniu R z ładunkiem dodatnim rozłożonym równomiernie. Na zewnątrz kuli linie pola są skierowane promieniowo od środka. W punkcie P, w odległości r od środka O, wektor E jest skierowany od kuli.",
 "e-indukcja-rozdzielenie": "Dwie metalowe kule na izolujących nóżkach. Przy ujemnym pręcie elektrony przechodzą z kuli A do stykającej się z nią kuli B. Kule rozsunięto przy obecnym pręcie; po usunięciu pręta Q_A = +18 nC i Q_B = −18 nC.",
 "e-klatka-faradaya": "Zamknięta metalowa powłoka obok dodatniej płytki. Linie pola kończą się prostopadle na lewej ścianie, gdzie zgromadził się ładunek ujemny; z prawej ściany z ładunkiem dodatnim wychodzą linie na zewnątrz. We wnęce i w metalu E = 0. Obok powłoka bez źródła zewnętrznego z trzema punktami we wnęce, w których E = 0.",
 "e-ostrze": "Naładowany dodatnio przewodnik w kształcie kropli. Znaki plus są rzadkie na zaokrąglonej części i gęste przy ostrzu; linie pola wychodzą prostopadle do powierzchni i są najgęstsze przy ostrzu.",
 "e-dielektryk": "Izolator z sześcioma cząsteczkami. Bez pola środki ładunków dodatnich i ujemnych w każdej cząsteczce się pokrywają. W polu E_zew skierowanym w prawo ładunki ujemne przesuwają się w lewo, dodatnie w prawo; na lewej powierzchni pojawia się ładunek ujemny, na prawej dodatni, a pole E_pol wewnątrz jest skierowane w lewo.",
 "e-odchylenie": "Pole jednorodne skierowane w dół. Dwie cząstki startują z punktu O z poziomą prędkością v_A. Ładunek +q porusza się po paraboli w dół, ładunek −q po paraboli w górę. Przyspieszenia są pionowe i przeciwnie skierowane, prędkości styczne do torów.",
 "e-ekwipotencjalne": "Pole jednorodne E = 500 N/C skierowane w prawo. Pionowe linie ekwipotencjalne co 2 cm mają potencjały 30, 20, 10 i 0 V. Punkt A leży na linii 30 V, punkty B i C na linii 10 V; rzut odcinka AB na kierunek pola ma długość 4 cm.",
 "e-praca-wykres": "Wykres siły F od drogi s: 1 mN od 0 do 2 cm, wzrost liniowy do 5 mN przy 4 cm, spadek do 3 mN przy 6 cm. Zacieniowano prostokąt pod wykresem od 0 do 2 cm (pole 1) i trapez od 2 do 4 cm (pole 2). Siła ma zwrot zgodny z ruchem.",
 "e-kondensator": "Kondensator płaski: płyta dodatnia po lewej, ujemna po prawej, odstęp d = 3 cm, napięcie U = 120 V. Między płytami równoległe linie pola i wektor E skierowane w prawo; przy brzegach linie lekko się zakrzywiają.",
}
def alt(m):
    k = m.group(1)
    return f":::rysunek {k}\n{ALT.pop(k)}\n:::"
B = re.sub(r":::rysunek (\S+)\n.*?\n:::", alt, B, flags=re.S)
assert not ALT, ALT
B = re.sub(r"^## Temat (\d+)", lambda m: f"## Temat {int(m.group(1)) + 18}", B, flags=re.M)
p = Path("src/intros.md")
s = p.read_text("utf8").rstrip() + "\n\n" + B
p.write_text(s, encoding="utf8")
print(re.findall(r"^## Temat \d+", s, flags=re.M)[-4:])
