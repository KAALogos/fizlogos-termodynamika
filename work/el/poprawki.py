# Poprawki z audytu GPT (elektrostatyka.md, C.2)
from pathlib import Path
p=Path("src/tasks_el.js"); s=p.read_text("utf8")
R=[
("E_P = E_1 + E_2 + E_3 (wektorowo). E_1 = E_3 = kQ/a²; wektory są prostopadłe i odpychają od Q_1 i Q_3,","Wektor natężenia w P jest sumą wektorów natężeń od Q_1, Q_2 i Q_3. W dalszym rachunku E_1, E_2, E_3 i E_P oznaczają wartości tych wektorów. E_1 = E_3 = kQ/a²; wektory są prostopadłe i mają zwroty od dodatnich źródeł Q_1 i Q_3,"),
('"Narysowałem E_S na odcinku SQ_2 ze zwrotem ku Q_2."','"Narysowałem i podpisałem E_S z początkiem w S, w kierunku SQ_2 i ze zwrotem ku Q_2; zapisałem wzór E_S = 2kq/a²."'),
("Dodatnia kulka przyciąga elektrony swobodne w metalu, więc bliżej kulki gromadzi się ładunek ujemny, a po przeciwnej stronie zostaje nadmiar dodatniego.","Dodatnia kulka przyciąga elektrony przewodnictwa, więc na bliższej powierzchni pojawia się nadmiar elektronów (ładunek ujemny), a na dalszej ich niedobór (ładunek dodatni)."),
("Ponieważ ładunki dodatnie są dalej, a siła maleje z odległością, musi ich być więcej niż ujemnych.","W jakościowym modelu indukcji bliższy obszar ujemny przyciąga kulkę silniej na jednostkę ładunku niż dalszy obszar dodatni ją odpycha, więc zrównoważenie sił wymaga większej łącznej wartości dodatniego ładunku powierzchniowego. Całkowity ładunek klocka jest więc dodatni."),
("Gdyby ładunek klocka był równy 0 – jak w D1 – kulka byłaby przyciągana.","Przy zerowym ładunku, jak w D1, dominuje przyciąganie; nadmiar ładunku ujemnego nie zapewni potrzebnego odpychania."),
("Suma p_B = p_A + Δp_{AB} ma 8 kratek w prawo i 0 w pionie: poziomy wektor o długości 8 ujp.","Wektor p_B jest sumą wektora p_A i wektora Δp_{AB}. Ma współrzędne (8, 0) ujp, czyli jest poziomy, zwrócony w prawo i ma długość 8 ujp."),
('"Narysowałem Δp_{AB} w punkcie B zgodnie ze zwrotem pola E."','"Skonstruowałem Δp_{AB} o długości 6 kratek zgodnie ze zwrotem pola E, stosując metodę równoległoboku lub trójkąta."'),
('"Dodałem wektory metodą równoległoboku lub trójkąta."','"Dodałem wektory metodą równoległoboku lub trójkąta, a wynikowy p_B narysowałem w B jako poziomą strzałkę w prawo o długości 8 kratek."'),
("Wartości pędu i zmiany pędu wiąże zależność Δp_{AB} = 0,6·p_A.","Wartość wektora zmiany pędu jest równa 0,6 wartości wektora pędu początkowego: Δp_{AB} = 0,6·p_A."),
('"174":"Pęd podzielono przez 0,6 zamiast pomnożyć."},0.7)','"174":"Pęd podzielono przez 0,6 zamiast pomnożyć."},0.35)'),
('"0.126":"Pracę obliczono jako F_B·r_B. Praca to różnica F_B·r_B − F_A·r_A albo pole pod wykresem między A i B."','"0.126":"Pracę obliczono jako F_B·r_B. Dla przyciągających się ładunków punktowych praca pola od A do B to F_B·r_B − F_A·r_A; równoważnie można oszacować pole pod wykresem F(r) między r_B a r_A."'),
('"0.1":"Pracę obliczono jako średnią siłę razy przemieszczenie. Siła nie zmienia się liniowo – policz pole pod krzywą lub użyj energii potencjalnej."','"0.1":"Jako średnią siłę przyjęto średnią arytmetyczną wartości F_A i F_B. Wykres nie jest prostą, więc jeden trapez daje zawyżony szacunek. Oszacuj pole pod rzeczywistą krzywą lub użyj zmiany energii potencjalnej."'),
("to samo daje różnica energii potencjalnych: E_p = −F·r, W =","to samo daje zmiana energii potencjalnej: dla pary różnoimiennych ładunków punktowych, przy zerze energii w nieskończoności, E_p = −k|Q_1·Q_2|/r = −F·r, a praca pola wynosi E_{p A} − E_{p B} ="),
('"Obliczyłem pracę jako pole pod wykresem F(r) albo z energii potencjalnej E_p = −F·r."','"Wyznaczyłem pracę jako oszacowanie pola pod krzywą F(r) albo z ubytku energii potencjalnej oddziaływania Coulomba."'),
("// Kolejność tematów: natężenie pola układu ładunków → przewodnik w polu elektrycznym → ruch ładunku w polu, praca i energia","// Kolejność tematów (bez zmian po audycie GPT 10.12): natężenie pola układu ładunków → przewodnik w polu elektrycznym → ruch ładunku w polu, praca i energia"),
]
for a,b in R:
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
p.write_text(s,encoding="utf8"); print("poprawek:",len(R))
