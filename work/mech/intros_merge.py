import re
from pathlib import Path
ROOT = Path(".")
md = (ROOT / "work/mech/gpt/mechanika.md").read_text("utf8")
B = md[md.index("# B. Wstępy"):md.index("# C. Wskazówki")]
B = B[B.index("## Temat 1"):]
ALT = {
 "mech-1-1-tor": "Układ osi x i y w metrach. Robot przechodzi po łamanej z punktu A(1; 1) do B(5; 1), a potem do C(5; 4); odcinki mają 4 m i 3 m. Przerywana strzałka od A do C to przemieszczenie Δr o wartości 5 m.",
 "mech-1-4-przyspieszenie": "Dwa wykresy o wspólnej osi czasu od 0 do 6 s. Górny: a_x = 2 m/s² od 0 do 2 s i a_x = −1 m/s² od 2 do 6 s; zacienione pola oznaczają zmiany prędkości +4 m/s i −4 m/s. Dolny: v_x rośnie od 3 m/s do 7 m/s w chwili 2 s, a potem maleje do 3 m/s w chwili 6 s.",
 "mech-1-6-rzut": "Tor rzutu poziomego z wysokości 4 m z prędkością początkową 5 m/s: parabola do punktu uderzenia x ≈ 4,52 m. W punkcie P(2; 3,22) prędkość jest styczna do toru, a przyspieszenie skierowane pionowo w dół, a_y = −g.",
 "mech-2-1-sily": "Wózek widziany z góry. Z jego środka wychodzą siła F_1 = 6 N w prawo i siła F_2 = 8 N w górę rysunku. Przekątna równoległoboku zbudowanego na tych siłach to wypadkowa F_W = 10 N.",
 "mech-2-2-rownia": "Równia o kącie α, dla której sin α = 0,6. Na ciało działa siła grawitacji F_g pionowo w dół, rozłożona przerywanymi strzałkami na składową F_gx wzdłuż równi w dół i F_gy prostopadłą do równi. Reakcja F_r jest prostopadła do równi, skierowana od niej. Osie x wzdłuż równi w dół i y prostopadle od równi.",
 "mech-2-4-sila": "Wykres F_Wx od t: 6 N od 0 do 2 s i −2 N od 2 do 5 s. Prostokąt nad osią czasu oznacza popęd dodatni, prostokąt pod osią – popęd ujemny.",
 "mech-3-1-okrag": "Okrąg o środku O i promieniu 0,6 m. Ciało przechodzi po łuku z punktu A na osi x do punktu B na osi y, przeciwnie do ruchu wskazówek zegara, zakreślając kąt φ = π/2. Prędkość w A jest skierowana w górę, w B – w lewo; obie są styczne do okręgu.",
 "mech-3-2-hamowanie": "Fragment okręgu o promieniu 25 m, punkt P z prędkością skierowaną w górę. Obok wektory przyspieszenia w P: dośrodkowe a_r = 4 m/s² do środka O, styczne a_s = 3 m/s² przeciwnie do prędkości i ich suma a = 5 m/s².",
 "mech-3-5-bok": "Okrąg pionowy o promieniu 0,5 m i środku S. Kulka P na poziomie środka, nić SP pozioma. Na kulkę działają siła napięcia nici F_n = 1,6 N do środka i siła grawitacji F_g = 1,962 N w dół; prędkość skierowana w górę.",
 "mech-3-6-stozek": "Wahadło stożkowe w przekroju. Nić PK o długości 1 m tworzy z pionem kąt θ; kulka K krąży po poziomym okręgu o środku O i promieniu 0,6 m. Na kulkę działają siła grawitacji F_g w dół i siła napięcia F_n wzdłuż nici, rozłożona na składową pionową i poziomą skierowaną do O.",
 "mech-4-1-ped": "Układ osi p_x i p_y. Pęd przed uderzeniem p_przed = [2; 5] kg·m/s, popęd siły J_W = [−6; 0] N·s dołączony do jego końca i pęd po uderzeniu p_po = [−4; 5] kg·m/s jako suma obu wektorów.",
 "mech-4-2-uklad": "Po lewej trzy wektory pędu od wspólnego początku: p_1 = [3; 4], p_2 = [−1; 2], p_3 = [−2; −6] kg·m/s. Po prawej te same wektory ustawione kolejno koniec do początku tworzą trójkąt zamknięty: suma pędów jest równa zeru.",
 "mech-4-4-laczenie": "Przed zderzeniem: wózek A o masie 2 kg jedzie w prawo z prędkością 6 m/s, wózek B o masie 4 kg jedzie w lewo z prędkością 3 m/s. Po zderzeniu połączone wózki spoczywają.",
 "mech-5-1-naczynia": "Naczynie w kształcie litery U z ramionami o szerokości 0,1 m i 0,2 m. Powierzchnie cieczy w obu otwartych ramionach są na tym samym poziomie, pod ciśnieniem p_0. Punkty A i B leżą na jednej poziomej linii, 0,3 m pod powierzchnią.",
 "mech-5-2-prasa": "Prasa hydrauliczna: mały tłok o polu 4 cm² i duży o polu 20 cm², połączone cieczą. Siła F_1 naciska mały tłok w dół, siła F_2 działa na duży tłok w górę. Mały tłok przesuwa się o 5 cm w dół, duży o 1 cm w górę.",
 "mech-5-3-zanurzenie": "Sześcian o objętości 1 dm³ całkowicie zanurzony w wodzie, bez kontaktu z dnem. Strzałki nacisku na boczne ściany są równe, nacisk na dolną ścianę jest większy niż na górną. Wypadkowa sił nacisku to siła wyporu F_w skierowana w górę.",
 "mech-5-4-barometr": "Barometr cieczowy: rurka zamknięta u góry, otwarta pod powierzchnią cieczy w zbiorniku. Słup cieczy w rurce sięga 1 m ponad poziom y = 0 cieczy w zbiorniku. Nad słupem jest para pod ciśnieniem p_pary, nad zbiornikiem powietrze pod ciśnieniem p_at.",
}
used = []
def repl(m):
    key = m.group(1).strip(); used.append(key)
    return f":::rysunek {key}\n{ALT[key]}\n:::"
B = re.sub(r":::rysunek ([\w-]+)\n.*?\n:::", repl, B, flags=re.S)
B = re.sub(r"^## Temat (\d)", lambda m: f"## Temat {int(m.group(1)) + 4}", B, flags=re.M)
assert sorted(used) == sorted(ALT), (set(ALT) ^ set(used))
src = (ROOT / "src/intros.md").read_text("utf8")
if "## Temat 5" not in src:
    (ROOT / "src/intros.md").write_text(src.rstrip("\n") + "\n\n" + B.strip("\n") + "\n", "utf8")
print("dodano", len(used), "rysunków")
