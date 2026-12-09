# fizLOGOS – Mechanika

# A. Układ tematów

**Bez zmian.**

| Temat | Nazwa | Liczba wiązek | Liczba podzadań |
| --- | --- | ---: | ---: |
| 1 | Ruch prostoliniowy i rzuty | 4 | 10 |
| 2 | Zasady dynamiki | 2 | 7 |
| 3 | Ruch po okręgu | 3 | 8 |
| 4 | Pęd i zderzenia | 4 | 9 |
| 5 | Ciśnienie i siła wyporu | 2 | 5 |
| Razem | | 15 | 39 |

Kolejność prowadzi od opisu ruchu przez jego przyczyny do ruchu krzywoliniowego, oddziaływań impulsowych i równowagi płynów. Wiązkę o pędzie z 2026 r. pozostawiam w temacie 2, ponieważ jej osią jest II zasada dynamiki; wiązkę o napięciu linki pozostawiam w temacie 3, aby zachować porównanie dwóch ruchów. Informator 2 pozostaje w temacie 4 ze względu na odbicie, a Informator 24 w temacie 5 ze względu na barometr; podzadania kinematyczne i termodynamiczne są powtórkami przekrojowymi. W temacie 3 wprowadzam krótką zapowiedź zachowania energii, rozwijaną w temacie 4, aby uczeń nie potrzebował materiału z jeszcze nieprzerobionego tematu.

Zakres odniesienia: [podstawa programowa fizyki – zakres rozszerzony, ZPE](https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/fizyka), zgodna z [rozporządzeniem z 28 czerwca 2024 r., Dz.U. 2024 poz. 1019](https://eli.gov.pl/api/acts/DU/2024/1019/text.html). Kinematyka obrotu bryły obejmuje również III.2 i III.4; nie rozwijam dynamiki bryły sztywnej. Wstępy obejmują zakres wskazany w poleceniu, nie cały dział II PP (np. sprawność i układy nieinercjalne nie są tu osobnymi tematami).

# B. Wstępy do tematów

## Temat 1

### 1.1 Położenie, tor, droga i przemieszczenie

:::pytanie
Czy pasażer siedzący w jadącym autobusie jednocześnie spoczywa i porusza się?
Odpowiedź:
Tak. Spoczywa względem siedzenia, ale porusza się względem przystanku. Opis ruchu zależy od układu odniesienia.
:::

Położenie punktu materialnego określają jego współrzędne w wybranym układzie odniesienia. Punkt materialny to model ciała, którego rozmiary i obrót można pominąć w rozpatrywanym zjawisku. Tor jest linią, po której porusza się punkt. Droga s to długość przebytej części toru. Przemieszczenie jest wektorem skierowanym od położenia początkowego do końcowego. Wzdłuż osi x jego składowa wynosi Δx = x_k − x_0. W dwóch wymiarach Δr = [Δx; Δy], a |Δr| = √(Δx² + Δy²). Droga nie może być ujemna i jest nie mniejsza od wartości przemieszczenia. Jednostką jest metr.

:::rysunek mech-1-1-tor
Osie x [m] w prawo i y [m] w górę, skala 1 m na kratkę, zakres x od 0 do 8, y od 0 do 6. Łamana A(1; 1) → B(5; 1) → C(5; 4) ze strzałkami ruchu. Przerywany wektor A → C z podpisem Δr; odcinki AB = 4 m, BC = 3 m, AC = 5 m. Podpis „tor” przy łamanej.
:::

**Przykład rozwiązany**

Robot przemieszcza się po łamanej z rysunku. Droga wynosi 4 m + 3 m = 7 m. Przemieszczenie ma składowe [4; 3] m. Jego wartość wynosi √(4² + 3²) m = 5 m. Kierunek przemieszczenia nie jest kierunkiem żadnego z obu odcinków toru.

:::dlaczego Droga i położenie
Samo położenie końcowe nie informuje o przebiegu całego ruchu. Różne tory łączące te same punkty mają to samo przemieszczenie, ale mogą mieć różne długości.
:::

:::pytanie
Dron przeleciał 6 m na wschód i 8 m na północ. Uzupełnij |Δr| = √(6² + …) m. Porównaj tę wartość z drogą.
Odpowiedź:
|Δr| = 10 m, droga = 14 m. Przemieszczenie opisuje skrót między końcami toru.
:::

:::pytanie
Dwa roboty kończą ruch w tym samym punkcie, ale rozpoczęły go w różnych miejscach. Czy ich przemieszczenia muszą być jednakowe?
Odpowiedź:
Nie. Przemieszczenie zależy także od punktu początkowego.
:::

### 1.2 Prędkość i przyspieszenie

:::pytanie
Ruchome schody jadą w dół, a osoba idzie po nich w górę. Czy prędkość osoby względem podłogi jest sumą wartości obu prędkości?
Odpowiedź:
Nie. Trzeba uwzględnić przeciwne zwroty obu prędkości.
:::

Prędkość chwilowa jest wektorem stycznym do toru, gdy jest niezerowa. Średnia prędkość wektorowa to Δr/Δt, natomiast średnia szybkość to s/Δt. Jednostka obu wielkości to m/s. W ruchu prostoliniowym składowa v_x jest dodatnia dla ruchu zgodnego z osią x i ujemna dla ruchu przeciwnego; szybkość to |v_x|. Przyspieszenie średnie a_śr = Δv/Δt określa zmianę wektora prędkości na jednostkę czasu; jednostką jest m/s². Przy stałym przyspieszeniu jest ono równe przyspieszeniu chwilowemu. Przyspieszenie może zmieniać wartość lub kierunek prędkości.

**Przykład rozwiązany**

Taśma przesuwa się względem hali z prędkością 0,7 m/s w prawo. Robot porusza się względem taśmy z prędkością 1,1 m/s w lewo. Przyjmując oś w prawo, otrzymujemy v_x = 0,7 − 1,1 = −0,4 m/s. Robot względem hali jedzie w lewo z szybkością 0,4 m/s.

:::dlaczego Znak przyspieszenia
Ujemne a_x nie zawsze oznacza hamowanie. Gdy v_x i a_x są ujemne, wartość prędkości rośnie. O hamowaniu decydują przeciwne zwroty prędkości i przyspieszenia w ruchu po prostej.
:::

**Przykład częściowo rozwiązany**

Wózek poruszający się w lewo przyspiesza jednostajnie: v_x zmienia się z −2 m/s do −5 m/s w ciągu 1,5 s.

:::pytanie
Uzupełnij a_x = (−5 − (…))/1,5 m/s². Czy wózek zwalnia?
Odpowiedź:
a_x = −2 m/s². Wózek nie zwalnia, ponieważ jego szybkość rośnie.
:::

:::pytanie
Czy dwa ciała o tej samej szybkości mogą mieć różne prędkości?
Odpowiedź:
Tak. Mogą poruszać się w różnych kierunkach lub zwrotach.
:::

### 1.3 Ruch jednostajny i jednostajnie zmienny

:::pytanie
Czy ciało poruszające się ze stałym przyspieszeniem pokonuje w kolejnych równych odstępach czasu jednakowe drogi?
Odpowiedź:
Nie, jeśli przyspieszenie zmienia szybkość. Jednakowe odcinki w równych czasach charakteryzują ruch jednostajny.
:::

W ruchu prostoliniowym jednostajnym v_x jest stałe, a a_x = 0. Przyjmujemy t = 0 w chwili początkowej. W ruchu prostoliniowym o stałym przyspieszeniu:

v_x = v_0x + a_x·t

x = x_0 + v_0x·t + a_x·t²/2

v_x² − v_0x² = 2a_x·(x − x_0)

W ostatnim równaniu występują kwadraty składowych prędkości; nie określa ono samo zwrotu ruchu. Droga jest równa |x − x_0| tylko wtedy, gdy ciało nie zmienia zwrotu w badanym przedziale. W ruchu jednostajnym x = x_0 + v_x·t.

**Przykład rozwiązany**

Na odcinku testowym pojazd hamuje od 11 m/s do 5 m/s na dystansie 24 m. Przyspieszenie jest stałe, a ruch zgodny z osią x. Zależność bez czasu pozwala obliczyć a_x = (5² − 11²)/(2·24) m/s² = −2 m/s². Oznacza to zmniejszanie szybkości o 2 m/s w każdej sekundzie.

**Analiza błędu**

Ktoś obliczył (5 − 11)/24 i uznał wynik za przyspieszenie. Jednostką otrzymanego ilorazu jest 1/s, a nie m/s²: podzielono zmianę prędkości przez drogę zamiast przez czas.

:::pytanie
Na kolejnym odcinku pojazd rusza z szybkością 3 m/s, a a_x = 1 m/s². Po przebyciu 8 m uzupełnij v_x² = 3² + 2·1·… . Jaka jest jego szybkość?
Odpowiedź:
v_x = 5 m/s. Dodatni zwrot wynika z opisu ruchu.
:::

:::pytanie
W ruchu jednostajnym prędkość jest skierowana w lewo. Co można powiedzieć o przyspieszeniu?
Odpowiedź:
W ruchu jednostajnym prostoliniowym przyspieszenie jest zerowe niezależnie od zwrotu prędkości.
:::

### 1.4 Wykresy położenia, prędkości i przyspieszenia

:::pytanie
Czy pozioma linia na wykresie x(t) oznacza to samo co pozioma linia na wykresie v_x(t)?
Odpowiedź:
Nie. Pierwsza oznacza stałe położenie, druga stałą składową prędkości, która może być różna od zera.
:::

Nachylenie wykresu x(t) określa składową prędkości: dla prostej jest to Δx/Δt, dla krzywej – nachylenie stycznej. Nachylenie wykresu v_x(t) określa a_x. Pole algebraiczne między wykresem v_x(t) a osią czasu jest przemieszczeniem Δx; pola geometryczne obu znaków sumowane bez znaku dają drogę. Pole algebraiczne pod a_x(t) daje zmianę v_x. Wysokość wykresu i jego nachylenie to różne wielkości.

| Wykres | Nachylenie | Pole algebraiczne |
| --- | --- | --- |
| x(t) | v_x | brak używanej tu interpretacji kinematycznej |
| v_x(t) | a_x | Δx |
| a_x(t) | tempo zmiany przyspieszenia | Δv_x |

:::rysunek mech-1-4-przyspieszenie
Dwa wykresy jeden pod drugim, wspólna oś t [s] od 0 do 6, co 1 s. Górny: a_x [m/s²] od −2 do 3; poziome odcinki (0; 2)–(2; 2) i (2; −1)–(6; −1), bez pionowego odcinka łączącego; przy skoku otwarte/zamknięte końce umownie. Dolny: v_x [m/s] od 0 do 8; łamana (0; 3)–(2; 7)–(6; 3). Pionowe linie pomocnicze t = 2 s i 6 s, zacieniowane prostokąty na wykresie a_x.
:::

**Przykład rozwiązany**

Pojazd startuje z v_0x = 3 m/s i ma przyspieszenie jak na rysunku. W pierwszym przedziale Δv_x = 2·2 = 4 m/s, więc v_x = 7 m/s. W drugim Δv_x = −1·4 = −4 m/s. Końcowa składowa wynosi 3 m/s. Oba pola pod a_x(t) mają tę samą wartość bezwzględną, ale przeciwne znaki.

:::dlaczego Wykres a tor
Krzywa x(t) nie jest obrazem toru. Oś pozioma tego wykresu przedstawia czas, nie drugi wymiar przestrzeni.
:::

:::pytanie
Jeśli zamiast −1 m/s² w drugim przedziale przyspieszenie wynosi −0,5 m/s², jaka będzie końcowa składowa prędkości?
Odpowiedź:
7 − 0,5·4 = 5 m/s.
:::

:::pytanie
Na wykresie v_x(t) linia rośnie, lecz cały czas leży poniżej osi czasu. Czy szybkość rośnie?
Odpowiedź:
Nie. Składowa v_x rośnie w stronę zera, więc jej wartość bezwzględna maleje.
:::

### 1.5 Ruch w jednorodnym polu grawitacyjnym

:::pytanie
Dwa przedmioty bez oporu powietrza mijają się: jeden wznosi się, drugi opada. Czy ich przyspieszenia mają przeciwne zwroty?
Odpowiedź:
Nie. Przyspieszenia obu są skierowane pionowo w dół.
:::

W pobliżu powierzchni Ziemi, w jednorodnym polu i bez oporów, przyjmujemy g = 9,81 m/s². Oś y kierujemy w górę, a y = 0 wybieramy na poziomie odniesienia. W spadku swobodnym oraz w rzucie pionowym:

v_y = v_0y − g·t

y = y_0 + v_0y·t − g·t²/2

a_y = −g

Przy rzucie w górę v_0y > 0, w dół v_0y < 0, a przy puszczeniu ciała v_0y = 0. Wartość g jest dodatnia, znak minus wynika z wyboru osi. Równania obowiązują tylko w czasie swobodnego ruchu, nie podczas kontaktu z podłożem.

**Przykład rozwiązany**

Piłka porusza się pionowo w dół, gdy jej szybkość wynosi 2,5 m/s. Rozpatrzmy następną ćwierć sekundy, bez kontaktu z podłożem. Współrzędna przyspieszenia to −9,81 m/s². Zmiana składowej prędkości: Δv_y = −9,81·0,25 = −2,4525 m/s. Końcowa szybkość wynosi |−2,5 − 2,4525| ≈ 4,95 m/s.

:::dlaczego Prędkość a siła grawitacji
Siła grawitacji działa przez cały czas lotu, także w punkcie, w którym ciało chwilowo się zatrzymuje. Chwilowe v_y = 0 nie oznacza a_y = 0.
:::

:::pytanie
Piłka wznosi się w pewnej chwili z szybkością 6 m/s. Jak zmieni się składowa jej prędkości w ciągu następnych 0,2 s?
Odpowiedź:
Δv_y = −1,962 m/s; prędkość nadal jest skierowana w górę, a jej wartość wynosi 4,038 m/s.
:::

:::pytanie
W najwyższym punkcie toru piłki zdjęcie nie pokazuje rozmycia ruchu. Czy na tej podstawie można wywnioskować, że piłka pozostanie na tej wysokości?
Odpowiedź:
Nie. Ma chwilowo zerową prędkość, lecz niezerowe przyspieszenie.
:::

### 1.6 Rzut poziomy jako ruch dwuwymiarowy

:::pytanie
Piłka leci poziomo nad stołem. Czy działanie grawitacji wymaga istnienia siły skierowanej poziomo, żeby piłka nadal poruszała się w bok?
Odpowiedź:
Nie. Bez siły w poziomie składowa pozioma prędkości pozostaje stała.
:::

W rzucie poziomym ruch poziomy i pionowy odbywają się równocześnie. W modelu bez oporów, przy osiach x w prawo i y w górę:

x = x_0 + v_0x·t; v_x = v_0x; a_x = 0

y = y_0 − g·t²/2; v_y = −g·t; a_y = −g

Wektory położenia, prędkości i przyspieszenia mają po dwie składowe. Prędkość jest styczna do parabolicznego toru, a przyspieszenie pionowe. Eliminując t, dla v_0x ≠ 0 otrzymujemy y = y_0 − g·(x − x_0)²/(2v_0x²). Oba ruchy opisuje ten sam czas. Przy danych warunkach początkowych g jest niezależne od ruchu w poziomie.

:::rysunek mech-1-6-rzut
Osie x [m] w prawo (0–5, krok 1), y [m] w górę (0–4, krok 1). Punkt startu (0; 4), v_0x = 5 m/s. Parabola y = 4 − 9,81x²/50 do przecięcia y = 0, x ≈ 4,52 m. Zaznacz P(2; 3,2152), w P strzałka a pionowo w dół oraz styczna prędkość o składowych (5; −3,924) m/s; przy skali wektorów prędkości 0,25 m na 1 m/s koniec strzałki (3,25; 2,2342). Strzałkę przyspieszenia narysuj osobno w skali umownej, podpisz a_y = −g.
:::

**Przykład rozwiązany**

Dla toru z rysunku obliczamy obniżenie po przebyciu 2 m w poziomie, eliminując czas z równań współrzędnych: Δy = −9,81·2²/(2·5²) m = −0,7848 m. Wysokość wynosi 3,2152 m. Znak ujemny zmiany wysokości oznacza opadanie.

:::dlaczego Niezależność składowych
Grawitacja nie zmienia v_x w tym modelu, lecz zmienia v_y. Rzut poziomy nie jest ruchem po linii prostej, mimo że składowa pozioma prędkości się nie zmienia.
:::

:::pytanie
Dla tego samego startu porównaj obniżenie w punkcie x = 1 m i x = 2 m. Użyj zależności Δy = −g·x²/(2v_0x²).
Odpowiedź:
Obniżenia wynoszą odpowiednio 0,1962 m i 0,7848 m, czyli drugie jest cztery razy większe.
:::

:::pytanie
Kamera filmuje rzut poziomy. Z kolejnych klatek w równych odstępach czasu wynika, że odległości poziome między położeniami są jednakowe, a pionowe rosną. Czy taki obraz jest zgodny z modelem bez oporów?
Odpowiedź:
Tak. Stałe przyrosty x wynikają ze stałej składowej poziomej prędkości, a rosnące przyrosty w dół – z pionowego przyspieszenia.
:::

## Temat 2

### 2.1 Zasady dynamiki i układ odniesienia

:::pytanie
Pasażer w autobusie bez podtrzymania przechyla się do przodu, gdy autobus hamuje. Czy musi działać na niego rzeczywista siła popychająca go do przodu?
Odpowiedź:
Nie. Pasażer zachowuje dotychczasową prędkość, dopóki siły nie zmienią jego ruchu.
:::

W układzie inercjalnym obowiązują zasady dynamiki Newtona. Jeżeli suma wektorowa sił zewnętrznych działających na ciało jest zerowa, ciało spoczywa lub porusza się ruchem jednostajnym prostoliniowym (I zasada). Jeżeli wypadkowa F_W nie jest zerowa, dla stałej masy m:

F_W = m·a

Jest to równanie wektorowe. Wypadkowa to suma sił działających na jedno ciało, a przyspieszenie ma jej kierunek i zwrot. Jednostka siły: 1 N = 1 kg·m/s².

III zasada: siły wzajemnego oddziaływania dwóch ciał mają równe wartości i przeciwne zwroty, ale działają na różne ciała. Nie równoważą się na diagramie jednego ciała. Układ poruszający się ze stałą prędkością względem układu inercjalnego także jest inercjalny. Układ hamującego autobusu nim nie jest.

:::rysunek mech-2-1-sily
Widok z góry: wózek jako prostokąt o narożach (−1; −0,5), (1; −0,5), (1; 0,5), (−1; 0,5) w umownych jednostkach. Punkt środka (0; 0). Osie x w prawo, y w górę. Skala 1 jednostka rysunku = 2 N: strzałka F_1 od środka do (3; 0), F_2 do (0; 4), F_W przerywana do (3; 4). Dorysuj równoległobok. Siły pionowe względem podłoża równoważą się, nie są widoczne w rzucie z góry.
:::

**Przykład rozwiązany**

Na wózek o masie 2,5 kg działają poziome siły jak na rysunku: 6 N w prawo i 8 N w górę rysunku. Wypadkowa ma składowe [6; 8] N i wartość √(6² + 8²) = 10 N. Składowe przyspieszenia to [2,4; 3,2] m/s², jego wartość to 4 m/s².

:::dlaczego Diagram sił
Na diagramie umieszcza się tylko siły działające na wybrane ciało. Siła wywierana przez wózek na inne ciało należy do diagramu tamtego ciała.
:::

:::pytanie
Jeśli do wózka dołożono 2,5 kg, a poziome siły pozostały takie same, jak zmieni się wartość przyspieszenia?
Odpowiedź:
Zmniejszy się do 2 m/s², ponieważ masa wzrosła dwukrotnie.
:::

:::pytanie
Czy zerowa wypadkowa sił oznacza, że na ciało nie działają żadne siły?
Odpowiedź:
Nie. Siły mogą się równoważyć.
:::

### 2.2 Siła grawitacji, nacisk i równia pochyła

:::pytanie
Dlaczego człowiek stojący na podłodze nie spada, mimo że działa na niego siła grawitacji?
Odpowiedź:
Podłoga działa na niego siłą reakcji, która w spoczynku na poziomej podłodze równoważy siłę grawitacji.
:::

W jednorodnym polu grawitacyjnym F_g = m·g co do wartości; jej zwrot jest pionowo w dół. Siła reakcji podłoża F_r jest prostopadła do powierzchni. Nacisk jest siłą wywieraną przez ciało na podłoże, a reakcja działa na ciało. Ich wartości są równe na mocy III zasady dynamiki. Nie są to dwie siły działające na ciało.

Na równi nachylonej do poziomu pod kątem α wybieramy oś x w dół równi, oś y prostopadle od równi. Składowe siły grawitacji: F_gx = mg·sin α, F_gy = −mg·cos α. Wypadkowa składowych sił wynika z m·a_x i m·a_y; składowe nie są dodatkowymi siłami. Jeżeli ciało pozostaje w kontakcie z prostą równią i nie ma innych sił normalnych, a_y = 0 oraz F_r = mg·cos α.

:::rysunek mech-2-2-rownia
Równia jako odcinek od (0; 0) do (4; 3) m w poziomo-pionowym układzie pomocniczym. α = arctan(3/4) ≈ 36,87°. Punkt S(2; 1,5) na równi, osie związane z równią: x w dół i w lewo, y w górę i w lewo; obie prostopadłe. Dla ciała o masie 1 kg strzałka F_g pionowo w dół, długość 9,81 w skali 1 cm = 2 N (4,905 cm). Składowe wzdłuż osi x i przeciwnie do y: 5,886 N i 7,848 N. Strzałka F_r przeciwnie do F_gy. Rozkład siły grawitacji narysuj linią przerywaną.
:::

**Przykład rozwiązany**

Sanki bez tarcia zsuwają się po równi o kącie α = 30°. Nie działają na nie inne siły poza grawitacją i reakcją. Wzdłuż równi m·a_x = mg·sin α. Masa skraca się: a_x = 9,81·0,5 = 4,905 m/s². W kierunku prostopadłym przyspieszenie jest zerowe.

:::dlaczego Składowe grawitacji
Kąt między pionowym wektorem F_g a kierunkiem prostopadłym do równi, skierowanym do podłoża, wynosi α. Dlatego wartość składowej prostopadłej zawiera cos α, a równoległej sin α.
:::

:::pytanie
Dla gładkiej równi z rysunku oblicz a_x, korzystając z sin α = 3/5.
Odpowiedź:
a_x = 9,81·3/5 = 5,886 m/s². Siła reakcji nie przyspiesza ciała wzdłuż równi.
:::

:::pytanie
Czy po zmianie masy sanek na tej samej gładkiej równi zmieni się ich przyspieszenie?
Odpowiedź:
Nie, jeśli zachowane są założenia modelu. Zmiana masy zmienia siłę grawitacji w tym samym stosunku.
:::

### 2.3 Tarcie statyczne i kinetyczne

:::pytanie
Czy tarcie statyczne między książką a poziomym stołem jest zawsze niezerowe?
Odpowiedź:
Nie. Gdy żadna siła nie próbuje przesunąć książki względem stołu, tarcie statyczne może wynosić zero.
:::

Tarcie statyczne przeciwdziała względnemu przesuwaniu się stykających powierzchni. Przyjmuje wartość potrzebną do utrzymania braku poślizgu, aż do granicy modelu:

0 ≤ F_ts ≤ μ_s·F_r

Tarcie kinetyczne działa przy poślizgu, przeciwnie do względnej prędkości powierzchni. W prostym modelu suchego tarcia F_tk = μ_k·F_r. Współczynniki μ_s i μ_k są bezwymiarowe; zwykle μ_k ≤ μ_s. Opór ośrodka jest innym oddziaływaniem i zależy m.in. od prędkości względnej oraz kształtu ciała.

**Przykład rozwiązany**

Pudełko na poziomym stole ma F_r = 20 N, μ_s = 0,4 i μ_k = 0,25. Graniczne tarcie statyczne wynosi 0,4·20 = 8 N. Przy poziomej sile ciągnącej 6 N pudełko pozostaje w spoczynku i F_ts = 6 N. Gdy siła wzrasta do 10 N, następuje poślizg, a w tym modelu F_tk = 0,25·20 = 5 N. Wypadkowa w poziomie ma wartość 5 N w stronę ciągnięcia.

:::dlaczego Granica tarcia
Równość F_ts = μ_s·F_r dotyczy granicy poślizgu, a nie każdego stanu spoczynku. Tarcie może przyjmować mniejsze wartości, zależnie od pozostałych sił.
:::

**Przykład częściowo rozwiązany**

Na innym poziomym stole F_r = 40 N, μ_s = 0,3. Siła pozioma wynosi 9 N.

:::pytanie
Uzupełnij F_ts,max = 0,3·… N. Czy ciało zacznie się przesuwać? Jaka jest wartość tarcia?
Odpowiedź:
Granica wynosi 12 N. Nie dojdzie do poślizgu; tarcie statyczne wynosi 9 N.
:::

:::pytanie
Dlaczego przyspieszające auto może korzystać z tarcia statycznego, chociaż się porusza?
Odpowiedź:
Przy toczeniu bez poślizgu powierzchnie opony i jezdni chwilowo nie przesuwają się względem siebie w punkcie styku. Tarcie statyczne nie oznacza spoczynku całego ciała.
:::

### 2.4 Pęd i działanie siły w czasie

:::pytanie
Czy lekka i ciężka piłka poruszające się z taką samą prędkością jednakowo trudno zmienić w ruchu w tym samym czasie?
Odpowiedź:
Nie. Większa masa przy tej samej zmianie prędkości oznacza większą zmianę pędu, a więc potrzebną większą średnią siłę wypadkową.
:::

Pęd p = m·v jest wektorem o jednostce kg·m/s. W układzie inercjalnym średnia siła wypadkowa w czasie Δt spełnia F_W,śr = Δp/Δt; dla stałej siły zapis można uprościć do F_W = Δp/Δt. Przy stałej masie Δp = m·Δv, więc F_W,śr = m·a_śr. Popęd siły wypadkowej jest równy zmianie pędu. Pole algebraiczne pod wykresem F_Wx(t) odpowiada popędowi wzdłuż osi x.

:::rysunek mech-2-4-sila
Wykres F_Wx [N] względem t [s]. Oś t od 0 do 5, krok 1 s, oś F od −4 do 8, krok 2 N. Odcinek poziomy F_Wx = 6 N od 0 do 2 s, odcinek F_Wx = −2 N od 2 do 5 s; zaznacz prostokąty od osi czasu do obu odcinków, podpisz dodatni i ujemny popęd.
:::

**Przykład rozwiązany**

Wózek o początkowym p_x = −3 kg·m/s podlega siłom z wykresu. Popęd pierwszego etapu wynosi 6·2 = 12 N·s, drugiego −2·3 = −6 N·s. Zmiana pędu w całym przedziale to 6 kg·m/s, a p_x na końcu wynosi −3 + 6 = 3 kg·m/s. Popęd jest zmianą pędu, nie pędem końcowym.

:::dlaczego Wykres siły i wykres pędu
Na wykresie siły względem czasu pole informuje o zmianie pędu. Na wykresie pędu względem czasu informacja o sile jest zawarta w nachyleniu. Nie można stosować tych interpretacji zamiennie.
:::

:::pytanie
Dla drugiego etapu z rysunku zmieniono siłę na −4 N, zachowując czas 3 s. Jaki będzie p_x na końcu obu etapów?
Odpowiedź:
p_x = −3 + 12 − 12 = −3 kg·m/s. Popęd całkowity jest równy zeru.
:::

:::pytanie
Wózek porusza się jednostajnie po prostej. Jak zmienia się jego pęd, jeżeli masa jest stała?
Odpowiedź:
Nie zmienia się. Wypadkowa sił jest zerowa.
:::

## Temat 3

### 3.1 Kinematyka ruchu po okręgu

:::pytanie
Czy prędkość w ruchu po okręgu jest stałym wektorem, jeśli szybkość jest stała?
Odpowiedź:
Nie. Zmienia się kierunek wektora prędkości.
:::

Punkt porusza się po okręgu o promieniu r. Kąt obrotu φ wyrażamy w radianach; pełny obrót odpowiada 2π rad. Długość łuku s = r·|Δφ|. Dla ruchu jednostajnego po okręgu okres T to czas pełnego obrotu, częstotliwość f = 1/T ma jednostkę Hz, a wartość prędkości kątowej ω = 2π/T = 2πf ma jednostkę rad/s. Szybkość liniowa v = ωr. Prędkość liniowa jest styczna do okręgu, promień jest do niej prostopadły.

:::rysunek mech-3-1-okrag
Okrąg o środku O(0; 0) i promieniu 0,6 m, osie x i y w metrach, zakres −0,8 do 0,8. Punkt A(0,6; 0), B(0; 0,6), łuk AB przeciwnie do wskazówek zegara, kąt φ = π/2 zaznacz w O. W A wektor v pionowo w górę, w B poziomo w lewo, długości jednakowe, umowne. Strzałka ruchu na łuku.
:::

**Przykład rozwiązany**

Czujnik porusza się po okręgu z okresem 3 s i promieniem 0,6 m. W czasie 0,75 s wykonuje 1/4 obrotu, czyli Δφ = π/2 rad. Przebywa łuk s = 0,6·π/2 = 0,3π m ≈ 0,942 m. Częstotliwość f = 1/3 Hz ≈ 0,333 Hz.

:::dlaczego Radian
W radianach kąt jest ilorazem długości łuku i promienia. Wzór s = r·|Δφ| nie działa po wstawieniu liczby stopni zamiast radianów.
:::

:::pytanie
Czujnik z rysunku wykonuje obrót o π/3 rad. Uzupełnij s = 0,6·… m i oblicz długość łuku.
Odpowiedź:
s = 0,2π m ≈ 0,628 m.
:::

:::pytanie
Czy droga po półokręgu jest równa odległości między jego końcami?
Odpowiedź:
Nie. Droga to długość łuku, a przemieszczenie ma wartość równą średnicy.
:::

### 3.2 Przyspieszenie dośrodkowe i styczne

:::pytanie
Czy pojazd jadący po łuku ze stałą szybkością ma przyspieszenie?
Odpowiedź:
Tak. Przyspieszenie opisuje również zmianę kierunku prędkości.
:::

Przyspieszenie dośrodkowe a_r jest skierowane ku środkowi okręgu i ma wartość a_r = v²/r = ω²r. W ruchu niejednostajnym po okręgu zmienia się również szybkość. Składowa styczna a_s jest skierowana zgodnie z prędkością przy wzroście szybkości, przeciwnie przy jej spadku. Przy stałym promieniu a_s (ze znakiem wzdłuż przyjętego dodatniego zwrotu obrotu) = r·ε, gdzie ε = Δω/Δt dla stałego przyspieszenia kątowego. Składowe są prostopadłe, więc a = √(a_r² + a_s²). Wartość a_r pozostaje nieujemna.

**Przykład rozwiązany**

W pewnej chwili pojazd jedzie po zakręcie o promieniu 25 m z szybkością 10 m/s. Jego szybkość chwilowo maleje w tempie 3 m/s². a_r = 10²/25 = 4 m/s², a wartość a_s = 3 m/s². Wartość całkowitego przyspieszenia wynosi √(4² + 3²) = 5 m/s². W odróżnieniu od składowej dośrodkowej składowa styczna jest skierowana wstecz wzdłuż toru.

:::rysunek mech-3-2-hamowanie
Rzut z góry: fragment okręgu o środku O(0; 0) i promieniu 25 m. Punkt P(25; 0), ruch przeciwnie do ruchu wskazówek zegara, v w P pionowo w górę. W osobnym powiększeniu przy P (lokalny początek (0; 0)) skala przyspieszeń 1 cm = 1 m/s²: a_r do (−4; 0), a_s do (0; −3), a do (−4; −3), prostokąt pomocniczy przerywany. Podpisy wartości 4, 3 i 5 m/s².
:::

:::dlaczego Dwie składowe
Składowa dośrodkowa zmienia kierunek wektora prędkości. Składowa styczna zmienia szybkość. Gdy szybkość chwilowo się nie zmienia, całe przyspieszenie jest dośrodkowe.
:::

:::pytanie
Inny pojazd ma na tym samym zakręcie szybkość 5 m/s. Ile wynosi a_r?
Odpowiedź:
5²/25 = 1 m/s². Dwukrotnie mniejsza szybkość daje czterokrotnie mniejsze przyspieszenie dośrodkowe.
:::

:::pytanie
Czy w ruchu po okręgu o niezerowej szybkości przyspieszenie całkowite może być wyłącznie styczne?
Odpowiedź:
Nie. Niezerowa szybkość na okręgu wymaga niezerowego przyspieszenia dośrodkowego.
:::

### 3.3 Obrót bryły sztywnej wokół nieruchomej osi

:::pytanie
Dwie naklejki na sztywnej tarczy znajdują się w różnych odległościach od osi. Czy przy obrocie tarczy o pół obrotu każda z nich zakreśla taki sam kąt?
Odpowiedź:
Tak. Zmiana kąta jest wspólna dla bryły, ale łuki mają różne długości.
:::

Bryła sztywna zachowuje wzajemne odległości swoich punktów. W obrocie wokół nieruchomej osi używamy wspólnego kąta φ, składowej prędkości kątowej ω i przyspieszenia kątowego ε (dodatni zwrot obrotu wybieramy z góry). Przy stałym ε:

ω = ω_0 + ε·t

φ = φ_0 + ω_0·t + ε·t²/2

ω² − ω_0² = 2ε·(φ − φ_0)

Jednostka ε: rad/s². Punkty oddalone od osi o r poruszają się po okręgach; ich szybkość wynosi |ω|r, a_r = ω²r, wartość przyspieszenia stycznego to |ε|r. Punkt na osi pozostaje nieruchomy. Pole algebraiczne pod wykresem ω(t) to zmiana kąta, a nachylenie to ε.

**Przykład rozwiązany**

Tarcza hamuje jednostajnie z ω_0 = 5 rad/s do ω = 1 rad/s w czasie obrotu o 6 rad. Z równania bez czasu ε = (1² − 5²)/(2·6) = −2 rad/s². W czasie hamowania nie zmienia się zwrot obrotu.

:::dlaczego Kąt a łuk
Kąt jest wielkością wspólną dla punktów bryły obracającej się wokół osi. Przebyta droga i przyspieszenie liniowe zależą dodatkowo od odległości od osi.
:::

:::pytanie
Przy ε = −2 rad/s² i r = 0,4 m oblicz składową styczną przyspieszenia względem dodatniego zwrotu obrotu.
Odpowiedź:
a_s = −0,8 m/s². Znak oznacza przeciwny zwrot do przyjętego dodatniego zwrotu obrotu.
:::

:::pytanie
Czy obrót o 2π rad zawsze oznacza, że punkt tarczy przebył drogę 2π m?
Odpowiedź:
Nie. Droga przy jednym pełnym obrocie bez zmiany zwrotu wynosi 2πr.
:::

### 3.4 Siła dośrodkowa w ruchu jednostajnym

:::pytanie
Czy na pojazd pokonujący płaski zakręt działa dodatkowa siła o nazwie „siła dośrodkowa”, niezależna od tarcia?
Odpowiedź:
Nie. Siła dośrodkowa to nazwa wypadkowej radialnej rzeczywistych sił.
:::

W ruchu jednostajnym po okręgu wypadkowa wszystkich sił jest skierowana do środka i F_W = mv²/r co do wartości. W niejednostajnym ruchu po okręgu tylko składowa radialna wypadkowej spełnia F_Wr = mv²/r (oś radialna skierowana do środka). Składowa styczna F_Ws = m·a_s zmienia szybkość. Nie dorysowujemy siły dośrodkowej obok sił, które ją tworzą.

**Przykład rozwiązany**

Samochód na płaskiej drodze jedzie po zakręcie. Przy braku poślizgu pozioma siła tarcia statycznego jest jedyną siłą radialną. Masa auta wynosi 1000 kg, promień toru 50 m, szybkość 10 m/s. Potrzebna siła tarcia wynosi 1000·10²/50 = 2000 N. Jeżeli dostępna graniczna siła tarcia wynosi 3000 N, samochód może pokonać zakręt bez poślizgu w tych warunkach.

:::dlaczego Siła a ruch
Kierunek wypadkowej nie musi pokrywać się z kierunkiem prędkości. Na zakręcie siła skierowana do środka zmienia kierunek ruchu, nawet bez zmiany szybkości.
:::

:::pytanie
Przy tej samej szybkości i masie promień zakrętu zmalał do 25 m. Czy dostępna siła 3000 N wystarczy?
Odpowiedź:
Nie. Potrzebna siła wynosi 4000 N.
:::

:::pytanie
Co stanie się z torem ciała poruszającego się po okręgu, jeśli nagle przestanie działać siła dośrodkowa, a inne siły się równoważą?
Odpowiedź:
Ciało zacznie poruszać się po stycznej w chwili ustania siły, zgodnie z I zasadą dynamiki.
:::

### 3.5 Ruch po okręgu w płaszczyźnie pionowej

:::pytanie
Czy w ruchu kulki na napiętej nici w pionie nić zawsze ciągnie w stronę najwyższego punktu toru?
Odpowiedź:
Nie. Napięcie nici jest skierowane do punktu zawieszenia, niezależnie od położenia kulki.
:::

Gdy punkt materialny porusza się po pionowym okręgu na lekkiej, napiętej, nierozciągliwej nici o długości l, działają na niego siła grawitacji i napięcie F_n. Dla kąta θ liczonego od pionu w dół do nici, składowa siły grawitacji ku środkowi ma znak przeciwny do cos θ. Wzdłuż promienia:

F_n − mg·cos θ = mv²/l

Wzdłuż stycznej (dodatni zwrot odpowiada rosnącemu θ): F_Ws = −mg·sin θ. Napięcie może zmieniać kierunek ruchu, lecz nie wykonuje pracy, ponieważ jest prostopadłe do prędkości. Gdy nić pozostaje napięta i pomijamy opory, E_k + E_p jest stała; E_k = mv²/2, E_p = mgh. Wyższe położenie wiąże się z mniejszą szybkością. Nić nie może pchać ciała: ujemny wynik F_n oznacza, że założenie o napiętej nici nie jest spełnione.

:::rysunek mech-3-5-bok
Okrąg promienia 0,5 m, środek S(0; 0), osie x [m] w prawo i y [m] w górę. Kulka P(0,5; 0), nić SP pozioma, kąt θ = 90° od pionu w dół do SP. W P wektor F_n w lewo i F_g pionowo w dół; dla m = 0,2 kg, v = 2 m/s wartości 1,6 N i 1,962 N, skala 1 cm = 1 N. Prędkość pionowo w górę (strzałka umowna, inna skala). Nie rysuj osobnej siły dośrodkowej.
:::

**Przykład rozwiązany**

W położeniu bocznym z rysunku F_g jest styczna do toru, więc całą składową radialną zapewnia nić: F_n = 0,2·2²/0,5 = 1,6 N. Siła grawitacji ma wartość 0,2·9,81 = 1,962 N i przy ruchu ku górze zmniejsza szybkość. Wypadkowa nie jest tu wyłącznie radialna.

:::dlaczego Energia mechaniczna
Siła prostopadła do chwilowego przemieszczenia nie wykonuje pracy. Przy braku innych niekonserwatywnych oddziaływań energia kinetyczna może zmieniać się kosztem energii potencjalnej, ale ich suma pozostaje stała.
:::

:::pytanie
W położeniu bocznym inna kulka o masie 0,3 kg porusza się z szybkością 3 m/s po okręgu o promieniu 0,9 m. Jaka jest wartość składowej radialnej wypadkowej?
Odpowiedź:
0,3·3²/0,9 = 3 N.
:::

:::pytanie
Czy kulka na nici może utrzymać ruch po okręgu, jeśli w którymś miejscu równanie wymagałoby ujemnej wartości napięcia?
Odpowiedź:
Nie. Nić nie może działać siłą od środka; staje się luźna i model ruchu po okręgu przestaje obowiązywać.
:::

### 3.6 Wahadło stożkowe

:::pytanie
Kulka na nici obiega punkt leżący poniżej miejsca zawieszenia po poziomym okręgu. Dlaczego nie opada, mimo że działa na nią siła grawitacji?
Odpowiedź:
Pionowa składowa napięcia nici równoważy siłę grawitacji.
:::

W wahadle stożkowym nić o długości l tworzy stały kąt θ z pionem. Promień poziomego okręgu r = l·sin θ, a wysokość punktu zawieszenia nad płaszczyzną okręgu wynosi l·cos θ. Dla ruchu jednostajnego po okręgu (θ > 0):

F_n·cos θ = mg

F_n·sin θ = mv²/r

Pierwsze równanie opisuje równowagę w pionie, drugie przyspieszenie w poziomie. Dzieląc równania, uzyskujemy tan θ = v²/(rg). Wartość częstotliwości jest związana z szybkością przez v = 2πrf. Założenia: stały kąt i wysokość, brak oporów, lekka i napięta nić.

:::rysunek mech-3-6-stozek
Przekrój pionowy: punkt zawieszenia P(0; 0,8) m, środek okręgu O(0; 0), kulka K(0,6; 0). Nić PK = 1 m, promień OK = 0,6 m, θ ≈ 36,87° między pionem w dół i nicią; sin θ = 0,6, cos θ = 0,8. Poziomy okrąg można pokazać elipsą o środku O i półosiach 0,6 m i 0,15 m (perspektywa, nie skala promienia). W K siła F_g w dół, F_n wzdłuż KP, składowe F_n przerywane w górę i w lewo.
:::

**Przykład rozwiązany**

Kulka w wahadle z rysunku ma masę 0,4 kg. Z równowagi pionowej F_n = mg/cos θ = 0,4·9,81/0,8 = 4,905 N. Składowa pozioma tej siły ma wartość 4,905·0,6 = 2,943 N. Siła grawitacji nie ma składowej poziomej.

:::dlaczego Siły w pionie i poziomie
Brak przyspieszenia pionowego nie oznacza równowagi w poziomie. Pozioma składowa napięcia zmienia kierunek prędkości kulki.
:::

:::pytanie
W podobnym wahadle nić ma długość 2 m, a cos θ = 0,8. Wyznacz odległość płaszczyzny ruchu od punktu zawieszenia.
Odpowiedź:
2·0,8 = 1,6 m.
:::

:::pytanie
Czy w wahadle stożkowym nić może być dokładnie pozioma przy skończonym napięciu i niezerowym ciężarze kulki?
Odpowiedź:
Nie. Napięcie poziome nie ma składowej pionowej potrzebnej do równoważenia siły grawitacji.
:::

## Temat 4

### 4.1 Pęd układu i popęd siły

:::pytanie
Czy dwa jadące w przeciwnych kierunkach wózki mogą mieć zerowy łączny pęd, choć oba się poruszają?
Odpowiedź:
Tak. Pęd jest wektorem, więc przeciwne wektory o równych wartościach sumują się do zera.
:::

Pęd pojedynczego ciała p = m·v. Pęd układu to suma wektorowa pędów wszystkich jego ciał. Popęd siły J = F·Δt dla siły stałej, a dla zmiennej jest równy popędowi siły średniej. Dla siły wypadkowej J_W = Δp. W dwóch wymiarach zależność obowiązuje dla każdej składowej: Δp_x = J_Wx, Δp_y = J_Wy. Jednostka popędu 1 N·s = 1 kg·m/s.

**Przykład rozwiązany**

Sonda o masie 3 kg ma początkowy pęd [2; 5] kg·m/s. Silniczki przekazują jej popęd wypadkowy [−6; 0] N·s. Końcowy pęd wynosi [2 − 6; 5 + 0] = [−4; 5] kg·m/s. Końcowa prędkość ma składowe [−4/3; 5/3] m/s. Zmieniła się tylko składowa x pędu.

:::rysunek mech-4-1-ped
Osie p_x i p_y [kg·m/s] od −7 do 6, skala 1 jednostka na kratkę. Wektor p_przed od (0; 0) do (2; 5), wektor J_W od (2; 5) do (−4; 5), wektor p_po od (0; 0) do (−4; 5). Różne kolory lub style linii, podpisy przy strzałkach. Wspólna skala popędu i pędu, ponieważ N·s = kg·m/s.
:::

:::dlaczego Wektor pędu
Znak składowej mówi o zwrocie wzdłuż wybranej osi. Pęd końcowy nie jest tym samym co jego zmiana; do pędu początkowego trzeba dodać popęd wypadkowy.
:::

:::pytanie
Jeśli sonda z przykładu otrzyma zamiast tego popęd [0; −5] N·s, wzdłuż której osi będzie się poruszać po jego otrzymaniu?
Odpowiedź:
Pęd końcowy wyniesie [2; 0] kg·m/s. Sonda porusza się zgodnie z osią x.
:::

:::pytanie
Czy popęd może być równy zeru, mimo że w części rozpatrywanego czasu działała niezerowa siła?
Odpowiedź:
Tak. Popędy z różnych przedziałów czasu mogą się wzajemnie znosić.
:::

### 4.2 Zasada zachowania pędu w jednym i dwóch wymiarach

:::pytanie
Dwie osoby na platformie bez oporów odpychają się od siebie. Czy ich wspólny pęd może zmienić się tylko przez wzajemne odepchnięcie?
Odpowiedź:
Nie. Wzajemne siły są wewnętrzne, a ich popędy są przeciwne.
:::

Jeżeli całkowity popęd sił zewnętrznych działających na układ jest zerowy, jego całkowity pęd jest zachowany. Dla dwóch ciał:

m_1·v_1,przed + m_2·v_2,przed = m_1·v_1,po + m_2·v_2,po

Zapis jest wektorowy: w dwóch wymiarach oznacza dwa równania dla składowych x i y. Zachowanie jednej składowej wymaga zerowego popędu zewnętrznego w tej składowej, niekoniecznie w pozostałych.

**Przykład rozwiązany**

Nieruchomy moduł rozdziela się na trzy części. Dwie otrzymują pędy [3; 4] i [−1; 2] kg·m/s. Popęd sił zewnętrznych pomijamy. Suma znanych pędów wynosi [2; 6] kg·m/s. Trzecia część musi uzyskać pęd [−2; −6] kg·m/s, ponieważ początkowy pęd całego modułu był zerowy. Wartość jej pędu to √40 kg·m/s ≈ 6,32 kg·m/s.

:::rysunek mech-4-2-uklad
Układ p_x, p_y [kg·m/s] od −4 do 5 w x oraz −7 do 7 w y. Wszystkie trzy wektory p_1 = (3; 4), p_2 = (−1; 2), p_3 = (−2; −6) od początku. Obok konstrukcja wieloboku wektorów: (0; 0) → (3; 4) → (2; 6) → (0; 0). Podpis „suma = 0”.
:::

:::dlaczego Granica układu
Jeżeli rozpatrujemy tylko jedno z oddziałujących ciał, siła od drugiego jest zewnętrzna. Gdy oba należą do układu, siły ich wzajemnego oddziaływania są wewnętrzne. Od wyboru układu zależy możliwość zastosowania zasady zachowania pędu.
:::

:::pytanie
W innym rozdzieleniu nieruchomego modułu znane pędy to [4; −3] i [−1; −1] kg·m/s. Jakie składowe ma pęd trzeciej części?
Odpowiedź:
[−3; 4] kg·m/s. Suma każdej składowej wynosi zero.
:::

:::pytanie
Czy układ dwóch ciał może zmieniać całkowity pęd w pionie, a zachowywać go w poziomie?
Odpowiedź:
Tak, jeżeli zewnętrzny popęd w pionie jest niezerowy, lecz w poziomie jest równy zeru.
:::

### 4.3 Praca, energia kinetyczna i energia mechaniczna

:::pytanie
Czy siła działająca prostopadle do prędkości ciała może zmienić jego energię kinetyczną?
Odpowiedź:
Nie, jeśli pozostaje prostopadła do chwilowego przemieszczenia. Nie wykonuje wtedy pracy.
:::

Energia kinetyczna punktu materialnego E_k = mv²/2 ma jednostkę J. Praca stałej siły W = F·s·cos β, gdzie β jest kątem między siłą i przemieszczeniem (dla ruchu prostoliniowego s oznacza wartość przemieszczenia). Praca wypadkowej sił W_W = ΔE_k. Energia potencjalna w jednorodnym polu grawitacyjnym E_p = mgh zależy od wybranego poziomu h = 0. Energia mechaniczna E_m = E_k + E_p (oraz ewentualnie inne energie potencjalne) zachowuje się, gdy nie ma pracy sił niekonserwatywnych zmieniających E_m ani innych transferów energii mechanicznej przez granicę układu. Moc średnia P = W/Δt, jednostka W (wat).

**Przykład rozwiązany**

Na wózek o masie 4 kg poruszający się z szybkością 2 m/s działa na poziomym odcinku stała wypadkowa siła 6 N zgodna z ruchem. Przebywa 3 m. E_k,przed = 4·2²/2 = 8 J. Praca wypadkowej wynosi 6·3 = 18 J, więc E_k,po = 8 + 18 = 26 J. Dodatnia praca zwiększa energię kinetyczną. W odrębnym doświadczeniu urządzenie wykonujące pracę 18 J w ciągu 2 s ma średnią moc 9 W.

:::dlaczego Praca i znak
Praca może być ujemna: siła przeciwna do przemieszczenia zmniejsza energię kinetyczną, jeśli inne siły nie dostarczają więcej energii. W zjawisku z tarciem część energii mechanicznej przechodzi w energię wewnętrzną.
:::

:::pytanie
Na poziomym odcinku ciało miało energię kinetyczną 50 J. Wypadkowa wykonała pracę −14 J. Ile wynosi końcowa energia kinetyczna?
Odpowiedź:
50 − 14 = 36 J.
:::

:::pytanie
W układzie bez oporów ciało zwiększyło energię potencjalną o 12 J, a nie przekazano układowi energii z zewnątrz. Jak zmieniła się jego energia kinetyczna?
Odpowiedź:
Zmalała o 12 J, jeśli suma energii kinetycznej i potencjalnej jest zachowana.
:::

### 4.4 Zderzenia sprężyste i niesprężyste

:::pytanie
Dwa wózki łączą się podczas zderzenia. Czy utrata części energii kinetycznej musi oznaczać utratę pędu całego układu?
Odpowiedź:
Nie. Przy zerowym popędzie sił zewnętrznych całkowity pęd jest zachowany także w zderzeniu niesprężystym.
:::

W zderzeniu doskonale sprężystym całkowita energia kinetyczna i pęd układu izolowanego są zachowane. W zderzeniu niesprężystym część energii kinetycznej przechodzi w inne formy energii, np. energię wewnętrzną i odkształcenia. W zderzeniu doskonale niesprężystym ciała po zderzeniu poruszają się razem. Energia kinetyczna układu jest sumą energii kinetycznych ciał, a nie kwadratem sumy ich prędkości.

W jednowymiarowym zderzeniu z połączeniem ciał:

v_po = (m_1·v_1 + m_2·v_2)/(m_1 + m_2)

Tutaj v_1, v_2, v_po są składowymi wzdłuż tej samej osi. W przypadku ruchu w dwóch wymiarach zapis ma postać wektorową. Do obliczania E_k używa się wartości prędkości, niezależnie od jej zwrotu.

:::rysunek mech-4-4-laczenie
Dwa panele, pozioma oś x. Przed zderzeniem: wózek A o masie 2 kg, po lewej (−3; 0), strzałka v_A = 6 m/s w prawo; B o masie 4 kg, po prawej (3; 0), strzałka v_B = 3 m/s w lewo. Skala prędkości 1 cm = 2 m/s. Po zderzeniu: połączone wózki w (0; 0), bez strzałki ruchu; podpis „spoczynek”. Położenia umowne.
:::

**Przykład rozwiązany**

Wózki z rysunku łączą się. Pęd przed zderzeniem: 2·6 + 4·(−3) = 0 kg·m/s. Po zderzeniu łączna masa wynosi 6 kg, więc wspólna prędkość jest zerowa. Początkowa energia kinetyczna to 2·6²/2 + 4·3²/2 = 54 J, a końcowa wynosi 0 J. Energia kinetyczna przeszła w inne formy energii, ale pęd układu pozostał zerowy.

:::dlaczego Dwie zasady zachowania
Zachowanie pędu wynika z braku zewnętrznego popędu. Zachowanie energii kinetycznej wymaga dodatkowego warunku sprężystości zderzenia. Ogólna zasada zachowania energii obowiązuje także podczas zderzenia niesprężystego.
:::

:::pytanie
Wózek o masie 3 kg jedzie z szybkością 4 m/s i łączy się z nieruchomym wózkiem o masie 1 kg. Uzupełnij równanie 4·v_po = 3·… . Oblicz wspólną prędkość.
Odpowiedź:
v_po = 3 m/s zgodnie z początkowym ruchem pierwszego wózka.
:::

:::pytanie
Dwa wózki przed zderzeniem mają zerowy łączny pęd. Czy ich łączna energia kinetyczna musi także wynosić zero?
Odpowiedź:
Nie. Energie kinetyczne obu poruszających się wózków są dodatnie niezależnie od zwrotu ich prędkości.
:::

## Temat 5

### 5.1 Ciśnienie i ciśnienie hydrostatyczne

:::pytanie
Dlaczego szeroki pasek plecaka mniej uciska ramię niż wąski przy tej samej sile nacisku?
Odpowiedź:
Ta sama siła rozłożona na większą powierzchnię daje mniejsze średnie ciśnienie.
:::

Ciśnienie p = F/S, gdzie F jest wartością siły nacisku prostopadłej do powierzchni S, a p oznacza ciśnienie średnie (przy równomiernym rozkładzie także ciśnienie w każdym punkcie). Jednostką jest 1 Pa = 1 N/m². W nieruchomej jednorodnej cieczy w polu grawitacyjnym ciśnienie na głębokości h wynosi:

p = p_0 + ρgh

p_0 oznacza ciśnienie na powierzchni cieczy, ρ gęstość cieczy w kg/m³, h pionową głębokość pod powierzchnią. Składnik p_h = ρgh to ciśnienie hydrostatyczne względem powierzchni. Nie zależy od kształtu naczynia ani całkowitej objętości cieczy. W połączonej nieruchomej cieczy o tej samej gęstości ciśnienia na tym samym poziomie są jednakowe.

:::rysunek mech-5-1-naczynia
Przekrój naczynia U: dwa pionowe ramiona o szerokościach 0,1 m i 0,2 m połączone przy dnie; poziom dna y = 0, powierzchnie cieczy na y = 0,5 m. Oś y w górę [m]. Punkty A i B na y = 0,2 m w różnych ramionach, przerywana pozioma linia przez A i B; h = 0,3 m od powierzchni do punktów. Obie powierzchnie otwarte, p_0 jednakowe. Pokaż różne kształty ramion powyżej poziomu połączenia.
:::

**Przykład rozwiązany**

W naczyniu z wodą (ρ = 1000 kg/m³) porównujemy ciśnienia na głębokościach 0,2 m i 0,5 m. Różnica ciśnień wynosi Δp = 1000·9,81·(0,5 − 0,2) = 2943 Pa. Nie trzeba znać ciśnienia atmosferycznego, bo jest wspólne dla obu punktów.

:::dlaczego Ciśnienie i głębokość
Ciśnienie rośnie z głębokością wskutek ciężaru cieczy. W połączonej nieruchomej cieczy różnica ciśnień na tym samym poziomie wywołałaby przepływ, więc przy równowadze nie występuje.
:::

:::pytanie
Dwa czujniki w oleju o gęstości 800 kg/m³ znajdują się 0,25 m jeden pod drugim. Jaka jest różnica ciśnień?
Odpowiedź:
800·9,81·0,25 = 1962 Pa.
:::

:::pytanie
Czy przy tej samej głębokości ciśnienie hydrostatyczne w wąskim i szerokim naczyniu wypełnionym tą samą cieczą może się różnić tylko z powodu szerokości?
Odpowiedź:
Nie. Zależy od gęstości, przyspieszenia grawitacyjnego i głębokości.
:::

### 5.2 Prawo Pascala

:::pytanie
Czy przyrost ciśnienia wywołany naciśnięciem tłoka w zamkniętym układzie hydraulicznym dociera tylko do miejsc położonych pod tłokiem?
Odpowiedź:
Nie. W idealnym modelu nieruchomego płynu przyrost ciśnienia przenosi się w całej jego objętości.
:::

Prawo Pascala: zmiana ciśnienia wywierana na zamknięty płyn jest przekazywana bez zmiany do każdego jego punktu (w statycznym modelu). W idealnej prasie hydraulicznej z tłokami na tej samej wysokości i takim samym ciśnieniem zewnętrznym:

F_1/S_1 = F_2/S_2

Gdy płyn jest nieściśliwy, a układ nie przecieka, objętości przemieszczone przez tłoki są równe: S_1·d_1 = S_2·d_2. Wzrost siły jest okupiony mniejszym przesunięciem dużego tłoka. W rzeczywistym układzie występują opory i straty.

:::rysunek mech-5-2-prasa
Schemat dwóch pionowych cylindrów połączonych poziomym przewodem, ciecz wewnątrz. Tłoki początkowo na tej samej wysokości, S_1 = 4 cm², S_2 = 20 cm². W małym tłoku strzałka F_1 w dół, w dużym strzałka F_2 w górę. Obok oznacz d_1 = 5 cm w dół, d_2 = 1 cm w górę; rysunek poglądowy, pominięta zmiana różnicy wysokości przy obliczaniu stosunku sił, stosunek objętości dokładny. Przekroje tłoków w proporcji pól 1:5.
:::

**Przykład rozwiązany**

Na mały tłok z rysunku działa dodatkowa siła 12 N. Pole S_1 = 4·10⁻⁴ m². Przyrost ciśnienia Δp = 12/(4·10⁻⁴) = 30 000 Pa. Przyrost siły na większym tłoku wynosi ΔF_2 = 30 000·20·10⁻⁴ = 60 N. Jeżeli mały tłok przesunie się o 5 cm, duży przesunie się o (4/20)·5 = 1 cm.

:::dlaczego Ciśnienie a siła
Prawo Pascala dotyczy przyrostu ciśnienia, nie równości sił na tłokach o różnych polach. Jednakowe ciśnienie na większej powierzchni odpowiada większej sile.
:::

:::pytanie
Mały tłok o polu 3 cm² przesunął się o 8 cm. Duży tłok ma pole 12 cm². Ile wynosi jego przesunięcie?
Odpowiedź:
3·8/12 = 2 cm.
:::

:::pytanie
Czy idealna prasa hydrauliczna wytwarza dodatkową energię, ponieważ zwiększa siłę?
Odpowiedź:
Nie. Większej sile odpowiada mniejsze przesunięcie; przy braku strat praca wejściowa równa się pracy wyjściowej.
:::

### 5.3 Prawo Archimedesa i warunki pływania

:::pytanie
Dlaczego duża stalowa łódź może pływać, podczas gdy mały lity stalowy przedmiot tonie w wodzie?
Odpowiedź:
Łódź zawiera przestrzeń wypełnioną powietrzem, więc może wypierać dużo wody w stosunku do własnej masy. Liczy się średnia gęstość całego ciała.
:::

Ciśnienie płynu rośnie z głębokością, więc siły nacisku na zanurzone ciało dają wypadkową skierowaną w górę. Prawo Archimedesa: wartość siły wyporu F_w równa jest ciężarowi wypartego płynu:

F_w = ρ_płynu·g·V_zan

V_zan to objętość płynu wypartego przez zanurzoną część ciała, niekoniecznie całkowita objętość ciała. W jednorodnym płynie przy danym g siła wyporu zależy od wypartej objętości, nie od głębokości całkowicie zanurzonego ciała o stałej objętości. Jeżeli nie działają inne siły, ciało pływające w równowadze spełnia F_w = mg. Dla jednorodnego ciała lub jego średniej gęstości ρ_c = m/V mamy przy pływaniu swobodnym ρ_płynu·V_zan = ρ_c·V. Całkowicie zanurzone ciało swobodnie wznosi się przy ρ_c < ρ_płynu i opada przy ρ_c > ρ_płynu (pomijamy opór w chwili startu). Przy równości gęstości może pozostawać całkowicie zanurzone w równowadze.

:::rysunek mech-5-3-zanurzenie
Przekrój naczynia: prostokąt od (0; 0) do (0,5; 0,6) m, powierzchnia wody y = 0,5 m. Ciało całkowicie zanurzone: prostopadłościan o przekroju 0,1 × 0,1 m, od (0,2; 0,15) do (0,3; 0,25), głębokość w kierunku prostopadłym do rysunku 0,1 m, V = 0,001 m³. Strzałki nacisku poziome na obu bokach na tych samych głębokościach równe, na dolnej powierzchni dłuższe niż na górnej. W środku ciała zaznacz wypadkową F_w w górę. Bez kontaktu z dnem.
:::

**Przykład rozwiązany**

Ciało z rysunku jest przytrzymywane nieruchomo pod wodą (ρ = 1000 kg/m³) i ma masę 0,8 kg. F_w = 1000·9,81·0,001 = 9,81 N. F_g = 0,8·9,81 = 7,848 N. Do utrzymania pełnego zanurzenia potrzebna jest dodatkowa siła pionowo w dół o wartości 9,81 − 7,848 = 1,962 N. Po jej usunięciu ciało zacznie wznosić się.

:::dlaczego Objętość wypartego płynu
Zwiększenie masy całkowicie zanurzonego ciała przy tej samej objętości nie zwiększa siły wyporu. Zmienia jednak wartość siły grawitacji, a zatem wypadkową.
:::

:::pytanie
Całkowicie zanurzone ciało wypiera 0,002 m³ wody. Jaka masa wody została wyparta?
Odpowiedź:
1000·0,002 = 2 kg. Wartość siły wyporu jest równa ciężarowi tej masy wody.
:::

:::pytanie
Całkowicie zanurzone, sztywne ciało przesunięto głębiej w jednorodnej cieczy. Czy większe ciśnienie na jego powierzchni musi oznaczać większą siłę wyporu?
Odpowiedź:
Nie. Zwiększają się ciśnienia zarówno na dole, jak i u góry; ich różnica dla niezmienionej geometrii pozostaje taka sama.
:::

### 5.4 Barometr i ciśnienie pary

:::pytanie
Czy nad słupem cieczy w zamkniętej u góry rurce barometru zawsze panuje idealna próżnia?
Odpowiedź:
Nie. Może znajdować się tam para cieczy; jej ciśnienie zależy od temperatury.
:::

W barometrze słup cieczy ustala się w wyniku równowagi ciśnień. W nieruchomej połączonej cieczy ciśnienie na poziomie swobodnej powierzchni zbiornika jest takie samo po obu stronach rurki. Jeżeli nad słupem jest para nasycona i nie ma innych gazów, p_at = p_pary + ρgh, gdzie h jest pionową różnicą poziomów cieczy. W idealnym barometrze pomijamy napięcie powierzchniowe. Ciśnienie pary nasyconej czystej substancji w równowadze z jej cieczą jest ustalone dla danej temperatury. Przy parowaniu energia jest potrzebna do zmiany stanu skupienia; w warunkach stałej temperatury i bez innych dopływów energii netto parująca ciecz pobiera ciepło z otoczenia.

:::rysunek mech-5-4-barometr
Przekrój: zbiornik od x = −0,2 do 0,2 m, powierzchnia cieczy y = 0; rurka pionowa od x = −0,02 do 0,02 m, dolny otwarty koniec y = −0,1 m, zamknięty górny y = 1,2 m. Poziom cieczy w rurce y = 1 m. Zaznacz poziom odniesienia y = 0 linią przerywaną, strzałkę dwukierunkową h = 1 m. Nad rurką od y = 1 do 1,2 m podpis p_pary; nad cieczą zbiornika p_at. Oś y [m]. Wewnątrz rurki i w zbiorniku zaznacz dwa punkty na y = 0.
:::

**Przykład rozwiązany**

W modelowym barometrze z inną cieczą o ρ = 9000 kg/m³ i o ciśnieniu pary 100 Pa powierzchnie różnią się wysokością o 1 m. Ciśnienie zewnętrzne wynosi p_at = 100 + 9000·9,81·1 = 88 390 Pa. Słup cieczy odpowiada różnicy między ciśnieniem na zewnątrz a ciśnieniem nad słupem, nie samemu ciśnieniu atmosferycznemu.

:::dlaczego Ciśnienie pary i temperatura
W zamkniętej przestrzeni nad cieczą zachodzi zarówno parowanie, jak i skraplanie. W stanie równowagi ilość pary nie zmienia się netto. Nie oznacza to ustania przemian cząsteczek. Wzrost temperatury zmienia ciśnienie pary nasyconej.
:::

:::pytanie
Dla tej samej cieczy wysokość słupa wzrosła o 0,02 m, a temperatura pozostała niezmieniona. O ile wzrosło ciśnienie zewnętrzne?
Odpowiedź:
Δp_at = 9000·9,81·0,02 = 1765,8 Pa.
:::

:::pytanie
W barometrze rurkę odchylono od pionu, bez zmiany warunków i bez odsłonięcia jej końca. Czy do równania hydrostatycznego należy wstawić długość słupa wzdłuż rurki?
Odpowiedź:
Nie. W równaniu występuje pionowa różnica poziomów cieczy.
:::

# C. Wskazówki do zadań CKE

Tablice `cke` zachowują kolejność podzadań w poszczególnych tematach. Pole `id` służy do jednoznacznego powiązania z wiązką. Pola `probes` i `link` ze wzoru są opcjonalne i nie zostały dodane, ponieważ polecenie definiuje cztery pola dydaktyczne.

### Wskazówki – temat 1

```javascript
const mechanics1Coaching = {
  cke: [
  {
    "id": "czerwiec 2025 · 1.1",
    "plain": "Wyznacz całkowitą drogę oraz wartość średniej prędkości wektorowej z wykresu położenia.",
    "skill": "Rozróżniam drogę od wartości przemieszczenia.",
    "hints": [
      "Sprawdź, czy przez cały czas ciało porusza się w tym samym zwrocie.",
      "Odczytaj położenia początkowe, końcowe i położenie, w którym ciało zawraca.",
      "Zsumuj wartości zmian położenia przed zawróceniem i po nim. Do drugiego pola użyj wartości Δx_C podzielonej przez Δt_C."
    ],
    "explain": "Droga zależy od całego ruchu, a przemieszczenie tylko od położeń granicznych. Średnia prędkość wektorowa nie jest średnią szybkością."
  },
  {
    "id": "czerwiec 2025 · 1.2",
    "plain": "Sprawdź trzy wielkości opisujące ruch w podanej chwili.",
    "skill": "Rozpoznaję parametry ruchu jednostajnie zmiennego z równania położenia.",
    "hints": [
      "Użyj równania obowiązującego w rozpatrywanej chwili.",
      "Porównaj wyrazy równania z x = x_0 + v_0x·t + a_x·t²/2.",
      "Współczynnik przy t² jest połową a_x; oblicz v_x = v_0x + a_x·t oraz x(t) w zadanej chwili i porównaj wartości z twierdzeniami."
    ],
    "explain": "Współczynniki równania opisują warunki początkowe i przyspieszenie. Wartość wektora jest nieujemna, nawet gdy jego składowa jest ujemna."
  },
  {
    "id": "czerwiec 2025 · 1.3",
    "plain": "Narysuj wykres składowej prędkości i odczytaj z niego żądane wartości.",
    "skill": "Przechodzę od wykresu położenia do wykresu prędkości.",
    "hints": [
      "Podziel wykres położenia zgodnie z przedziałami w treści.",
      "Prędkość wynika z nachylenia wykresu x(t); uwzględnij znak tego nachylenia.",
      "W pierwszym przedziale użyj v_x = v_0x + a_x·t, w drugim odczytaj współczynnik przy t. Połącz odpowiednie odcinki na wykresie."
    ],
    "explain": "Nachylenie paraboli zmienia się liniowo, a nachylenie prostej jest stałe. Poziomy odcinek wykresu v_x(t) nie musi leżeć na osi czasu."
  },
  {
    "id": "maj 2026 · 1.1",
    "plain": "Oceń, które warunki początkowe wpływają na przyspieszenie oraz czas lotu.",
    "skill": "Rozróżniam przyczynę przyspieszenia od warunków początkowych ruchu.",
    "hints": [
      "Ustal, jakie siły działają podczas lotu.",
      "Porównaj iloraz siły grawitacji i masy oraz rozważ dwa rzuty z tej samej wysokości.",
      "Użyj F_g = mg i II zasady dynamiki; następnie sprawdź, czy zmiana v_0 zmienia rozwiązanie równania y(t) = 0 przy stałym h_0."
    ],
    "explain": "W jednorodnym polu bez oporów przyspieszenie wynika z grawitacji. Czas dotarcia do podłoża zależy od przebiegu ruchu i jego warunków początkowych."
  },
  {
    "id": "maj 2026 · 1.2",
    "plain": "Wyznacz szybkość, z którą rozpoczęto rzut, korzystając z wykresu wysokości.",
    "skill": "Łączę charakterystyczny punkt rzutu pionowego z równaniem prędkości.",
    "hints": [
      "Znajdź punkt, w którym ciało przestaje się wznosić.",
      "Ustal prędkość w tym punkcie oraz czas od początku lotu.",
      "Przy osi w górę podstaw odczytany czas do v_y = v_0 − g·t, używając warunku v_y = 0, i wyznacz v_0."
    ],
    "explain": "Przyspieszenie jest stałe i skierowane w dół, więc pionowa składowa prędkości maleje liniowo. Wierzchołek wykresu wysokości odpowiada chwilowemu zatrzymaniu."
  },
  {
    "id": "maj 2026 · 1.3",
    "plain": "Wyznacz wysokość startu nad podłożem, wykorzystując oba etapy lotu.",
    "skill": "Odtwarzam wysokość początkową z czasu wznoszenia i opadania.",
    "hints": [
      "Oddziel wysokość maksymalną od przyrostu wysokości podczas wznoszenia.",
      "Odczytaj czas wznoszenia i oblicz czas od wierzchołka do podłoża.",
      "Użyj g·(Δt)²/2 dla obu odcinków liczonych od stanu chwilowego spoczynku przy wierzchołku, a następnie porównaj otrzymane wysokości."
    ],
    "explain": "Spadek od wierzchołka ma zerową prędkość początkową. Wznoszenie rozpatrywane od wierzchołka wstecz ma taki sam związek zmiany wysokości z czasem."
  },
  {
    "id": "maj 2025 · 1.1",
    "plain": "Oceń zależności szybkości, przyspieszenia i czasu lotu od podanych warunków rzutu poziomego.",
    "skill": "Analizuję niezależne składowe rzutu poziomego.",
    "hints": [
      "Rozdziel ruch na składowe x oraz y.",
      "Zapisz oddzielnie prędkości i przyspieszenia obu składowych.",
      "Porównaj √(v_0x² + v_y²) z zależnością proporcjonalną do t oraz równanie y(t) z warunkiem uderzenia w podłoże."
    ],
    "explain": "Wypadkowa szybkość jest długością wektora złożonego z dwóch składowych. Ruch pionowy opisuje równanie niezawierające poziomej składowej prędkości."
  },
  {
    "id": "maj 2025 · 1.2",
    "plain": "Wyznacz początkową szybkość kulki rzuconej pionowo, tak aby obie kulki spotkały się w przestrzeni.",
    "skill": "Wyznaczam wspólną chwilę i położenie dla dwóch rzutów.",
    "hints": [
      "Zderzenie wymaga zgodności położeń w tej samej chwili.",
      "Znajdź czas, gdy K_A dotrze do pionowej prostej, po której porusza się K_B.",
      "Zapisz y_A(t) = y_B(t) dla obliczonego czasu i wyznacz niewiadomą v_0B. Obie kulki mają to samo a_y."
    ],
    "explain": "Położenie poziome K_A pozwala wyznaczyć chwilę spotkania. Równość współrzędnych pionowych w tej chwili łączy warunki początkowe obu ruchów."
  },
  {
    "id": "czerwiec 2026 · 1.1",
    "plain": "Oceń porównanie czasów lotu i stwierdzenie o składowej poziomej przyspieszenia.",
    "skill": "Porównuję rzuty poziome z różnych wysokości.",
    "hints": [
      "Oddziel ruch pionowy od poziomego.",
      "Ustal warunek osiągnięcia podłoża dla każdej kulki i kierunek siły grawitacji.",
      "Porównaj zależność t = √(2h/g) dla obu wysokości i ustal składową grawitacji wzdłuż poziomej osi."
    ],
    "explain": "W rzucie poziomym ruch pionowy zaczyna się bez prędkości pionowej. Przy braku oporów przyspieszenie pochodzi od grawitacji."
  },
  {
    "id": "czerwiec 2026 · 1.2",
    "plain": "Wyznacz początkową szybkość drugiej kulki, wiedząc, że obie trafiają w ten sam punkt.",
    "skill": "Łączę zasięgi i czasy lotu dwóch rzutów poziomych.",
    "hints": [
      "Rozpatrz każdy lot oddzielnie, a następnie wykorzystaj wspólne miejsce upadku.",
      "Oblicz czasy lotu z wysokości obu słupów i zasięg K_A.",
      "Zapisz x_A + x_B = d, następnie użyj v_0B = x_B/t_B. Nie podstawiaj czasu lotu K_A za t_B."
    ],
    "explain": "Odległość między słupami jest sumą poziomych odległości do wspólnego punktu P. Loty mogą mieć różne czasy, mimo tego samego miejsca zakończenia."
  }
]
};
```

### Wskazówki – temat 2

```javascript
const mechanics2Coaching = {
  cke: [
  {
    "id": "styczeń 2026 · 1.1",
    "plain": "Wyznacz wartość przyspieszenia z pierwszego odcinka wykresu pędu.",
    "skill": "Łączę zmianę pędu ze zmianą prędkości.",
    "hints": [
      "Odczytaj wielkości na końcach wskazanego odcinka.",
      "Zależność p_x = mv_x pozwala przeliczyć zmianę pędu na zmianę prędkości.",
      "Podziel różnicę pędów przez masę i czas trwania pierwszego etapu; porównaj wartość z odpowiedziami."
    ],
    "explain": "Dla stałej masy zmiana pędu jest proporcjonalna do zmiany prędkości. Nachylenie wykresu p_x(t) określa składową siły wypadkowej."
  },
  {
    "id": "styczeń 2026 · 1.2",
    "plain": "Porównaj zwrot drugiej siły wypadkowej ze zwrotem ruchu i wartości obu wypadkowych.",
    "skill": "Interpretuję znak i stromość wykresu pędu.",
    "hints": [
      "Rozróżnij wysokość wykresu od jego nachylenia.",
      "Znak p_x określa zwrot ruchu, znak nachylenia – zwrot siły.",
      "Dla obu przedziałów wyznacz Δp_x/Δt i porównaj wartości bezwzględne; zwrot F_W2 porównaj ze znakiem p_x."
    ],
    "explain": "Wykres pędu może maleć, choć ciało nadal porusza się w dodatnim zwrocie osi. Wartość siły zależy od tempa zmiany pędu, a nie od wartości pędu."
  },
  {
    "id": "styczeń 2026 · 1.3",
    "plain": "Wyznacz wartość jednej z sił tworzących drugą wypadkową.",
    "skill": "Wyznaczam składową siły z bilansu sił w jednym wymiarze.",
    "hints": [
      "Ustal najpierw drugą wypadkową ze zmiany pędu.",
      "Uwzględnij, że F_3 i F_4 mają przeciwne zwroty.",
      "Zapisz F_W2,x = Δp_x/Δt oraz F_W2,x = F_3 − F_4 i rozwiąż równanie względem dodatniej wartości F_4."
    ],
    "explain": "Siły dodaje się wektorowo. Ujemna składowa wypadkowej nie oznacza ujemnej wartości siły."
  },
  {
    "id": "styczeń 2026 · 1.4",
    "plain": "Oblicz drogę w całym przedziale czasu z wykresu pędu.",
    "skill": "Przeliczam wykres pędu na wykres prędkości i wykorzystuję pola.",
    "hints": [
      "Sprawdź znak pędu w całym czasie ruchu.",
      "Podziel p_x przez masę na każdym odcinku; powstaną odcinki wykresu v_x(t).",
      "Policz pola obu trapezów pod wykresem v_x(t), uwzględniając znak prędkości przy ustalaniu drogi."
    ],
    "explain": "Przy stałej masie pęd i prędkość mają ten sam zwrot. Pole pod wykresem szybkości ma jednostkę metra i określa drogę."
  },
  {
    "id": "czerwiec 2025 · 2.1",
    "plain": "Uzupełnij diagram o reakcję wagi i tarcie, zachowując skalę i kierunki.",
    "skill": "Konstruuję wektory sił równoważących siłę grawitacji na równi.",
    "hints": [
      "Ustal kierunek reakcji powierzchni oraz kierunek możliwego zsuwania.",
      "Rozłóż narysowany wektor grawitacji wzdłuż i prostopadle do powierzchni wagi.",
      "Narysuj od S wektory przeciwne do odpowiednich składowych grawitacji; odczytaj ich długości w kratkach."
    ],
    "explain": "Klocek spoczywa, więc wypadkowa sił jest zerowa. Reakcja równoważy składową prostopadłą, a tarcie – równoległą."
  },
  {
    "id": "czerwiec 2025 · 2.2",
    "plain": "Porównaj wskazania wagi i wybierz uzasadnienie odnoszące się do nacisku.",
    "skill": "Odróżniam siłę nacisku od siły grawitacji.",
    "hints": [
      "Przeczytaj definicję wskazania wagi podaną w zadaniu.",
      "Rozważ składową grawitacji prostopadłą do wagi w obu ustawieniach.",
      "Porównaj mg z mg·cos α przy niezerowym kącie, a następnie podziel obie wartości nacisku przez g."
    ],
    "explain": "Masa klocka się nie zmienia, ale wskazanie wagi zależy od siły nacisku. Nacisk i reakcja wagi mają równe wartości na mocy III zasady dynamiki."
  },
  {
    "id": "czerwiec 2025 · 2.3",
    "plain": "Oceń zależność tarcia statycznego od kąta podczas utrzymywania spoczynku.",
    "skill": "Wyznaczam tarcie statyczne wymagane do równowagi.",
    "hints": [
      "Ustal, czy klocek pozostaje nieruchomy względem równi.",
      "Rozpatrz składowe sił równoległe do nachylonej powierzchni.",
      "Zapisz warunek F_Wx = 0 i porównaj sin α dla rosnącego kąta w zakresie fizycznym, w którym klocek nie zsuwa się."
    ],
    "explain": "Tarcie statyczne dostosowuje wartość do warunku równowagi aż do granicy poślizgu. Nie jest stale równe maksymalnej wartości μ_s·F_r."
  }
]
};
```

### Wskazówki – temat 3

```javascript
const mechanics3Coaching = {
  cke: [
  {
    "id": "grudzień 2024 · 1.1",
    "plain": "Narysuj dwie składowe przyspieszenia i ich sumę wektorową.",
    "skill": "Rozkładam przyspieszenie w ruchu po okręgu na składowe.",
    "hints": [
      "Rozróżnij zmianę szybkości i zmianę kierunku prędkości.",
      "Ustal zwrot składowej wzdłuż stycznej oraz składowej wzdłuż promienia.",
      "Przyłóż oba wektory w P, a następnie zbuduj na nich równoległobok i narysuj przekątną od P."
    ],
    "explain": "Przyspieszenie styczne opisuje zmianę szybkości, a radialne – zmianę kierunku. Wektor całkowity jest ich sumą."
  },
  {
    "id": "grudzień 2024 · 1.2",
    "plain": "Sprawdź, które parametry są wspólne dla punktów platformy, a które zależą od położenia.",
    "skill": "Porównuję wielkości kątowe i liniowe punktów obracającej się bryły.",
    "hints": [
      "Wyobraź sobie dwa punkty na tym samym promieniu w różnych odległościach od środka.",
      "Rozważ, jakie kąty zakreślają w tym samym czasie.",
      "Porównaj ε, v = ωr i a_r = ω²r dla tych punktów w jednej chwili."
    ],
    "explain": "W obrocie wokół nieruchomej osi parametry kątowe opisują całą bryłę. Parametry liniowe zawierają dodatkowo odległość od osi."
  },
  {
    "id": "grudzień 2024 · 1.3",
    "plain": "Oblicz łączną liczbę obrotów w dwóch etapach ruchu.",
    "skill": "Łączę ruch obrotowy jednostajnie przyspieszony z jednostajnym.",
    "hints": [
      "Oddziel etap rozpędzania od etapu ze stałą prędkością kątową.",
      "Kąt pierwszego etapu wynosi jeden pełny obrót; skorzystaj z ω_0 = 0 i stałego ε.",
      "Wyznacz ω z Δφ = (ω/2)·t_1, a następnie T = 2π/ω. Dodaj do jednego obrotu liczbę obrotów w pozostałym czasie."
    ],
    "explain": "W pierwszym etapie średnia prędkość kątowa jest mniejsza od końcowej. W drugim stała prędkość kątowa pozwala liczyć obroty przez iloraz czasu i okresu."
  },
  {
    "id": "maj 2026 · 2.1",
    "plain": "Skonstruuj środek okręgu i zmierz promień w jednostkach kratki.",
    "skill": "Wykorzystuję geometrię stycznej do okręgu.",
    "hints": [
      "Prędkość w punkcie toru jest styczna.",
      "Poprowadź prostą prostopadłą do każdego wektora prędkości przez jego początek.",
      "Wyznacz przecięcie prostych i zmierz odległość od niego do początku jednego wektora; sprawdź drugim pomiarem."
    ],
    "explain": "Promień jest prostopadły do stycznej w punkcie styczności. Środek należy do obu prostych zawierających promienie."
  },
  {
    "id": "maj 2026 · 2.2",
    "plain": "Wybierz diagram pokazujący rzeczywiste siły i właściwą relację ich wartości w najniższym położeniu.",
    "skill": "Stosuję II zasadę dynamiki w kierunku radialnym.",
    "hints": [
      "Ustal położenie środka okręgu względem kulki.",
      "Zaznacz kierunki napięcia nici i grawitacji, niezależnie od kierunku prędkości.",
      "Zapisz F_Wr = mv²/l dla osi skierowanej ku środkowi i wybierz diagram zgodny ze znakiem tej wypadkowej."
    ],
    "explain": "W najniższym punkcie grawitacja i napięcie leżą na tej samej prostej i mają przeciwne zwroty. Radialna wypadkowa musi odpowiadać niezerowemu przyspieszeniu dośrodkowemu."
  },
  {
    "id": "maj 2026 · 2.3",
    "plain": "Wyznacz stosunek skrajnych wartości napięcia, korzystając ze stosunku szybkości i bilansu energii.",
    "skill": "Łączę energię mechaniczną z równaniem sił w pionowym ruchu po okręgu.",
    "hints": [
      "Ustal położenia odpowiadające skrajnym szybkościom i napięciom.",
      "Rozpisz równanie radialne na dole i na górze; różnica wysokości to średnica.",
      "Zapisz v_max² − v_min² = 4gl oraz v_max² = 3v_min². Podstaw wyrażone przez g i l kwadraty szybkości do obu równań napięcia i utwórz iloraz."
    ],
    "explain": "Energia mechaniczna wyznacza zależność szybkości od wysokości, a II zasada dynamiki – radialną wypadkową. Grawitacja ma inne składowe radialne na górze i na dole."
  },
  {
    "id": "czerwiec 2026 · 2.1",
    "plain": "Wyznacz graniczną wartość przyspieszenia podczas podnoszenia kulki.",
    "skill": "Analizuję graniczne napięcie linki w ruchu prostoliniowym.",
    "hints": [
      "Wybierz oś skierowaną w górę i narysuj siły.",
      "Napięcie i siła grawitacji mają przeciwne zwroty.",
      "Do równania F_n − mg = ma podstaw dopuszczalne napięcie i wyznacz a_max."
    ],
    "explain": "Napięcie nie jest wypadkową, gdy działa także grawitacja. Warunek zerwania dotyczy napięcia, a nie wartości wypadkowej."
  },
  {
    "id": "czerwiec 2026 · 2.2",
    "plain": "Wyprowadź wzór na największą dopuszczalną częstotliwość wahadła stożkowego.",
    "skill": "Łączę geometrię wahadła z radialną składową siły i częstotliwością.",
    "hints": [
      "Rozrysuj siły w przekroju pionowym i zaznacz promień poziomego okręgu.",
      "Zapisz F_n·sin θ = mω²r oraz r = l·sin θ dla niezerowego kąta.",
      "Podstaw r do równania radialnego, skróć niezerowy sin θ, użyj ω = 2πf i granicznego napięcia. Wyizoluj f."
    ],
    "explain": "Pozioma składowa napięcia odpowiada za przyspieszenie dośrodkowe, pionowa równoważy grawitację. Geometria wiąże promień z długością linki."
  }
]
};
```

### Wskazówki – temat 4

```javascript
const mechanics4Coaching = {
  cke: [
  {
    "id": "Informator 1 · 1.1",
    "plain": "Wybierz diagram zgodny z kierunkiem i zwrotem siły zmieniającej ruch.",
    "skill": "Konstruuję wektor zmiany pędu na podstawie dwóch prędkości.",
    "hints": [
      "Porównaj ruch przed i po krótkim działaniu siły.",
      "Przenieś oba wektory prędkości do wspólnego początku, zachowując ich zwroty i skalę.",
      "Skonstruuj v_l − v_k jako wektor od końca v_k do końca v_l; porównaj jego zwrot z diagramami."
    ],
    "explain": "Siła wypadkowa ma kierunek i zwrot zmiany pędu. Nie musi być skierowana wzdłuż toru przed działaniem siły ani po nim."
  },
  {
    "id": "Informator 1 · 1.2",
    "plain": "Oblicz wartość siły na podstawie przesunięć ciała i krótkiego czasu oddziaływania.",
    "skill": "Wyznaczam wartość siły z dwuwymiarowej zmiany pędu.",
    "hints": [
      "Odczytaj składowe przesunięć na prostych k i l.",
      "Przelicz je na prędkości, używając czasu między położeniami; oblicz różnice odpowiadających składowych.",
      "Oblicz √(Δv_x² + Δv_y²), pomnóż przez masę i podziel przez czas działania siły Δτ, nie czas między zdjęciami."
    ],
    "explain": "Pęd zmienia się wektorowo, a siła jest związana ze zmianą pędu w czasie. Oba czasy w treści mają różne znaczenie."
  },
  {
    "id": "Informator 2 · 2.1",
    "plain": "Wyznacz czas od podanej wysokości do pierwszego kontaktu z podłożem.",
    "skill": "Wyznaczam czas ruchu przy niezerowej prędkości początkowej.",
    "hints": [
      "Ustal zwrot prędkości początkowej i przyspieszenia.",
      "Wybierz oś skierowaną w dół od punktu startu i zapisz równanie położenia.",
      "Użyj h = v_0·t + g·t²/2; rozwiąż równanie kwadratowe i wybierz fizycznie dopuszczalny czas."
    ],
    "explain": "Prędkość początkowa i grawitacja zwiększają przemieszczenie w tym samym zwrocie. Ujemne rozwiązanie równania nie opisuje badanego przedziału lotu."
  },
  {
    "id": "Informator 2 · 2.2",
    "plain": "Wykaż podaną w poleceniu wartość szybkości przed uderzeniem za pomocą obliczeń.",
    "skill": "Korzystam z zachowania energii mechanicznej przed zderzeniem.",
    "hints": [
      "Wybierz poziom zerowej energii potencjalnej.",
      "Uwzględnij energię kinetyczną oraz potencjalną na początku i końcu swobodnego ruchu.",
      "Zapisz mv_0²/2 + mgh = mv_1²/2 i przekształć do v_1. Użyj danych, a wynik porównaj z poleceniem."
    ],
    "explain": "Przed kontaktem z podłożem grawitacja zamienia energię potencjalną w kinetyczną. Energia kinetyczna na początku lotu nie jest zerowa."
  },
  {
    "id": "Informator 2 · 2.3",
    "plain": "Wyznacz wartość siły reakcji podłoża, uwzględniając utratę energii i zmianę zwrotu ruchu.",
    "skill": "Łączę bilans energii podczas zderzenia z popędem sił.",
    "hints": [
      "Ustal, jaka część energii mechanicznej pozostaje po odbiciu.",
      "Przy tym samym poziomie odniesienia tuż przed i po zderzeniu oblicz v_2 z E_k,po/E_k,przed. Zapisz składowe prędkości ze znakami.",
      "Dla osi w górę użyj F_R − mg = m(v_2 + v_1)/Δt. Wyizoluj F_R i dopiero na końcu zaokrąglij."
    ],
    "explain": "Kulka zmienia zwrot, więc zmiana pędu nie jest różnicą samych szybkości. Reakcja podłoża i grawitacja razem dają popęd wypadkowy."
  },
  {
    "id": "styczeń 2026 · 2.1",
    "plain": "Narysuj parę sił wzajemnego oddziaływania w czasie kontaktu kul.",
    "skill": "Rozpoznaję pary sił z III zasady dynamiki.",
    "hints": [
      "Zaznacz dwa różne ciała jako miejsca przyłożenia sił.",
      "Ustal prostą łączącą środki kul i zwrot odpychania każdej z nich.",
      "Narysuj po jednym wektorze na każdej kuli, wzdłuż tej prostej, o tej samej długości i przeciwnych zwrotach."
    ],
    "explain": "III zasada dynamiki wiąże siły działające na różne ciała. Ich wartości są jednakowe niezależnie od mas kul."
  },
  {
    "id": "styczeń 2026 · 2.2",
    "plain": "Wyznacz iloraz mas kul z warunków zderzenia doskonale sprężystego.",
    "skill": "Rozwiązuję układ równań zachowania pędu i energii kinetycznej.",
    "hints": [
      "Ustal dodatni zwrot osi i prędkości każdej kuli przed i po zderzeniu.",
      "Zapisz dwa bilanse z uwzględnieniem przeciwnych zwrotów po zderzeniu.",
      "Z bilansu pędu wyznacz v_1/v_2 = (m_2 − m_1)/m_1; z bilansu energii otrzymasz jego kwadrat jako (m_1 + m_2)/m_1. Porównaj te równania i odrzuć niefizyczne masy."
    ],
    "explain": "Pęd jest wielkością wektorową, a energia kinetyczna skalarną. W sprężystym zderzeniu izolowanych ciał oba bilanse muszą być spełnione jednocześnie."
  },
  {
    "id": "Informator 3 · 3.1",
    "plain": "Wykaż podaną masę drugiego ciała z pomiarów diagramu.",
    "skill": "Stosuję zasadę zachowania pędu do składowych ruchu na płaszczyźnie.",
    "hints": [
      "Wybierz jednakowe odstępy czasu przed i po zderzeniu.",
      "Odczytaj składowe przesunięć obu ciał po zderzeniu; podziel je przez ten sam odstęp czasu.",
      "Użyj bilansu pędu w kierunku prostopadłym do początkowego ruchu A i wyznacz m_B. Możesz sprawdzić wynik z bilansu wzdłuż ruchu początkowego."
    ],
    "explain": "Początkowy pęd poprzeczny całego układu jest zerowy. W bilansie można używać wspólnych jednostek umownych prędkości, bo ich przelicznik się skraca."
  },
  {
    "id": "Informator 3 · 3.2",
    "plain": "Porównaj energię kinetyczną układu po zderzeniu i przed nim, a następnie uzasadnij klasyfikację.",
    "skill": "Rozpoznaję sprężystość zderzenia z bilansu energii kinetycznej.",
    "hints": [
      "Ustal, które ciała poruszały się przed zderzeniem i które po nim.",
      "Oblicz kwadraty szybkości jako sumy kwadratów składowych wyznaczonych z diagramu.",
      "Zsumuj m·v²/2 osobno przed i po zderzeniu; podziel energię po przez energię przed i porównaj z jednością."
    ],
    "explain": "W zderzeniu doskonale sprężystym całkowita energia kinetyczna układu jest zachowana. Wspólny przelicznik jednostek prędkości skraca się w ilorazie energii."
  }
]
};
```

### Wskazówki – temat 5

```javascript
const mechanics5Coaching = {
  cke: [
  {
    "id": "grudzień 2024 · 2.1",
    "plain": "Uzupełnij oba diagramy sił, zachowując skalę podanej siły wyporu.",
    "skill": "Łączę warunek równowagi z zależnością siły wyporu od zanurzonej objętości.",
    "hints": [
      "Sprawdź, jakie siły działają na każde nieruchome ciało.",
      "Porównaj zanurzone objętości obu ciał, pamiętając o równych wymiarach.",
      "Ustal F_g1 z równowagi C_1, wyznacz F_w2 z proporcji zanurzonych objętości i użyj równowagi C_2. Narysuj odpowiednie wektory."
    ],
    "explain": "Równowaga wymaga zerowej wypadkowej dla każdego ciała oddzielnie. Prawo Archimedesa wiąże siłę wyporu z wypartą objętością cieczy."
  },
  {
    "id": "grudzień 2024 · 2.2",
    "plain": "Wyznacz gęstość cieczy X z warunku pływania tego samego ciała w obu cieczach.",
    "skill": "Porównuję siły wyporu dla różnych cieczy przy tej samej masie ciała.",
    "hints": [
      "Zauważ, co pozostaje niezmienne po przeniesieniu ciała.",
      "Zapisz warunek równowagi w obu cieczach, używając odpowiednich ułamków objętości.",
      "Przyrównaj ρ_w·g·V_zan,w oraz ρ_X·g·V_zan,X; skróć wspólne czynniki i wyznacz ρ_X."
    ],
    "explain": "Siła grawitacji działająca na ciało nie zmienia się po przeniesieniu. Mniejsza wyparta objętość przy tej samej sile wymaga większej gęstości płynu."
  },
  {
    "id": "Informator 24 · 24.1",
    "plain": "Wybierz kierunek przekazywania ciepła podczas parowania oraz zachowanie ciśnienia pary nad cieczą w rurce.",
    "skill": "Rozróżniam przemianę fazową od równowagi pary nasyconej.",
    "hints": [
      "Oddziel otwartą powierzchnię cieczy od zamkniętej przestrzeni w rurce.",
      "Rozważ energię potrzebną do przejścia cząsteczek do fazy gazowej i warunki panujące nad słupem.",
      "Użyj informacji o stałej temperaturze i maksymalnym ciśnieniu pary. Oceń kierunek transferu ciepła potrzebnego do parowania."
    ],
    "explain": "Parowanie i skraplanie są procesami wymiany energii. W zamkniętej przestrzeni para nasycona może pozostawać w równowadze dynamicznej z cieczą."
  },
  {
    "id": "Informator 24 · 24.2",
    "plain": "Sprawdź, czy uwzględnienie ciśnienia pary zmienia wysokość słupa po wymaganym zaokrągleniu.",
    "skill": "Oceniam wpływ małego składnika na dokładność wyniku.",
    "hints": [
      "Sprowadź oba ciśnienia do tych samych jednostek.",
      "Zapisz wysokość z poprawką p_pary oraz bez niej; porównaj względną zmianę.",
      "Oblicz h = (p_at − p_pary)/(ρg) i h_0 = p_at/(ρg) z danych kolejnego podzadania, a następnie zaokrąglij obie do czterech cyfr znaczących."
    ],
    "explain": "Mały stosunek ciśnień oznacza małą względną zmianę wysokości. O tym, czy zmienia zaokrąglony wynik, rozstrzyga porównanie obu wartości przy zadanej dokładności."
  },
  {
    "id": "Informator 24 · 24.3",
    "plain": "Oblicz wysokość słupa rtęci i zaokrąglij wynik zgodnie z poleceniem.",
    "skill": "Stosuję równanie hydrostatyczne barometru i przeliczam jednostki.",
    "hints": [
      "Wybierz wspólny poziom w połączonej rtęci.",
      "Zapisz równowagę ciśnień, uwzględniając ciśnienie nad słupem, i przelicz hPa na Pa.",
      "Wyznacz h = (p_at − p_pary)/(ρg) albo zastosuj uzasadnione wcześniej pominięcie p_pary. Przelicz metry na milimetry i zaokrąglij."
    ],
    "explain": "Ciśnienie w połączonej cieczy na tym samym poziomie jest równe w stanie równowagi. Wysokość słupa zależy od różnicy ciśnień po obu stronach."
  }
]
};
```

### Korekty materiału CKE

Poniższe zmiany dotyczą treści przekazanego pliku, nie treści poleceń CKE. Zachowuję oznaczenia odpowiedzi P/F i wybory z klucza, z wyjątkiem wskazanej korekty liczbowej wartości oczekiwanej. Ocena rysunków opiera się na opisach i pomiarach zapisanych w pliku; nie mam oryginalnych diagramów do ponownego pomiaru.

| Identyfikator i element | Stare | Nowe |
| --- | --- | --- |
| czerwiec 2025 · 1.1, błąd 4 m | To wartość przemieszczenia, a nie droga. | To wartość **wektora** przemieszczenia; składowa Δx_C wynosi −4 m. Droga obejmuje także ruch przed zmianą zwrotu i po niej. |
| maj 2026 · 1.1, drugi wiersz P/F | Większa prędkość początkowa oznacza wyższe wzniesienie i dłuższy lot. | Przy tej samej wysokości początkowej h_0 i rzucie pionowo w górę większa v_0 oznacza dłuższy czas wznoszenia oraz dłuższy spadek z większej wysokości, a zatem dłuższy lot. |
| maj 2026 · 1.2, błąd 15,7 | W chwili 0,8 s ciało osiąga punkt najwyższy, a nie wraca na wysokość początkową. | Wartość 15,7 m/s odpowiadałaby przyjęciu czasu wznoszenia 1,6 s. Nie podwajaj czasu od startu do wierzchołka: to już cały czas wznoszenia. |
| maj 2026 · 1.3, rozwiązanie | h_max ≈ 4,905 m; wzniesienie ≈ 3,139 m. | Przyjmując odczytane czasy: h_max = 4,905 m; wzniesienie = 3,1392 m; h_0 = 1,7658 m ≈ 1,77 m. Dopuszczaj również 1,8 m (podany w pliku wynik klucza). |
| maj 2025 · 1.1, drugi wiersz P/F | Przez cały ruch przyspieszenie jest równe g. | Przez cały lot przyspieszenie ma wartość g i zwrot pionowo w dół; przy osi y w górę a_y = −g. |
| styczeń 2026 · 1.4, obecna wskazówka | Droga to pole pod wykresem prędkości. | Droga to pole geometryczne pod wykresem wartości prędkości. W tym zadaniu p_x jest cały czas dodatni, więc można użyć pola pod wykresem v_x(t). |
| czerwiec 2025 · 2.1, jednostka pola tarcia | 3 kratek | 3 kratki. |
| czerwiec 2025 · 2.1, rozwiązanie | F_t + F_r + F_g = 0 | Wektorowa suma F_t, F_r i F_g jest zerowa. Równość nie dotyczy sumy dodatnich wartości sił. Długości wynoszą odpowiednio 3 i 8 kratek dla F_t i F_r, zgodnie z pomiarami zapisanymi w materiale. |
| czerwiec 2025 · 2.2, wybór A3 | Waga mierzy siłę prostopadłą do swojej powierzchni. Na równi jest to mg cos α. | Reakcja wagi na nieruchomy klocek wynosi mg·cos α. Na mocy III zasady dynamiki siła nacisku klocka na wagę ma tę samą wartość. Wskazanie wagi to nacisk podzielony przez g, a nie bezpośrednio masa. |
| czerwiec 2025 · 2.3, objaśnienie drugiego P/F | sin α rośnie wraz z α, więc siła tarcia rośnie. | Dopóki klocek nie ślizga się i 0 ≤ α < 90°, tarcie statyczne ma wartość mg·sin α, która rośnie z α. Po przekroczeniu granicy tarcia statycznego założenie o spoczynku przestaje obowiązywać. |
| grudzień 2024 · 1.3, błąd 15 | Ruch jednostajny trwa 52 s, a nie 60 s. | Wynik 15 obrotów otrzymuje się, traktując cały czas 60 s jako ruch z końcowym okresem 4 s. Pierwsze 8 s to odrębny etap ze zmienną szybkością kątową. |
| grudzień 2024 · 1.3, błąd 7,5 | Przyjęto okres 8 s przez cały czas. | Jeden obrót w pierwszych 8 s nie wyznacza okresu późniejszego ruchu jednostajnego. Średnia prędkość kątowa podczas rozpędzania jest połową prędkości końcowej. |
| maj 2026 · 2.2, obecna wskazówka | Siła wypadkowa w ruchu po okręgu jest skierowana do środka. | W ruchu jednostajnym po okręgu cała wypadkowa jest radialna. W ruchu niejednostajnym jej składowa radialna jest skierowana do środka. W najniższym punkcie tego toru składowa styczna grawitacji jest zerowa. |
| maj 2026 · 2.3, błąd 3 | W najniższym punkcie F_n dodatkowo równoważy siłę grawitacji, a w najwyższym siła grawitacji pomaga ją zastąpić. | Stosunek kwadratów szybkości jest stosunkiem wartości przyspieszeń dośrodkowych. Napięcie nie jest samo wypadkową: na dole od napięcia odejmuje się mg, a na górze dodaje się mg. |
| maj 2026 · 2.3, uzasadnienie ekstremów | Największa siła reakcji nici występuje w najniższym punkcie, najmniejsza – w najwyższym. | Przy kącie θ od pionu w dół F_n = mv²/l + mg·cos θ. Energia mechaniczna daje v² = v_dół² − 2gl·(1 − cos θ). Zatem F_n = m·v_dół²/l − 2mg + 3mg·cos θ, co dowodzi, że skrajne wartości napięcia występują na dole i górze, o ile nić pozostaje napięta. |
| czerwiec 2026 · 2.2, rozwiązanie | Po skróceniu sin θ otrzymujemy F_n = mω²l. | Skrócenie wymaga θ > 0, czyli niezerowego promienia toru. Przy granicznym napięciu 2mg równowaga pionowa daje cos θ = 1/2, zatem taki ruch rzeczywiście jest możliwy. Wzór na f_max pozostaje bez zmian. |
| Informator 1 · 1.2, błąd 34,8 N | Odjęto wartości prędkości (5,39 − 4). | Odjęcie samych szybkości daje około 34,6 N (34,75 N, gdy przedwcześnie zaokrągli się szybkość do 5,39 m/s). Odejmuje się wektory, nie ich wartości. Akceptuj warianty błędu 34,6 i 34,8 jako ten sam mechanizm. |
| Informator 2 · 2.3, rozwiązanie i pole końcowe | ≈ 630 N + 2,45 N ≈ 633 N; pole 633 N. | v_1 = 6,7495185 m/s, v_2 = 5,8452545 m/s. F_R = 0,250·(v_1 + v_2)/0,00500 + 0,250·9,81 = 632,1911 N ≈ 632 N. Przy dopuszczonym v_1 = 6,75 m/s otrzymuje się 632,2361 N. Ustaw wartość centralną 632,2 N i tolerancję obejmującą 632–633 N, jeśli 633 N ma pozostać akceptowanym zaokrągleniem z klucza. Nie odrzucaj poprawnego wyniku 632 N. |
| Informator 2 · 2.3, błędy 340, 630, 47,5 N | Wartości podane bez uwzględnienia różnic zaokrągleń. | Zatrzymanie bez odbicia daje około 340 N. Pominięcie grawitacji daje około 630 N; jest to blisko poprawnego wyniku, dlatego zamiast sztywnego odrzucenia wymagaj sprawdzenia równania sił. Odjęcie szybkości daje około 45,2 N bez grawitacji albo 47,7 N z grawitacją; obsłuż oba błędy. |
| styczeń 2026 · 2.2, rozwiązanie | m_2² = 3m_1m_2, więc m_2/m_1 = 3. | m_2(m_2 − 3m_1) = 0. Ponieważ m_2 > 0, odrzucamy rozwiązanie zerowe i otrzymujemy m_2/m_1 = 3. |
| Informator 3 · 3.2, rozwiązanie | W jednostkach umownych E_k przed ≈ 34,2, E_k po ≈ 25,35. | Jeżeli jednostka umowna prędkości odpowiada k m/s, energie wynoszą 34,225·k² J i 25,35·k² J. W ilorazie k² się skraca: 25,35/34,225 ≈ 0,7407. Nie przedstawiaj wartości energii w dżulach bez znajomości skali diagramu i odstępu czasu. |
| Informator 24 · 24.1, pierwsze objaśnienie | Parowanie wymaga dostarczenia ciepła przemiany fazowej. | W ustalonych warunkach, przy niezmiennej temperaturze i bez innego dopływu energii, parująca rtęć pobiera ciepło z otoczenia. Przy braku takiego dopływu parowanie może powodować ochładzanie cieczy. |
| Informator 24 · 24.2, rozwiązanie | Poprawka dotyczy szóstej lub siódmej cyfry znaczącej. | Względna różnica wysokości wynosi 0,16/101 300 ≈ 1,58·10⁻⁶. Na podstawie danych wiązki h bez poprawki ≈ 762,314139 mm, z poprawką ≈ 762,312935 mm. Obie wartości do czterech cyfr znaczących dają 762,3 mm. Samo porównanie rzędów wielkości nie dowodzi ogólnie identycznego zaokrąglenia w pobliżu progu zaokrąglania. |
| Informator 24 · 24.3, obecna wskazówka | Prawo Pascala: na tym samym poziomie jednorodnej cieczy ciśnienie jest jednakowe. | Z równowagi hydrostatycznej wynika, że w połączonej nieruchomej cieczy o tej samej gęstości ciśnienie na tym samym poziomie jest jednakowe. Prawo Pascala opisuje przekazywanie przyrostu ciśnienia w zamkniętym płynie. |

Pozostałe wyniki i przypisania odpowiedzi w obrębie danych z pliku są rachunkowo spójne. Uwaga metadanych: w kilku podzadaniach o rzutach (np. maj 2026 · 1.1–1.3) kod II.16 odnosi się w PP do zderzeń, nie kinematyki rzutu; właściwe są przede wszystkim II.3–II.7, a przy uzasadnieniu z II zasady także II.13. W zadaniach o równi warto dodać II.23, a w zadaniach o tarciu II.17. Nie zmieniam automatycznie pozostałych kodów źródłowych bez porównania z oryginalną kartą CKE.

# D. Wiązki fizLOGOS

Każdy obiekt zawiera jedną wiązkę. `fields` przechowuje pola liczbowe, `expected` – wartość oczekiwaną (liczba JavaScript z kropką dziesiętną), `alternatives` – wartości typowych błędów i odpowiadające im informacje zwrotne. `tolerance` to bezwzględna tolerancja liczbowego sprawdzania; dla wyniku żądanego z podanym zaokrągleniem powinna współpracować z regułą prezentacji wyniku. Pola wielowartościowe należy oceniać oddzielnie. Nie znam właściwego schematu obiektów zadań w kodzie portalu; plik źródłowy jest Markdownem, a wzór JS dotyczy coachingu. Poniższe obiekty zachowują jego konwencję `label`, `unit`, `expected`, `alternatives`, lecz wymagają mapowania do faktycznego modelu zadań. Opis rysunku jest ciągiem tekstowym zawierającym blok `:::rysunek`.

## Wiązka M01

```javascript
const M01 = {
  id: "M01",
  title: "Wózek pomiarowy i wyrzutnia",
  intro: "W pracowni badano ruch wózka po prostej oraz ruch małej kulki w komorze próżniowej. Wózek porusza się zgodnie z wykresem v_x(t). Osobne próby kulki rozpoczynają się z wysokości 4,905 m nad poziomą podłogą: w pierwszej kulkę wyrzucono poziomo z szybkością 6 m/s, w drugiej pionowo w górę z szybkością 4,905 m/s. g = 9,81 m/s². Ciała traktujemy jako punkty materialne, pomijamy opory. Wszystkie dane w modelu są dokładne.",
  figure: `:::rysunek m01
Panel A: wykres v_x [m/s] od t [s]. Oś t od 0 do 4, krok 1 s; oś v_x od −3 do 3, krok 1 m/s. Łamana (0; −2)–(2; 2)–(4; 2); przecięcie osi czasu (1; 0). Nie zaznaczaj pól pod wykresem.
Panel B: osie x [m] w prawo, y [m] w górę; podłoga y = 0, punkt startu (0; 4,905), strzałka v_0x = 6 m/s poziomo w prawo. Tor nie jest dorysowany. Panel C: ten sam punkt startu i strzałka v_0y = 4,905 m/s w górę. Bez zaznaczania punktów końcowych.
:::`,
  subtasks: [
    {
      id: "M01.1", title: "Droga i przemieszczenie wózka",
      prompt: "Z wykresu wyznacz składową przyspieszenia w pierwszych dwóch sekundach, drogę w ciągu czterech sekund i składową przemieszczenia w tym czasie. Uzasadnij rozbieżność drogi i przemieszczenia.",
      fields: [
        {label:"a_x",unit:"m/s²",expected:2,tolerance:0.01,alternatives:{1:"Uwzględnij także ujemną prędkość początkową."}},
        {label:"s",unit:"m",expected:6,tolerance:0.01,alternatives:{4:"To przemieszczenie. Ujemny fragment prędkości też daje dodatnią drogę."}},
        {label:"Δx",unit:"m",expected:4,tolerance:0.01,alternatives:{6:"To suma pól bez uwzględnienia znaków, czyli droga."}}
      ],
      solution: "a_x = (2 − (−2))/2 = 2 m/s². Pierwszy trójkąt ma pole −1 m, drugi +1 m, prostokąt +4 m. Δx = −1 + 1 + 4 = 4 m, s = 1 + 1 + 4 = 6 m.",
      hint: "Nachylenie wykresu określa przyspieszenie. Przy liczeniu drogi użyj pól geometrycznych, a przy przemieszczeniu – algebraicznych.",
      pp: ["I.7","II.2","II.3","II.5","II.6"]
    },
    {
      id: "M01.2", title: "Czas i zasięg rzutu poziomego",
      prompt: "Oblicz czas lotu i poziomą odległość od wyrzutni do miejsca uderzenia w podłogę.",
      fields: [
        {label:"t",unit:"s",expected:1,tolerance:0.005,alternatives:{0.5:"To h/g bez pierwiastka i właściwego współczynnika. Użyj równania spadku od spoczynku w pionie.",0.707:"W równaniu drogi spadku występuje czynnik 1/2."}},
        {label:"zasięg",unit:"m",expected:6,tolerance:0.01,alternatives:{3:"Zasięg oblicza się dla całego czasu lotu; sprawdź czas."}}
      ],
      solution: "4,905 = 9,81·t²/2, więc t = 1 s. v_x jest stałe: x − x_0 = 6·1 = 6 m.",
      hint: "Czas wyznacza ruch pionowy. W poziomie kulka porusza się ruchem jednostajnym.",
      pp: ["II.3","II.4","II.7"]
    },
    {
      id: "M01.3", title: "Wznoszenie w rzucie pionowym",
      prompt: "W drugiej próbie oblicz czas od wyrzucenia do najwyższego punktu oraz wysokość maksymalną nad podłogą. Wysokość podaj do 0,001 m.",
      fields: [
        {label:"t_w",unit:"s",expected:0.5,tolerance:0.005,alternatives:{1:"To czas powrotu do wysokości początkowej, a nie czas wznoszenia."}},
        {label:"h_max",unit:"m",expected:6.131,tolerance:0.001,alternatives:{1.226:"To przyrost wysokości, nie wysokość nad podłogą.",4.905:"To wysokość początkowa; uwzględnij wzniesienie."}}
      ],
      solution: "0 = 4,905 − 9,81·t_w, więc t_w = 0,5 s. Δy = 4,905·0,5 − 9,81·0,5²/2 = 1,22625 m. h_max = 4,905 + 1,22625 = 6,13125 m ≈ 6,131 m.",
      hint: "W najwyższym punkcie składowa pionowa prędkości znika, a wysokość jest sumą wysokości startu i wzniesienia.",
      pp: ["II.3","II.4","II.6"]
    }
  ],
  transfer: "Wiązki CKE wykorzystują równania i wykresy położenia oraz porównują rzuty, a ta wiązka ćwiczy te same związki na wykresie prędkości i dwóch niezależnych próbach wyrzutni."
};
```

## Wiązka M02

```javascript
const M02 = {
  id: "M02",
  title: "Ruch wózka po torze i równi",
  intro: "Wózek o masie 2 kg porusza się po prostym poziomym torze. W pierwszej próbie rejestrowano pęd według wykresu. W czasie od 3 s do 5 s działają wzdłuż osi x dwie siły: F_1 = 6 N w dodatnim zwrocie osi oraz F_2 w przeciwnym zwrocie. Inne siły równoważą się. W drugiej próbie wózek unieruchomiono hamulcem blokującym koła na nieruchomej równi. Dla tej równi sin α = 0,6 i cos α = 0,8. Współczynniki tarcia suchego zablokowanych kół: μ_s = 0,8, μ_k = 0,25. Nie działają dodatkowe siły poza grawitacją, reakcją i tarciem. g = 9,81 m/s².",
  figure: `:::rysunek m02
Panel A: wykres p_x [kg·m/s] względem t [s], zakres t 0–5 co 1 s, p_x 0–20 co 4 kg·m/s. Łamana (0; 4)–(3; 16)–(5; 8). Zaznacz chwile 3 s i 5 s.
Panel B: równia od (0; 0) do (4; 3) m, wózek o zablokowanych kołach w połowie odcinka. Zaznacz α, osie pomocnicze x' skierowaną w dół równi i y' prostopadle od równi. Nie rysuj sił; uczeń konstruuje własny diagram.
:::`,
  subtasks: [
    {
      id:"M02.1",title:"Zmiana pędu i wypadkowa sił",
      prompt:"Wyznacz wartość przyspieszenia w pierwszych trzech sekundach i wartość F_2 w ostatnich dwóch sekundach. Podaj składową wypadkowej w drugim przedziale.",
      fields:[
        {label:"a",unit:"m/s²",expected:2,tolerance:0.01,alternatives:{4:"To wartość nachylenia wykresu pędu, czyli siła wypadkowa w niutonach."}},
        {label:"F_Wx",unit:"N",expected:-4,tolerance:0.01,alternatives:{4:"Pęd maleje, więc składowa wypadkowej jest ujemna."}},
        {label:"F_2",unit:"N",expected:10,tolerance:0.01,alternatives:{2:"Wypadkowa jest skierowana przeciwnie do F_1; uwzględnij znak przy dodawaniu sił."}}
      ],
      solution:"F_W1,x = (16 − 4)/3 = 4 N, a = 4/2 = 2 m/s². F_W2,x = (8 − 16)/2 = −4 N. F_1 − F_2 = −4 N, więc F_2 = 10 N.",
      hint:"Nachylenie wykresu pędu daje składową siły wypadkowej; rozpisz równanie sił wzdłuż osi.",
      pp:["I.7","II.6","II.13","II.14"]
    },
    {
      id:"M02.2",title:"Droga z wykresu pędu",
      prompt:"Wyznacz drogę wózka od 0 s do 5 s.",
      fields:[{label:"s",unit:"m",expected:27,tolerance:0.01,alternatives:{54:"To pole pod wykresem pędu; podziel je przez masę.",15:"Uwzględnij także odcinek od 3 do 5 s.",12:"Uwzględnij także pierwszy przedział czasu."}}],
      solution:"Składowa pędu pozostaje dodatnia. Pole pod p_x(t) = (4 + 16)·3/2 + (16 + 8)·2/2 = 54 kg·m. s = 54 kg·m / 2 kg = 27 m.",
      hint:"Związek p_x = mv_x pozwala przeliczyć wykres pędu na wykres prędkości.",
      pp:["I.7","II.5","II.6","II.14"]
    },
    {
      id:"M02.3",title:"Równowaga i graniczne tarcie na równi",
      prompt:"Oblicz wartość reakcji równi, wartość tarcia statycznego potrzebną do utrzymania wózka oraz maksymalne tarcie statyczne. Podaj wyniki do 0,01 N. Rozstrzygnij, czy wózek może pozostać w spoczynku. Narysuj diagram sił.",
      fields:[
        {label:"F_r",unit:"N",expected:15.70,tolerance:0.01,alternatives:{19.62:"To wartość siły grawitacji; reakcja odpowiada jej składowej normalnej."}},
        {label:"F_ts",unit:"N",expected:11.77,tolerance:0.01,alternatives:{12.56:"To graniczne tarcie, a nie wartość konieczna do równowagi."}},
        {label:"F_ts,max",unit:"N",expected:12.56,tolerance:0.01,alternatives:{3.92:"Użyto współczynnika tarcia kinetycznego zamiast statycznego."}}
      ],
      solution:"F_g = 2·9,81 = 19,62 N. F_r = 19,62·0,8 = 15,696 N. Do spoczynku potrzeba F_ts = 19,62·0,6 = 11,772 N w górę równi. F_ts,max = 0,8·15,696 = 12,5568 N. Ponieważ potrzebne tarcie nie przekracza granicy, spoczynek jest możliwy. Na diagramie F_g pionowo w dół, F_r prostopadle od równi, F_ts w górę równi.",
      hint:"Rozłóż grawitację na dwie składowe. Następnie osobno sprawdź granicę tarcia statycznego.",
      pp:["I.6","II.12","II.13","II.17","II.23"]
    }
  ],
  transfer:"Wiązki CKE łączą wykres pędu z siłami oraz rozkładem siły grawitacji, a próby z wózkiem dodatkowo wymagają sprawdzenia, czy tarcie statyczne rzeczywiście wystarczy do utrzymania równowagi."
};
```

## Wiązka M03

```javascript
const M03 = {
  id:"M03",
  title:"Tarcza obrotowa i ruch kulki na nici",
  intro:"W trzech doświadczeniach badano ruch po okręgu. Tarcza o promieniu 0,5 m startuje ze spoczynku; przez 4 s jej przyspieszenie kątowe wynosi π/2 rad/s², potem przez 3 s obraca się jednostajnie. W drugim doświadczeniu kulka o masie 0,5 kg porusza się po pionowym okręgu na lekkiej nici długości 1 m, a w najwyższym punkcie v_góra² = 3gl. W trzecim doświadczeniu kulka o masie 0,625 kg wisi na lekkiej lince długości 0,981 m o dopuszczalnym napięciu 9,81 N. Badamy ruch wahadła stożkowego oraz podnoszenie tej kulki. Przyjmij g = 9,81 m/s², pomiń opory. Nici są nierozciągliwe.",
  figure:`:::rysunek m03
Panel A: tarcza, widok z góry; O(0; 0), R = 0,5 m, P(0,5; 0), strzałka zwrotu obrotu przeciwnie do wskazówek zegara. Obok osie ω [rad/s] oraz t [s], bez wykresu; t od 0 do 7 co 1 s, ω od 0 do 7 co 1 rad/s.
Panel B: pionowy okrąg r = 1 m o środku O(0; 0), punkty D(0; −1) i G(0; 1); podpisz dolne i górne położenie, bez wektorów sił. Osie x [m] i y [m].
Panel C: przekrój pionowy wahadła stożkowego, punkt P(0; 0), nić PK długości 0,981 m, K po prawej i poniżej P; dla poglądowego położenia θ = 45° współrzędne K ≈ (0,694; −0,694) m, O(0; −0,694). Zaznacz θ między pionem w dół a nicią, r = OK; kąt na rysunku umowny, nie jest wartością graniczną.
:::`,
  subtasks:[
    {
      id:"M03.1",title:"Kinematyka tarczy",
      prompt:"Oblicz liczbę obrotów tarczy w ciągu 7 s oraz wartość przyspieszenia dośrodkowego i stycznego punktu na brzegu w chwili 2 s. Przyspieszenia podaj do 0,01 m/s². Narysuj oba wektory przyspieszenia w punkcie P, a następnie ich sumę.",
      fields:[
        {label:"liczba obrotów",unit:"",expected:5,tolerance:0.005,alternatives:{7:"Cały czas potraktowano jak ruch z końcową prędkością kątową."}},
        {label:"a_r",unit:"m/s²",expected:4.93,tolerance:0.01,alternatives:{1.57:"To szybkość punktu na brzegu, a nie przyspieszenie dośrodkowe."}},
        {label:"a_s",unit:"m/s²",expected:0.79,tolerance:0.01,alternatives:{1.57:"To wartość przyspieszenia kątowego; pomnóż ją przez promień."}}
      ],
      solution:"Po 4 s ω = (π/2)·4 = 2π rad/s, a Δφ_1 = (π/2)·4²/2 = 4π rad (2 obroty). Przez 3 s ruchu jednostajnego Δφ_2 = 6π rad (3 obroty). Razem 5. W chwili 2 s ω = π rad/s; a_r = π²·0,5 ≈ 4,9348 m/s², a_s = (π/2)·0,5 ≈ 0,7854 m/s². W P a_r w lewo ku O, a_s w górę zgodnie z ruchem; a jest przekątną równoległoboku.",
      hint:"Wyznacz kąt obrotu osobno dla obu etapów. W chwili 2 s użyj chwilowej ω, a nie końcowej wartości po 4 s.",
      pp:["I.5","I.6","II.8","II.9","II.11","III.2","III.4"]
    },
    {
      id:"M03.2",title:"Napięcie nici w pionowym okręgu",
      prompt:"Oblicz iloraz kwadratów szybkości w najniższym i najwyższym punkcie oraz iloraz wartości napięcia nici w tych punktach. Pierwszy wynik podaj do 0,001.",
      fields:[
        {label:"v_dół²/v_góra²",unit:"",expected:2.333,tolerance:0.001,alternatives:{1.333:"To przyrost kwadratu szybkości podzielony przez jego wartość na górze. Uwzględnij wartość początkową."}},
        {label:"F_n,dół/F_n,góra",unit:"",expected:4,tolerance:0.01,alternatives:{2.333:"Stosunek napięć nie jest równy stosunkowi kwadratów szybkości; działa także grawitacja.",2:"Sprawdź znak grawitacji w równaniu na górze."}}
      ],
      solution:"Różnica wysokości = 2l, więc v_dół² = v_góra² + 4gl = 7gl. Stosunek kwadratów szybkości wynosi 7/3 ≈ 2,333. Na dole F_n,dół − mg = 7mg, czyli F_n,dół = 8mg. Na górze F_n,góra + mg = 3mg, czyli F_n,góra = 2mg. Napięcie pozostaje dodatnie; iloraz wynosi 4.",
      hint:"Zastosuj zachowanie energii między skrajnymi położeniami, następnie zapisz oddzielne równania radialne.",
      pp:["II.9","II.11","II.13","II.20"]
    },
    {
      id:"M03.3",title:"Graniczne napięcie linki",
      prompt:"Oblicz największe przyspieszenie kulki podczas pionowego podnoszenia w górę, a w doświadczeniu z wahadłem stożkowym – największą prędkość kątową i odpowiadającą jej częstotliwość. Przyspieszenie i częstotliwość podaj do 0,001 jednostki.",
      fields:[
        {label:"a_max",unit:"m/s²",expected:5.886,tolerance:0.001,alternatives:{15.696:"To iloraz dopuszczalnego napięcia i masy. Odejmij przyspieszenie g wynikające z grawitacji."}},
        {label:"ω_max",unit:"rad/s",expected:4,tolerance:0.005,alternatives:{16:"Otrzymano kwadrat prędkości kątowej; wyciągnij pierwiastek."}},
        {label:"f_max",unit:"Hz",expected:0.637,tolerance:0.001,alternatives:{4:"To prędkość kątowa w rad/s, a nie częstotliwość w Hz."}}
      ],
      solution:"Podnoszenie: a_max = 9,81/0,625 − 9,81 = 5,886 m/s². Wahadło: F_n sin θ = mω²l sin θ. Dla θ > 0, ω² = F_n/(ml) = 9,81/(0,625·0,981) = 16 s⁻². Stąd ω_max = 4 rad/s, f_max = 4/(2π) ≈ 0,637 Hz. Równowaga pionowa daje cos θ = mg/F_n = 0,625, a więc rozwiązanie jest wykonalne.",
      hint:"Porównaj rolę całego napięcia przy podnoszeniu z rolą jego składowej poziomej przy ruchu po okręgu.",
      pp:["II.8","II.9","II.10","II.12","II.13"]
    }
  ],
  transfer:"Wiązki CKE sprawdzają kinematykę obrotu i napięcie nici, a zestaw autorski zachowuje te rodzaje analiz, zmieniając warunki obrotu, stosunek energii i dopuszczalne napięcie."
};
```

## Wiązka M04

```javascript
const M04 = {
  id:"M04",
  title:"Impuls siły, zderzenie wózków i odbicie kulki",
  intro:"Na poziomym stole bez oporów badano ruch wózków oraz w osobnym doświadczeniu odbicie metalowej kulki. W próbie 1 wózek o masie 2 kg miał przed działaniem stałej siły prędkość [1; 1] m/s, a po 0,5 s prędkość [4; 5] m/s. Siły pionowe równoważą się. W próbie 2 wózek A o masie 2 kg i prędkości [5; 0] m/s zderza się z nieruchomym wózkiem B. Po zderzeniu prędkości to v_A = [1; −2] m/s i v_B = [2; 1] m/s. W próbie 3 kulkę o masie 0,5 kg rzucono pionowo w dół z wysokości 5,095 m z szybkością 0,19 m/s. W czasie odbicia trwającego 0,1 s straciła 36% energii mechanicznej; przyjmij ten sam poziom wysokości bezpośrednio przed i po kontakcie, średnią siłę reakcji podłoża w czasie kontaktu, g = 9,81 m/s². Pomijamy opory i obrót ciał.",
  figure:`:::rysunek m04
Panel A: diagram wektorów prędkości, osie v_x i v_y [m/s], wspólny początek (0; 0), strzałki do (1; 1) i (4; 5); zakres osi −1 do 6, skala 1 m/s na kratkę. Nie rysuj różnicy wektorów.
Panel B: układ x, y (kierunki przestrzenne umowne), wózek A przed zderzeniem z wektorem prędkości (5; 0), wózek B nieruchomy; w drugim panelu po zderzeniu strzałki (1; −2) i (2; 1). Skala wektorów 1 cm = 1 m/s. Pokaż oba wózki jako punkty z podpisami A, B; nie zaznaczaj wypadkowych pędów.
Panel C: podłoga y = 0, start kulki y = 5,095 m, strzałka v_0 w dół. Obok schemat dwóch stanów bezpośrednio przy podłodze, strzałka v_1 w dół i v_2 w górę o długościach umownych. Zaznacz czas kontaktu Δt = 0,1 s.
:::`,
  subtasks:[
    {
      id:"M04.1",title:"Składowe i wartość siły wypadkowej",
      prompt:"Wyznacz składowe siły wypadkowej i jej wartość podczas pierwszej próby.",
      fields:[
        {label:"F_Wx",unit:"N",expected:12,tolerance:0.01,alternatives:{16:"Użyto końcowej składowej prędkości zamiast jej zmiany."}},
        {label:"F_Wy",unit:"N",expected:16,tolerance:0.01,alternatives:{20:"Użyto końcowej składowej prędkości zamiast jej zmiany."}},
        {label:"F_W",unit:"N",expected:20,tolerance:0.01,alternatives:{28:"Dodano wartości prostopadłych składowych; użyj twierdzenia Pitagorasa."}}
      ],
      solution:"Δv = [3; 4] m/s. Δp = 2·[3; 4] = [6; 8] kg·m/s. F_W = Δp/0,5 = [12; 16] N. Wartość F_W = √(12² + 16²) = 20 N.",
      hint:"Odejmij wektory składowa po składowej; dopiero na końcu oblicz wartość siły.",
      pp:["I.5","II.3","II.12","II.13","II.14"]
    },
    {
      id:"M04.2",title:"Bilans pędu i energii w zderzeniu płaskim",
      prompt:"Wyznacz masę wózka B z bilansu pędu i sprawdź ją w obu kierunkach. Podaj iloraz energii kinetycznej układu po zderzeniu i przed nim oraz określ rodzaj zderzenia.",
      fields:[
        {label:"m_B",unit:"kg",expected:4,tolerance:0.01,alternatives:{2:"Masy obu wózków nie muszą być jednakowe. Wykorzystaj obie składowe pędu."}},
        {label:"E_k,po/E_k,przed",unit:"",expected:0.6,tolerance:0.005,alternatives:{0.4:"To część energii utraconej, a nie część zachowanej.",1:"Zachowanie pędu nie oznacza zachowania energii kinetycznej."}}
      ],
      solution:"Wzdłuż x: 2·5 = 2·1 + 2m_B, więc m_B = 4 kg. Wzdłuż y: 0 = 2·(−2) + 4·1, bilans spełniony. E_k,przed = 2·5²/2 = 25 J. E_k,po = 2·(1² + (−2)²)/2 + 4·(2² + 1²)/2 = 5 + 10 = 15 J. Iloraz 15/25 = 0,6. Zderzenie niesprężyste, ale nie doskonale niesprężyste, ponieważ wózki nie poruszają się razem.",
      hint:"Zachowaj pęd niezależnie wzdłuż każdej osi. Energie oblicz z kwadratów wartości prędkości.",
      pp:["I.7","II.15","II.16","II.20"]
    },
    {
      id:"M04.3",title:"Lot i reakcja podłoża podczas odbicia",
      prompt:"Oblicz czas lotu do podłoża, szybkość przed uderzeniem, szybkość tuż po odbiciu i wartość średniej siły reakcji podłoża. Siłę podaj do 0,01 N.",
      fields:[
        {label:"t_lotu",unit:"s",expected:1,tolerance:0.002,alternatives:{}},
        {label:"v_1",unit:"m/s",expected:10,tolerance:0.005,alternatives:{}},
        {label:"v_2",unit:"m/s",expected:8,tolerance:0.005,alternatives:{6.4:"Energia kinetyczna jest proporcjonalna do kwadratu szybkości, nie do szybkości."}},
        {label:"F_R",unit:"N",expected:94.91,tolerance:0.01,alternatives:{90:"To wartość siły wypadkowej; uwzględnij także grawitację.",14.91:"Odjęto szybkości, chociaż prędkości mają przeciwne zwroty."}}
      ],
      solution:"5,095 = 0,19t + 4,905t². Dodatni pierwiastek to t = 1 s. v_1 = 0,19 + 9,81·1 = 10 m/s; także v_1² = 0,19² + 2·9,81·5,095 = 100. v_2 = √0,64·10 = 8 m/s. Przy osi w górę Δv_y = 8 − (−10) = 18 m/s. F_R − mg = 0,5·18/0,1 = 90 N; F_R = 90 + 4,905 = 94,905 N ≈ 94,91 N.",
      hint:"Rozdziel swobodny lot od kontaktu z podłożem. W czasie kontaktu uwzględnij zmianę zwrotu i obie siły.",
      pp:["II.3","II.4","II.13","II.14","II.20"]
    }
  ],
  transfer:"Zadania CKE i fizLOGOS wymagają wektorowego bilansu pędu, porównania energii oraz rozróżnienia siły reakcji od wypadkowej, lecz wiązka autorska używa nowych układów prędkości i parametrów odbicia."
};
```

## Wiązka M05

```javascript
const M05 = {
  id:"M05",
  title:"Pomiary hydrostatyczne i barometr",
  intro:"Badano trzy układy cieczy w spoczynku. Pływak o masie 1,2 kg i objętości 2 dm³ pływa swobodnie w wodzie o gęstości 1000 kg/m³, a następnie w cieczy X wypiera 1,5 dm³ tej cieczy. W drugim układzie dwa tłoki prasy hydraulicznej znajdują się na tym samym poziomie; pola tłoków wynoszą 5 cm² i 30 cm². Przyłożono do małego tłoka dodatkową siłę 15 N. W trzecim układzie barometr zawiera modelową ciecz o gęstości 10 000 kg/m³. Ciśnienie atmosferyczne wynosi 98 150 Pa, a ciśnienie pary nasyconej w rurce 50 Pa. Przyjmij g = 9,81 m/s². Pomiń wypór powietrza, masę tłoków, tarcie, kapilarność i ściśliwość cieczy; temperatura jest stała.",
  figure:`:::rysunek m05
Panel A: pływak w formie prostopadłościanu o polu podstawy 0,01 m² i wysokości 0,2 m (V = 0,002 m³), przekrój w dwóch naczyniach. Podaj wymiar całkowity; linie powierzchni cieczy schematyczne (bez skali zanurzenia). Przy cieczy X podpis „V_zan = 1,5 dm³”.
Panel B: dwa cylindry połączone przewodem, tłoki na tej samej wysokości, oznaczenia S_1 = 5 cm² i S_2 = 30 cm², strzałka dodatkowej siły F_1 = 15 N w dół na tłok mały; nie zaznaczaj wartości F_2.
Panel C: barometr, rurka o górnym końcu zamkniętym i dolnym otwartym pod powierzchnią cieczy. Poziom swobodnej powierzchni zbiornika oznacz y = 0, poziom w rurce y = h (bez skali liczbowej). Pionowa strzałka dwukierunkowa h, nad słupem p_pary = 50 Pa, nad zbiornikiem p_at = 98 150 Pa. Pozioma linia pomocnicza y = 0.
:::`,
  subtasks:[
    {
      id:"M05.1",title:"Zanurzenie i gęstość cieczy",
      prompt:"Wyznacz objętość części pływaka zanurzonej w wodzie, gęstość cieczy X oraz wartość siły wyporu działającej na pływak podczas swobodnego pływania. Siłę podaj do 0,001 N.",
      fields:[
        {label:"V_zan,w",unit:"dm³",expected:1.2,tolerance:0.005,alternatives:{2:"To objętość całkowita pływaka, nie objętość zanurzona."}},
        {label:"ρ_X",unit:"kg/m³",expected:800,tolerance:0.5,alternatives:{1250:"Odwrócono stosunek wypieranych objętości. Pływak wypiera więcej cieczy X niż wody."}},
        {label:"F_w",unit:"N",expected:11.772,tolerance:0.001,alternatives:{19.62:"To wypór przy pełnym zanurzeniu w wodzie. Pływak pływa swobodnie."}}
      ],
      solution:"F_w = mg. W wodzie V_zan,w = m/ρ_w = 1,2/1000 = 0,0012 m³ = 1,2 dm³. W cieczy X ρ_X = 1,2/0,0015 = 800 kg/m³. W obu cieczach F_w = 1,2·9,81 = 11,772 N.",
      hint:"W każdym przypadku siła wyporu równoważy siłę grawitacji. Użyj tylko objętości zanurzonej.",
      pp:["II.13","II.25"]
    },
    {
      id:"M05.2",title:"Przyrost ciśnienia i siły w prasie",
      prompt:"Oblicz przyrost ciśnienia wywołany dodatkową siłą na małym tłoku i wynikający z niego przyrost siły na dużym tłoku.",
      fields:[
        {label:"Δp",unit:"Pa",expected:30000,tolerance:1,alternatives:{3:"Pole podano w cm². Przelicz je na m².",5000:"Użyto pola dużego tłoka zamiast małego."}},
        {label:"ΔF_2",unit:"N",expected:90,tolerance:0.01,alternatives:{2.5:"Odwrócono proporcję pól tłoków."}}
      ],
      solution:"S_1 = 5·10⁻⁴ m², S_2 = 30·10⁻⁴ m². Δp = 15/(5·10⁻⁴) = 30 000 Pa. ΔF_2 = Δp·S_2 = 90 N.",
      hint:"Prawo Pascala wiąże przyrosty ciśnienia, nie siły. Skorzystaj z pól powierzchni obu tłoków.",
      pp:["II.13","II.24"]
    },
    {
      id:"M05.3",title:"Wysokość słupa cieczy i dokładność wyniku",
      prompt:"Oblicz wysokość słupa cieczy, najpierw z uwzględnieniem ciśnienia pary, a potem bez niego. Obie wysokości podaj w milimetrach do czterech cyfr znaczących. Oceń, czy pominięcie ciśnienia pary zmienia wynik przy tej dokładności.",
      fields:[
        {label:"h z poprawką",unit:"mm",expected:1000,tolerance:0.05,alternatives:{1001:"To wynik po pominięciu ciśnienia pary.",1:"Podano wynik w metrach, a pole wymaga milimetrów."}},
        {label:"h bez poprawki",unit:"mm",expected:1001,tolerance:0.05,alternatives:{1000:"W tym polu nie odejmuj ciśnienia pary."}}
      ],
      solution:"Z poprawką: h = (98 150 − 50)/(10 000·9,81) = 1 m = 1,000·10³ mm. Bez poprawki: h_0 = 98 150/98 100 m ≈ 1,000509684 m = 1000,509684 mm ≈ 1001 mm. Po zaokrągleniu do czterech cyfr znaczących wyniki są różne. W tym przypadku ciśnienia pary nie można pominąć przy wymaganej dokładności.",
      hint:"Zapisz równowagę ciśnień w obu wariantach, zachowaj dodatkowe cyfry do końca i dopiero wtedy porównaj zaokrąglone wysokości.",
      pp:["I.15","II.24"]
    }
  ],
  transfer:"Zadania CKE dotyczą pływania i barometru, a wiązka fizLOGOS ćwiczy te same warunki równowagi oraz przypadek, w którym mała poprawka ciśnieniowa rzeczywiście zmienia zaokrąglony wynik."
};
```

# E. Kontrola

## Zakres odbioru

| Element | Stan |
| --- | --- |
| Układ | 5 tematów, 15 wiązek CKE, bez przenoszenia |
| Wstępy | 24 sekcje, 72 bloki pytań z odpowiedziami; każdy segment zaczyna się rozpoznaniem zjawiska, zawiera wyjaśnienie i przykład, a kończy sprawdzeniem zastosowania pojęcia |
| Coaching | 39 identyfikatorów w kolejności pliku źródłowego; 117 stopniowanych wskazówek; `plain`, `skill`, `hints`, `explain` dla każdego podzadania |
| Wiązki autorskie | M01–M05; 15 podzadań; 38 pól liczbowych; dla każdego podzadania 2–3 wartości typowych błędów; `transfer` dla każdej wiązki |
| Składnia | 10 bloków JS sprawdzonych poleceniem `node --check` i uruchomionych w Node.js; sprawdzono strukturę danych, kolejność i kompletność ID, domknięcie bloków `:::` w teorii, liczbę pytań i kolumny tabel |
| Rachunki | 132 niezależne porównania obliczeń z zapisanymi wynikami, w tym 38 pól automatycznie sprawdzanych w D; obliczenia poniżej |
| PP | Kody D przypisane po odczytaniu wykazu wymagań zakresu rozszerzonego na ZPE; zauważone nieścisłości kodów CKE opisano osobno |
| Odbiór integracyjny | Nie przeprowadzono importu do portalu ani testu renderowania w przeglądarce; model danych D jest propozycją, nie potwierdzonym kontraktem istniejącego kodu |

## Realizacja R01–R12

| Reguły | Realizacja |
| --- | --- |
| R01, R02, R03 | Pytanie otwierające, mechanizm przed formalizmem, równania powiązane z modelami i rysunkami |
| R04, R05 | Składowe oznaczane konsekwentnie indeksami `_`; rozróżnienia m.in. drogi i przemieszczenia, prędkości i szybkości, nacisku i reakcji, tarcia rzeczywistego i granicznego, siły radialnej i wypadkowej |
| R06, R07 | Rozwiązane przykłady i pytania wymagające uzasadnienia wyboru lub przewidzenia skutku |
| R08, R09 | Zadania częściowo rozwiązane, analiza błędów oraz stopniowanie pomocy w C; sprzężenie zwrotne dla błędów w D |
| R10 | Pytanie zamykające każdą sekcję, z oddzielną odpowiedzią |
| R11 | Powrót do składowych, wykresów, zasad dynamiki, pędu i energii w kolejnych tematach; rekomendowana powtórka po 1–2 dniach i po tygodniu z wykorzystaniem zadań z wcześniejszych tematów; samo rozłożenie powtórek w czasie wymaga funkcji portalu lub organizacji pracy ucznia |
| R12 | Osobne jednostki pojęciowe przeplatane blokami aktywności |

**Granice i decyzje wykonawcze:** W B użyto innych danych, modeli, zmiennych szukanych lub odmiennych operacji niż pełne rozwiązania wiązek CKE. Ogólne prawa fizyki i ich elementarne zależności pozostają wspólne — ich całkowite wyeliminowanie uniemożliwiłoby nauczenie wskazanego zakresu. Nie przedstawiono w B pełnego toku rozwiązania konkretnego podzadania CKE. Z uwagi na limit trzech podzadań w każdej wiązce D nie odtworzono wszystkich 39 typów operacji w stosunku 1:1 (np. dowodu stosunku mas w zderzeniu doskonale sprężystym czy konstrukcji środka okręgu z dwóch stycznych); zachowano główne umiejętności tematyczne. W C sprawdzono treść i obliczenia przekazanej transkrypcji, nie oryginalne grafiki i klucze CKE. Odczytano router `KAALogos/logos-lab/standards/README.md`; wskazane przez router pliki `08_EDUCATION.md`, `03_OUTPUT_FORMAT.md`, `10_ACCEPTANCE.md` zwróciły błąd 404, dlatego podstawą wykonania były załączone R01–R12, wzór wstępu, wzór JS i polecenie.

## Komentarz rachunkowy

<!--
KONTROLA LICZBOWA B – g = 9,81 m/s², o ile nie podano inaczej.
Wszystkie wartości zaokrąglono dopiero po wykonaniu działań. Wartości zadane w treści nie są wynikami; poniżej podano także obliczane współrzędne i wartości na rysunkach.

B 1.1: s = 4+3 = 7 m; Δr = [5−1;4−1] = [4;3] m; |Δr| = √(16+9) = 5 m. Dron: s = 6+8 = 14 m; |Δr| = √(36+64) = 10 m.
B 1.2: v_x = 0,7−1,1 = −0,4 m/s; szybkość 0,4 m/s. a_x = (−5−(−2))/1,5 = −3/1,5 = −2 m/s².
B 1.3: a_x = (25−121)/48 = −2 m/s². Błędne (5−11)/24 = −0,25 s⁻¹, nie m/s². Wariant: v_x² = 9+16 = 25; v_x = 5 m/s.
B 1.4: Δv_1 = 2·2 = 4 m/s; v_1 = 3+4 = 7 m/s. Δv_2 = −1·4 = −4 m/s; v_2 = 7−4 = 3 m/s. Wariant v_2 = 7−0,5·4 = 5 m/s. Współrzędne wykresu v_x zgodne z tymi wartościami.
B 1.5: Δv = −9,81·0,25 = −2,4525 m/s; |−2,5−2,4525| = 4,9525 ≈ 4,95 m/s. Wariant Δv = −9,81·0,2 = −1,962 m/s; v_y = 6−1,962 = 4,038 m/s.
B 1.6: z równania toru y = 4−9,81x²/50; punkt uderzenia x = √(200/9,81) ≈ 4,5152 m ≈ 4,52 m. Dla x = 2 m: t = 2/5 = 0,4 s, y = 4−9,81·4/50 = 3,2152 m; v_y = −9,81·0,4 = −3,924 m/s; koniec strzałki (2+0,25·5;3,2152+0,25·(−3,924)) = (3,25;2,2342). Obniżenia: 9,81/50 = 0,1962 m oraz 9,81·4/50 = 0,7848 m; stosunek 4.

B 2.1: F_W = √(36+64) = 10 N, a_x = 6/2,5 = 2,4 m/s²; a_y = 8/2,5 = 3,2 m/s²; a = 10/2,5 = 4 m/s²; po podwojeniu masy a = 10/5 = 2 m/s². Rysunek: 6/2 = 3, 8/2 = 4 jednostki skali.
B 2.2: α = arctan(3/4) ≈ 36,87°, sin α = 3/5, cos α = 4/5. F_g = 9,81 N; długość przy skali 2 N/cm = 4,905 cm. Składowe: 9,81·0,6 = 5,886 N; 9,81·0,8 = 7,848 N. Dla 30°: a_x = 9,81·0,5 = 4,905 m/s²; dla równi 3–4–5: a_x = 9,81·3/5 = 5,886 m/s².
B 2.3: F_ts,max = 0,4·20 = 8 N; 6 < 8, więc F_ts = 6 N. Poślizg przy sile 10 > 8 N: F_tk = 0,25·20 = 5 N; F_W = 10−5 = 5 N. Wariant F_ts,max = 0,3·40 = 12 N; 9 < 12, więc F_ts = 9 N.
B 2.4: J_1 = 6·2 = 12 N·s; J_2 = −2·3 = −6 N·s; J = 6 N·s; p_po = −3+6 = 3 kg·m/s. Wariant p_po = −3+12−4·3 = −3 kg·m/s, J = 0.

B 3.1: 0,75/3 = 1/4 obrotu; Δφ = 2π/4 = π/2; s = 0,6π/2 = 0,3π ≈ 0,942 m; f = 1/3 Hz. Wariant s = 0,6π/3 = 0,2π ≈ 0,628 m. Półokrąg: s = πr, przemieszczenie 2r.
B 3.2: a_r = 100/25 = 4 m/s²; a_s co do wartości = 3 m/s²; a = √(16+9) = 5 m/s². Wariant a_r = 25/25 = 1 m/s².
B 3.3: ε = (1−25)/12 = −2 rad/s²; a_s = 0,4·(−2) = −0,8 m/s².
B 3.4: F_W = 1000·100/50 = 2000 N < 3000 N; wariant 1000·100/25 = 4000 N > 3000 N.
B 3.5: F_n w położeniu bocznym = 0,2·4/0,5 = 1,6 N; F_g = 0,2·9,81 = 1,962 N; wariant F_Wr = 0,3·9/0,9 = 3 N.
B 3.6: l = √(0,6²+0,8²) = 1 m; θ = arctan(0,6/0,8) ≈ 36,87°; F_n = 0,4·9,81/0,8 = 4,905 N; F_n,poziom = 4,905·0,6 = 2,943 N; h = 2·0,8 = 1,6 m.

B 4.1: p_po = [2−6;5+0] = [−4;5] kg·m/s; v_po = [−4/3;5/3] m/s. Wariant p_po = [2+0;5−5] = [2;0] kg·m/s.
B 4.2: p_1+p_2 = [3−1;4+2] = [2;6]; p_3 = [−2;−6] kg·m/s; |p_3| = √(4+36) = √40 ≈ 6,32 kg·m/s. Wariant p_3 = −[4−1;−3−1] = [−3;4] kg·m/s.
B 4.3: E_k,przed = 4·4/2 = 8 J; W_W = 6·3 = 18 J; E_k,po = 8+18 = 26 J. Osobny przykład P = 18/2 = 9 W. Wariant E_k,po = 50−14 = 36 J. Jeżeli ΔE_p = +12 J i ΔE_m = 0, to ΔE_k = −12 J.
B 4.4: p_przed = 2·6+4·(−3) = 0 kg·m/s; m_sum = 2+4 = 6 kg; v_po = 0/6 = 0. E_k,przed = 2·36/2 + 4·9/2 = 54 J; E_k,po = 0. Wariant v_po = 3·4/(3+1) = 3 m/s.

B 5.1: Δp = 1000·9,81·(0,5−0,2) = 2943 Pa; wariant Δp = 800·9,81·0,25 = 1962 Pa.
B 5.2: 4 cm² = 4·10⁻⁴ m², 20 cm² = 20·10⁻⁴ m²; Δp = 12/(4·10⁻⁴) = 30 000 Pa; ΔF_2 = 30 000·20·10⁻⁴ = 60 N; d_2 = 4·5/20 = 1 cm. Wariant d_2 = 3·8/12 = 2 cm. W idealnym modelu W_1 = 12·0,05 = 0,6 J i W_2 = 60·0,01 = 0,6 J (pomijamy zmianę hydrostatycznej różnicy wysokości).
B 5.3: V = 0,1·0,1·0,1 = 0,001 m³; F_w = 1000·9,81·0,001 = 9,81 N; F_g = 0,8·9,81 = 7,848 N; F_dodatkowa = 9,81−7,848 = 1,962 N. Wariant m_wyp = 1000·0,002 = 2 kg.
B 5.4: p_at = 100+9000·9,81·1 = 88 390 Pa; Δp_at = 9000·9,81·0,02 = 1765,8 Pa.

KONTROLA LICZBOWA D – wszystkie pola.
M01.1: a_x = (2−(−2))/2 = 2 m/s²; trójkąty mają pola geometryczne 1·2/2 = 1 m każdy; prostokąt 2·2 = 4 m; s = 1+1+4 = 6 m; Δx = −1+1+4 = 4 m.
M01.2: t = √(2·4,905/9,81) = 1 s; zasięg 6·1 = 6 m. Błąd bez czynnika 2: √(4,905/9,81) ≈ 0,707 s; iloraz h/g = 0,5 s² nie jest czasem.
M01.3: t_w = 4,905/9,81 = 0,5 s; Δh = 4,905²/(2·9,81) = 1,22625 m; h_max = 4,905+1,22625 = 6,13125 ≈ 6,131 m.

M02.1: F_W1,x = (16−4)/3 = 4 N; a = 4/2 = 2 m/s²; F_W2,x = (8−16)/2 = −4 N; F_2 = 6−(−4) = 10 N.
M02.2: (4+16)·3/2 = 30 kg·m, (16+8)·2/2 = 24 kg·m, suma 54 kg·m; s = 54/2 = 27 m; części drogi = 15 m i 12 m.
M02.3: F_g = 2·9,81 = 19,62 N; F_r = 19,62·0,8 = 15,696 ≈ 15,70 N; F_ts = 19,62·0,6 = 11,772 ≈ 11,77 N; F_ts,max = 0,8·15,696 = 12,5568 ≈ 12,56 N; 11,772 ≤ 12,5568. Dla błędnego użycia μ_k: 0,25·15,696 = 3,924 ≈ 3,92 N.

M03.1: ω(4) = π/2·4 = 2π rad/s; Δφ_1 = π/2·16/2 = 4π rad; Δφ_2 = 2π·3 = 6π rad; N = 10π/(2π) = 5. ω(2) = π rad/s; a_r = 0,5π² = 4,934802… ≈ 4,93 m/s²; a_s = π/4 = 0,785398… ≈ 0,79 m/s²; v = π/2 ≈ 1,57 m/s. Błędne założenie stałego ω = 2π dla 7 s daje 7 obrotów.
M03.2: v_góra² = 3gl, v_dół² = 3gl+4gl = 7gl; iloraz 7/3 = 2,333…; F_n,dół = 8mg, F_n,góra = 2mg; iloraz 8/2 = 4. Napięcie minimalne 2mg > 0.
M03.3: F_n,max/m = 9,81/0,625 = 15,696 m/s²; a_max = 15,696−9,81 = 5,886 m/s²; ω² = 9,81/(0,625·0,981) = 16 s⁻²; ω = 4 rad/s; f = 4/(2π) = 0,63661977… ≈ 0,637 Hz. cos θ = 0,625·9,81/9,81 = 0,625; na poglądowym rysunku 0,981/√2 = 0,693672… ≈ 0,694 m.

M04.1: Δv = [4−1;5−1] = [3;4] m/s; Δp = [6;8] kg·m/s; F_W = [6/0,5;8/0,5] = [12;16] N; |F_W| = √(144+256) = 20 N.
M04.2: m_B = (2·5−2·1)/2 = 4 kg; kontrola y: 2·(−2)+4·1 = 0; E_przed = 2·25/2 = 25 J; E_po = 2·5/2+4·5/2 = 15 J; 15/25 = 0,6. Utracony udział = 0,4.
M04.3: 0,19·1 + 4,905·1² = 5,095 m, funkcja dla t ≥ 0 rośnie, więc t = 1 s. v_1 = 0,19+9,81 = 10 m/s; alternatywnie v_1² = 0,0361+2·9,81·5,095 = 100 m²/s². v_2 = 10√(1−0,36) = 8 m/s. Δp_y = 0,5·(8+10) = 9 kg·m/s; F_W = 9/0,1 = 90 N; F_R,śr = 90+0,5·9,81 = 94,905 ≈ 94,91 N. Przy błędnym odejmowaniu szybkości: 0,5·(10−8)/0,1+4,905 = 14,905 ≈ 14,91 N. Błędne utożsamienie udziału energii z udziałem szybkości: 10·0,64 = 6,4 m/s.

M05.1: 2 dm³ = 0,002 m³; V_zan,w = 1,2/1000 = 0,0012 m³ = 1,2 dm³; V_zan,X = 0,0015 m³; ρ_X = 1,2/0,0015 = 800 kg/m³; F_w = 1,2·9,81 = 11,772 N. Rysunek: 0,01·0,2 = 0,002 m³. Pełne zanurzenie w wodzie: 1000·9,81·0,002 = 19,62 N. Odwrócony stosunek gęstości: 1000·1,5/1,2 = 1250 kg/m³.
M05.2: 5 cm² = 5·10⁻⁴ m²; 30 cm² = 30·10⁻⁴ m²; Δp = 15/(5·10⁻⁴) = 30 000 Pa; ΔF_2 = 30 000·30·10⁻⁴ = 90 N. Błędne użycie pola 30 cm²: 15/(30·10⁻⁴) = 5000 Pa; odwrócona proporcja sił 15·5/30 = 2,5 N.
M05.3: ρg = 10 000·9,81 = 98 100 Pa/m; h = (98 150−50)/98 100 = 1 m = 1000 mm, z czterema cyframi znaczącymi 1,000·10³ mm. h_0 = 98 150/98 100 = 1,000509683995… m = 1000,509683995… mm ≈ 1001 mm do czterech cyfr znaczących. Różnica niezaokrąglona 0,509683995… mm. Obie wysokości różne po zaokrągleniu.

KONTROLA UZUPEŁNIAJĄCA C (wybrane rachunki oraz wszystkie kluczowe wyniki źródłowe).
Czerwiec 2025 z. 1: x(0)=4, x(1)=16, x(2)=20, x(3)=16, x(5)=0; s=16+20=36 m, |Δx|/5=4/5=0,8 m/s; v_x=16−8t, a_x=−8 m/s², v_x(1)=8 m/s, v_x(2)=0, v_x(3)=−8 m/s, dalej stałe −8 m/s.
Maj 2026 z. 1: v_0=9,81·0,8=7,848 ≈ 7,85 m/s; h_max=9,81/2=4,905 m; przyrost=9,81·0,64/2=3,1392 m; h_0=1,7658 ≈ 1,77 m. Przy stałym h_0 czas lotu = (v_0+√(v_0²+2gh_0))/g rośnie z v_0.
Maj 2025 z. 1: t=6/8=0,75 s; y_C=12−9,81·0,75²/2=9,2409375 m; v_0B=12/0,75=16 m/s.
Czerwiec 2026 z. 1: g=9,8; t_A=√(10/9,8)=1,01015… s; x_A=3t_A=3,03046… m; t_B=√(14,4/9,8)=1,21218… s; v_0B=(4,8−3t_A)/t_B=1,459798… m/s.
Styczeń 2026 z. 1: F_W1=(70−30)/8=5 N; a=5/4=1,25 m/s²; F_W2,x=(10−70)/4=−15 N; F_4=20+15=35 N; s=[(30+70)·8/2+(70+10)·4/2]/4=560/4=140 m.
Czerwiec 2025 z. 2: składowe źródłowe grawitacji 3 i 8 kratek; równowaga daje F_t=3, F_r=8 kratek (bez oryginalnego diagramu nie weryfikowano pomiaru); m_2=m_1 cos α; F_t=mg sin α.
Grudzień 2024 z. 1: ε=4π/64=π/16 rad/s², ω=π/2 rad/s, T=4 s, N=1+(60−8)/4=14. a_r=ω²r, v=ωr.
Maj 2026 z. 2: promień 10 kratek według pomiaru w pliku (brak diagramu); na dole F_n>mg; v_max²−v_min²=4gl, v_max²=3v_min², stąd v_min²=2gl, F_n,min=mg, F_n,max=7mg, iloraz 7.
Czerwiec 2026 z. 2: 2mg−mg=ma, a=g; z F_n=mω²l i F_n,max=2mg dostajemy ω_max=√(2g/l), f_max=√(2g/l)/(2π), cos θ=1/2.
Informator 1: z zapisanych pomiarów Δv=[1;−2] m/s; F=0,5√5/0,02=55,901699… N ≈ 56 N. Błąd różnicy szybkości = 0,5(√29−4)/0,02=34,62912… N; po zaokrągleniu √29 do 5,39: 34,75 N.
Informator 2: t=(√(3,2²+2·9,81·1,8)−3,2)/9,81=0,36182655… s; v_1=6,7495185… m/s; v_2=√0,75·v_1=5,8452545… m/s; F_R=0,25(v_1+v_2)/0,005+2,4525=632,191149… N. Dla v_1=6,75: 632,236074… N. Błąd pominięcia grawitacji 629,738649… N; zatrzymanie bez odbicia 339,928425… N; odjęcie szybkości daje 45,213201… N bez grawitacji, 47,665701… N z grawitacją. Stąd korekta 633 → 632,2 N, z uwzględnieniem tolerancji zaokrągleń.
Styczeń 2026 z. 2: dla r=m_2/m_1>0, (r−1)²=1+r; r²−3r=0, r=3.
Informator 3: z zapisanych pomiarów m_B=0,2·7,5/6=0,25 kg; kontrola x: 0,2(18,5−8,5)=0,25·8=2 w odpowiednich jednostkach pędu; E_przed/k²=0,2·18,5²/2=34,225 J; E_po/k²=0,2(8,5²+7,5²)/2+0,25(8²+6²)/2=12,85+12,5=25,35 J; iloraz 25,35/34,225=0,740686… ≈ 0,74.
Grudzień 2024 z. 2: F_g1=6 kratek, F_w2=6/(3/4)=8 kratek, F_g2=8; ρ_X=(3/4)/(2/3)·1=9/8=1,125 g/cm³.
Informator 24: p_at=101 300 Pa; p_pary/p_at=0,16/101300=1,57947·10⁻⁶; ρg=13550·9,807=132884,85 Pa/m; h_0=101300/132884,85=0,762314138895… m; h=(101300−0,16)/132884,85=0,762312934845… m. Obie wysokości do 4 cyfr znaczących = 762,3 mm; różnica około 0,00120405 mm.
-->
