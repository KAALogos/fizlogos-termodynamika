# A. Układ tematów

Zmiana: wydzielam temat 3, ponieważ zderzenie dwóch ciał za pośrednictwem sprężyny wymaga jednoczesnego rozpatrzenia ruchu względnego, pędu całego układu i energii sprężystości, a nie tylko okresu pojedynczego oscylatora. Kolejność wiązek pozostaje bez zmian; podstawy sił wprowadzam już w temacie 1, przed interpretacją wykresów.

| Temat | Nazwa | Wiązki CKE w kolejności | Wiązka autorska |
| --- | --- | --- | --- |
| 1 | Ruch harmoniczny i jego wykresy | maj 2024 · 3; czerwiec 2024 · 3 | D01 |
| 2 | Siła sprężystości i okres drgań | czerwiec 2025 · 5; czerwiec 2023 · 4 | D02 |
| 3 | Energia drgań i zderzenia sprężyste | czerwiec 2026 · 3 | D03 |

# B. Wstępy do tematów

## Temat 1

### 1.1 Położenie równowagi i siła harmoniczna

:::pytanie
Membranę modelowego głośnika odchylono od jej położenia spoczynkowego i puszczono. Czy musi zatrzymać się natychmiast po powrocie do położenia spoczynkowego?
Odpowiedź:
Nie. W chwili powrotu może mieć niezerową prędkość, więc na skutek bezwładności przemieści się dalej.
:::

W ruchu drgającym ciało porusza się na przemian po obu stronach położenia równowagi. W tym położeniu siła wypadkowa wzdłuż osi drgań jest zerowa. W modelu głośnika sprężyste zawieszenie membrany odkształca się podczas ruchu, a jego siła przeciwdziała wychyleniu. Pomijamy wymuszenie, opory i nieliniowość zawieszenia.

Wybieramy oś x skierowaną w prawo. Jej początek umieszczamy w położeniu równowagi. Wychylenie x jest współrzędną ze znakiem. Amplituda A to największa wartość |x|, a nie odległość między skrajnymi położeniami.

Ruch jest harmoniczny, jeśli współrzędna siły wypadkowej spełnia zależność:

F_{w x} = −kx

k > 0 oznacza współczynnik proporcjonalności o jednostce N/m. Dla poziomego układu z idealną sprężyną jest to jej współczynnik sprężystości. Znak minus wskazuje przeciwny zwrot siły i wychylenia. Siła sprężystości sprężyny ma wartość F_s = k|Δl|, gdzie Δl jest zmianą jej długości względem długości swobodnej. Prawo obowiązuje w zakresie liniowej sprężystości.

:::rysunek d-membrana
Trzy poziome schematy w osobnych panelach; oś x w każdym od −6 do +6 cm, podziałka 2 cm, dodatni zwrot w prawo. Przerywana pionowa linia x = 0 oznacza równowagę. Membrana jako pionowy odcinek o wysokości 3 cm kolejno przy x = −4, 0, +2 cm; obustronne symboliczne sprężyste zawieszenie do nieruchomej ramy. W panelu lewym wektor F_w od środka membrany w prawo o długości graficznej 4 cm, w prawym w lewo o długości 2 cm, w środkowym napis F_w = 0 bez strzałki. Podpisy wychyleń pod osią; nie rysować prędkości.
:::

**Przykład rozwiązany**

Zawieszenie membrany ma efektywny współczynnik k = 150 N/m. Wychylenie membrany wynosi +12 mm.

1. x = +0,012 m.
2. F_{w x} = −150·0,012 N = −1,8 N.
3. Siła ma wartość 1,8 N i jest skierowana w lewo, ku równowadze.

:::dlaczego Siła wypadkowa
W położeniu równowagi mogą działać niezerowe siły, które się równoważą. Wyrażenie −kx opisuje wypadkową wzdłuż osi drgań, niekoniecznie jedną z sił działających na ciało.
:::

:::pytanie
Prowadnica membrany jest ustawiona pionowo. Po włączeniu stałego dodatkowego oddziaływania położenie równowagi się przesuwa. Czy początek osi używanej w równaniu F_{w x} = −kx może pozostać bez zmiany?
Odpowiedź:
Nie, jeżeli x ma nadal oznaczać wychylenie od równowagi. Początek trzeba przenieść do nowego położenia równowagi lub jawnie odjąć jego współrzędną.
:::

### 1.2 Amplituda, okres i faza

:::pytanie
Dwa elementy drgają z jednakowym okresem, ale jeden pokonuje większy zakres położeń. Czy w każdej sekundzie wykonują różną liczbę drgań?
Odpowiedź:
Nie. Okres określa czas pełnego cyklu, natomiast amplituda zakres wychyleń.
:::

Pełne drganie to powrót do tego samego stanu ruchu: tego samego położenia i tej samej prędkości. Okres T wyrażamy w sekundach, częstotliwość f w hercach (Hz = 1/s), a częstość kołową ω w rad/s.

f = 1/T

ω = 2πf = 2π/T

Dla membrany wychylonej początkowo w prawo do x = A i puszczonej bez prędkości:

x(t) = A cos(ωt)

Gdy stan początkowy jest inny, dodajemy fazę początkową φ, wyrażoną w radianach: x(t) = A cos(ωt + φ). Dwa drgania o tej samej częstości mają fazy zgodne, gdy różnica faz jest wielokrotnością 2π; przeciwne, gdy jest nieparzystą wielokrotnością π. Odpowiada to przesunięciom czasu odpowiednio o całkowitą liczbę okresów i o nieparzystą liczbę połówek okresu.

**Przykład rozwiązany**

Punkt membrany drga z częstotliwością 5 Hz. Druga identyczna membrana ma tę samą częstotliwość, lecz jej ruch jest opóźniony o 0,05 s.

1. T = 1/5 s = 0,20 s.
2. ω = 2π·5 rad/s = 10π rad/s.
3. Opóźnienie wynosi T/4. Różnica faz drugiej względem pierwszej to −π/2 rad (modulo 2π).

:::rysunek d-fazy
Wspólne osie t [s] od 0 do 0,40 co 0,05 i x [mm] od −6 do +6 co 3. Krzywa A: x = 6 cos(10πt) mm, krzywa B: x = 6 cos(10πt − π/2) mm. Maksima A przy 0, 0,20 i 0,40 s, maksima B przy 0,05 i 0,25 s. Dwie różne linie (ciągła i kreskowana), legenda A i B, pozioma dwukierunkowa strzałka między maksimami 0 i 0,05 s z podpisem T/4.
:::

:::dlaczego Powrót do tego samego stanu
To samo położenie może wystąpić dwukrotnie w jednym okresie, ale z przeciwnymi zwrotami prędkości. Sam powrót do tej samej współrzędnej nie musi oznaczać pełnego cyklu.
:::

**Przykład częściowo rozwiązany**

Dwie membrany mają częstotliwość 4 Hz i różnicę faz π.

:::pytanie
Uzupełnij T = 1/… s i Δt = T/… . Jakie jest najmniejsze dodatnie przesunięcie czasowe odpowiadające przeciwnej fazie?
Odpowiedź:
T = 0,25 s, Δt = T/2 = 0,125 s.
:::

:::pytanie
Dwa oscylatory mają początkowo zgodne fazy, lecz różne częstotliwości. Czy będą stale drgały w zgodnych fazach?
Odpowiedź:
Nie. Ich fazy zmieniają się w różnych tempach.
:::

### 1.3 Położenie, prędkość i przyspieszenie

:::pytanie
Dlaczego membrana może poruszać się w prawo, mimo że działająca na nią siła wypadkowa jest skierowana w lewo?
Odpowiedź:
Siła określa zmianę prędkości, a nie jej aktualny zwrot. Membrana poruszająca się w prawo pod wpływem siły skierowanej w lewo zwalnia.
:::

Prędkość jest tempem zmiany położenia, a przyspieszenie tempem zmiany prędkości. Dla tej samej konwencji fazowej:

x(t) = A cos(ωt + φ)

v_x(t) = −ωA sin(ωt + φ)

a_x(t) = −ω²A cos(ωt + φ)

v_max = ωA, a_max = ω²A, a_x = −ω²x

v_max i a_max są dodatnimi wartościami maksymalnymi, natomiast v_x i a_x mogą mieć oba znaki. Przyspieszenie i wychylenie mają przeciwne fazy, a prędkość jest przesunięta względem wychylenia o ćwierć cyklu. Z II zasady dynamiki m·a_x = F_{w x}, więc ω² = k/m dla oscylatora o masie m pod działaniem F_{w x} = −kx.

| Faza ωt przy φ = 0 | x/A | v_x/v_max | a_x/a_max |
| --- | ---: | ---: | ---: |
| 0 | 1 | 0 | −1 |
| π/2 | 0 | −1 | 0 |
| π | −1 | 0 | 1 |
| 3π/2 | 0 | 1 | 0 |
| 2π | 1 | 0 | −1 |

:::rysunek d-wykresy-faza
Trzy wykresy jeden pod drugim ze wspólną skalą poziomą t/T od 0 do 1,25, co 0,25; pionowo odpowiednio x/A, v_x/v_max, a_x/a_max od −1 do +1, podziałka 0,5. Krzywe odpowiednio cos(2πt/T), −sin(2πt/T), −cos(2πt/T). Pionowe linie pomocnicze przy ćwiartkach okresu; punkty zgodne z tabelą, na końcu t/T = 1,25 odpowiednio 0, −1, 0. Nie łączyć punktów prostymi.
:::

**Przykład rozwiązany**

Membrana drga z amplitudą 4 mm i częstością kołową 50 rad/s. W pewnej chwili x = +2 mm. Obliczamy współrzędną przyspieszenia w tej chwili i wartość maksymalną prędkości wynikającą z amplitudy.

1. x = 0,002 m; A = 0,004 m.
2. a_x = −50²·0,002 m/s² = −5 m/s².
3. v_max = 50·0,004 m/s = 0,20 m/s.

:::dlaczego Nachylenie wykresu
Na wykresie x(t) znak nachylenia stycznej określa zwrot prędkości. Na wykresie v_x(t) znak nachylenia stycznej określa zwrot przyspieszenia. Wartość odczytana z osi pionowej i nachylenie wykresu to różne informacje.
:::

**Analiza błędu**

Dla tej samej membrany ktoś obliczył a_x = +5 m/s², używając a_x = ω²x.

:::pytanie
Co jest niezgodne z mechanizmem ruchu?
Odpowiedź:
Pominięto znak minus. Przy dodatnim wychyleniu przyspieszenie skierowane jest ku mniejszym współrzędnym, więc a_x = −5 m/s².
:::

:::pytanie
W innym urządzeniu x(t) = 0,008 cos(20t + π/3) m, gdzie t podano w sekundach. Wyznacz x(0) oraz v_x(0), używając √3 ≈ 1,732.
Odpowiedź:
x(0) = 0,004 m, v_x(0) = −0,08√3 m/s ≈ −0,139 m/s. Membrana porusza się ku równowadze.
:::

## Temat 2

### 2.1 Wydłużenie sprężyny i położenie równowagi

:::pytanie
Na pionowo zawieszonym sprężystym elemencie umieszczono lampę. Czy nieruchoma lampa musi znajdować się na końcu nierozciągniętej sprężyny?
Odpowiedź:
Nie. Sprężyna wydłuża się tak, by jej siła równoważyła ciężar lampy.
:::

W modelu pionowego zawieszenia pomijamy masę sprężyny i opory. Przyjmujemy oś y skierowaną w górę, początek w położeniu równowagi. Wydłużenie równowagowe Δl_0 mierzymy od długości swobodnej l_0. Gdy sprężyna pozostaje rozciągnięta, jej aktualne wydłużenie to Δl = Δl_0 − y. Działają dwie siły: sprężystości ku górze i ciężkości ku dołowi.

F_{s y} = k(Δl_0 − y), F_{g y} = −mg

W równowadze kΔl_0 = mg, stąd F_{w y} = −ky. Jeżeli położenie opisuje współrzędna z o innym początku, a równowaga znajduje się przy z_0, wychylenie wynosi z − z_0 i F_{w z} = −k(z − z_0), dla osi skierowanej w górę. Wykresy współrzędnych sił są liniowe w modelu Hooke'a: ciężar ma wykres poziomy, a siła wypadkowa znika w równowadze.

:::rysunek d-sprezyna-pionowa
Jeden pionowy schemat: punkt mocowania na wysokości y = 30 cm; położenie dolnego końca sprężyny przy długości swobodnej y = 10 cm (l_0 = 20 cm), po zawieszeniu lampy y = 0 (długość 30 cm). Obok dwie równoległe osie wymiarowe l_0 i Δl_0 = 10 cm, oś y skierowana w górę. Lampa w równowadze jako koło o środku na y = 0, zaczep uproszczony w środku. Wektory F_s i F_g zaczepione w środku, odpowiednio pionowo w górę i w dół, oba po 2 cm graficznie. Pozioma przerywana linia y = 0 z podpisem równowaga. Nie rysować skrajnych położeń.
:::

**Przykład rozwiązany**

Pozioma sprężyna ma długość swobodną 18 cm. Pod działaniem siły rozciągającej o wartości 6 N osiąga w stanie statycznym długość 21 cm. Wyznaczamy jej współczynnik i przewidujemy długość przy sile 10 N.

1. Δl = 0,21 m − 0,18 m = 0,03 m.
2. k = 6/0,03 N/m = 200 N/m.
3. Nowe wydłużenie: Δl = 10/200 m = 0,05 m. Długość: 23 cm.

:::dlaczego Wydłużenie i wychylenie
Wydłużenie mierzymy od długości swobodnej. Wychylenie mierzymy od położenia równowagi danego układu. W pionowym zawieszeniu równowaga zwykle nie pokrywa się z końcem sprężyny o długości swobodnej.
:::

:::pytanie
Pozioma sprężyna o k = 200 N/m zostaje ściśnięta o 15 mm. Jaką wartość ma siła sprężystości i czy przeciwdziała dalszemu ściskaniu?
Odpowiedź:
F_s = 200·0,015 N = 3 N. Tak, sprężyna dąży do odzyskania długości swobodnej.
:::

### 2.2 Okres oscylatora sprężynowego

:::pytanie
Dwa jednakowe sprężyste zawieszenia obciążono przedmiotami o różnych masach. Który układ będzie wolniej drgał, jeśli obie sprężyny pracują liniowo?
Odpowiedź:
Układ o większej masie; przy tym samym wychyleniu ta sama siła powoduje mniejsze przyspieszenie.
:::

Dla idealnego oscylatora o masie m i współczynniku sprężystości k z II zasady dynamiki wynika ω² = k/m. Stąd:

T = 2π√(m/k)

Okres nie zależy od amplitudy w modelu liniowym. Na pionowej sprężynie stałe g zmienia położenie równowagi, lecz nie współczynnik przywracający k, dlatego nie wpływa bezpośrednio na okres. Warunek równowagi mg = kΔl_0 można połączyć z równaniem okresu, jeśli masy lub k nie znamy. W rzeczywistym układzie masa sprężyny i nieliniowość mogą zmienić ten wynik.

**Przykład rozwiązany**

W poziomym czujniku drgań zmieniono masę ruchomej części z 0,20 kg na 0,80 kg, a sprężystość zawieszenia pozostawiono niezmienioną. Pierwotny okres wynosił 0,30 s.

1. Stosunek okresów wynosi T_B/T_A = √(m_B/m_A).
2. √(0,80/0,20) = 2.
3. T_B = 2·0,30 s = 0,60 s.

**Przykład częściowo rozwiązany**

Dla tego samego czujnika po wymianie sprężystego zawieszenia na inne, o współczynniku k_B = 16k_A, masa nie ulega zmianie. Okres początkowy wynosi 0,40 s.

:::pytanie
Uzupełnij T_B/T_A = √(k_A/…) i oblicz T_B.
Odpowiedź:
T_B/T_A = √(k_A/k_B) = 1/4, więc T_B = 0,10 s.
:::

:::dlaczego Zależność od parametrów
Czterokrotny wzrost masy powoduje dwukrotny wzrost okresu, nie czterokrotny. Czterokrotny wzrost k przy tej samej masie skraca okres dwukrotnie.
:::

:::pytanie
W czujniku o okresie 0,60 s zwiększono sztywność zawieszenia dziewięciokrotnie przy niezmienionej masie. Ile wynosi nowy okres?
Odpowiedź:
0,60/√9 s = 0,20 s.
:::

### 2.3 Wahadło matematyczne

:::pytanie
Dwie niewielkie kulki o różnej masie wiszą na nieważkich, nierozciągliwych niciach tej samej długości. Czy przy małych wychyleniach cięższa musi szybciej wracać do równowagi?
Odpowiedź:
Nie. W modelu wahadła zarówno siła przywracająca, jak i bezwładność są proporcjonalne do masy.
:::

Wahadło matematyczne to punkt materialny na nieważkiej, nierozciągliwej nici o długości l, zawieszonej w nieruchomym punkcie. Składowa ciężaru styczna do toru ma wartość ze znakiem −mg sin θ, gdzie θ to kąt wychylenia w radianach. Dla |θ| znacznie mniejszego od 1 rad przybliżenie sin θ ≈ θ daje ruch prawie harmoniczny wzdłuż łuku. Wtedy:

T = 2π√(l/g)

Okres zależy od długości i g, a nie od masy. W praktycznym doświadczeniu wychylenia rzędu kilku stopni pozwalają dobrze stosować przybliżenie małych drgań. Długość mierzymy do środka masy kulki, nie tylko do końca nici.

:::rysunek d-wahadlo
Punkt zawieszenia O = (0,0), osie pomocnicze X w prawo, Y w dół, jednostka cm. Nić długości 100 cm. Położenie równowagi (0,100); położenie wychylone o 8° w prawo (13,92; 99,03), zaznaczyć łuk toru i kąt θ przy O. Kulka jako małe koło. Wektor F_g pionowo w dół od środka kulki, długość graficzna 30 cm; styczna składowa F_t skierowana w lewo i w dół, prostopadła do nici, długość 30 sin 8° ≈ 4,18 cm. Naciąg nici pokazać strzałką bez skali skierowaną od kulki ku O, z podpisem F_n. Przerywana pionowa nić równowagi.
:::

**Przykład rozwiązany**

W zegarze wahadłowym projektowany okres małych drgań wynosi 2,00 s. Wyznaczamy długość wahadła przy g = 9,81 m/s².

1. T² = 4π²l/g.
2. l = gT²/(4π²) = 9,81·4/(4π²) m ≈ 0,994 m.
3. Długość wynosi około 99,4 cm.

:::pytanie
Na planecie o g równym jednej czwartej ziemskiego wahadło ma tę samą długość co na Ziemi. Jak zmieni się okres?
Odpowiedź:
Wzrośnie dwukrotnie, ponieważ T jest odwrotnie proporcjonalny do √g.
:::

### 2.4 Pomiar okresu i przyspieszenia ziemskiego

:::pytanie
Dlaczego pomiar czasu wielu pełnych cykli zwykle daje lepszy wynik niż pomiar czasu jednego cyklu tym samym stoperem?
Odpowiedź:
Błąd związany z uruchomieniem i zatrzymaniem stopera rozkłada się na wiele cykli. Jego wpływ na wynik pojedynczego okresu jest mniejszy.
:::

W pomiarze n pełnych drgań okres wynosi T = t_n/n, gdzie t_n to całkowity czas. Liczymy powroty do tego samego położenia z tym samym zwrotem ruchu. Powtarzamy pomiar i obliczamy średnią z uzyskanych okresów. Dla tej samej liczby n można najpierw uśrednić czasy całkowite. Uśrednianie ogranicza wpływ rozrzutu przypadkowego, ale nie usuwa błędów systematycznych, np. źle zmierzonej długości.

W doświadczeniu z wahadłem matematycznym mierzymy l i T. Po podniesieniu równania okresu do kwadratu możemy wyznaczyć g. Można także dla różnych długości sporządzić wykres T²(l): w modelu małych drgań współczynnik kierunkowy wynosi 4π²/g, a idealna prosta przechodzi przez początek układu. W doświadczeniu ze sprężyną można wykorzystać wspólną zależność okresu i wydłużenia równowagowego od m/k. Wyznaczanie g wahadłem jest doświadczeniem wskazanym w PP 2024 (V.8e).

**Przykład rozwiązany**

Czujnik rejestruje automatycznie kolejne pełne cykle drgań. W trzech seriach otrzymano okresy 0,96 s, 1,02 s i 1,02 s. Średni okres wynosi (0,96 + 1,02 + 1,02)/3 s = 1,00 s. Rozstęp wyników wynosi 1,02 − 0,96 = 0,06 s; nie jest automatycznie niepewnością średniej.

**Przykład rozwiązany**

Z pomiarów dla różnych długości wahadła otrzymano prostą T²(l) o współczynniku kierunkowym 4,00 s²/m. Z zależności T² = (4π²/g)·l wynika g = 4π²/(4,00 s²/m) = π² m/s² ≈ 9,87 m/s².

:::rysunek d-pomiar-wahadla
Wykres T² [s²] od 0 do 5,0 co 1,0 w pionie, l [m] od 0 do 1,2 co 0,2 w poziomie. Prosta T² = 4,00·l. Zaznaczyć punkty modelowe (0,25;1,00), (0,50;2,00), (0,75;3,00), (1,00;4,00). Trójkąt nachylenia między (0,25;1,00), (1,00;1,00) i (1,00;4,00); podpisy Δl = 0,75 m, Δ(T²) = 3,00 s². Punkty oznaczyć jako dane modelowe, bez słupków niepewności.
:::

:::pytanie
W pomiarze okresu wahadła ktoś uruchamia stoper przy przejściu przez równowagę w prawo i kończy liczenie przy pierwszym przejściu przez równowagę w lewo, traktując to jako pełne drganie. Jaki jest skutek?
Odpowiedź:
Zmierzony odcinek trwa pół okresu. Przy takiej pomyłce oszacowanie okresu byłoby dwukrotnie za małe.
:::

### 2.5 Drgania wymuszone i rezonans

:::pytanie
Huśtawkę można rozbujać niewielkimi pchnięciami. Czy ich rytm jest obojętny?
Odpowiedź:
Nie. Pchnięcia odpowiednio zsynchronizowane z ruchem skuteczniej przekazują energię.
:::

Drgania swobodne zachodzą po początkowym wychyleniu lub nadaniu prędkości, bez późniejszego okresowego wymuszenia. W rzeczywistym układzie opory zmniejszają amplitudę. Drgania wymuszone powstają pod działaniem okresowo zmiennej siły zewnętrznej. Gdy częstotliwość wymuszenia jest bliska częstotliwości własnej słabo tłumionego układu, amplituda odpowiedzi może znacznie wzrosnąć: jest to rezonans mechaniczny. Tłumienie ogranicza wzrost amplitudy, a dokładne położenie maksimum zależy od tłumienia i rodzaju wymuszenia.

**Przykład rozwiązany**

Dwa wahadła o jednakowej długości są słabo połączone wspólną elastyczną podporą. Rozkołysanie pierwszego może spowodować znaczny wzrost amplitudy drugiego: podpora przekazuje okresowe wymuszenie o częstotliwości bliskiej jego własnej. Wahadła o różnych długościach zwykle nie wykazują tak silnego efektu przy tym samym wymuszeniu.

:::dlaczego Dopływ energii
Wymuszenie może w kolejnych cyklach zwiększać energię drgań. W stanie ustalonym średnia energia dostarczana w cyklu równoważy energię rozpraszaną przez opory.
:::

:::pytanie
Silnik wprawia obudowę urządzenia w niepożądane silne drgania przy jednej prędkości obrotowej. Co może pomóc poza zmniejszeniem siły wymuszającej?
Odpowiedź:
Zmiana częstotliwości wymuszenia, zmiana częstotliwości własnej obudowy lub zwiększenie tłumienia.
:::

## Temat 3

### 3.1 Energia potencjalna sprężystości

:::pytanie
Sprężynę ściśnięto o pewną odległość, a następnie wydłużono o tę samą odległość względem długości swobodnej. Czy w modelu idealnym zgromadzone energie są różne?
Odpowiedź:
Nie. Energia zależy od kwadratu odkształcenia, a nie od jego znaku.
:::

Podczas powolnego odkształcania sprężyny siła zewnętrzna równoważy siłę sprężystości. Jej wartość rośnie liniowo od zera do k|Δl|. Praca potrzebna do odkształcenia jest polem trójkąta pod wykresem wartości siły od wartości odkształcenia. Przyjmując zerową energię dla długości swobodnej:

E_s = k(Δl)²/2

Energię mierzymy w dżulach. Zależność obowiązuje zarówno dla ściskania, jak i rozciągania w zakresie sprężystości liniowej.

:::rysunek d-energia-sprezyny
Wykres wartości siły zewnętrznej F [N] w funkcji u = |Δl| [cm]. Oś pozioma 0–10 cm co 2 cm, pionowa 0–12 N co 2 N. Prosta od (0;0) do (10;12), k = 120 N/m. Wyróżnić trójkąt o wierzchołkach (0;0), (6;0), (6;7,2). Pionowa kreska przy u = 6 cm, podpis F = 7,2 N. Pole zacieniowane, podpis E_s; przy obliczaniu pola przeliczyć cm na m.
:::

**Przykład rozwiązany**

Sprężysty element zatrzasku o k = 120 N/m odkształcono o 6 cm.

1. |Δl| = 0,06 m; końcowa wartość siły to 120·0,06 N = 7,2 N.
2. E_s = 7,2·0,06/2 J = 0,216 J.

**Analiza błędu**

Ktoś obliczył pracę jako 7,2·0,06 J = 0,432 J.

:::pytanie
Dlaczego wynik jest dwukrotnie za duży?
Odpowiedź:
Użyto końcowej wartości siły dla całej drogi, mimo że siła rosła od zera. Pole pod wykresem jest trójkątem, nie prostokątem.
:::

:::pytanie
Jak zmieni się energia sprężystości, jeśli odkształcenie wzrośnie trzykrotnie przy niezmienionym k?
Odpowiedź:
Wzrośnie dziewięciokrotnie.
:::

### 3.2 Przemiany energii oscylatora

:::pytanie
Czy brak prędkości w skrajnym położeniu oscylatora oznacza brak energii mechanicznej?
Odpowiedź:
Nie. W tym położeniu energia kinetyczna jest zerowa, lecz energia potencjalna względem równowagi jest największa.
:::

Dla poziomego oscylatora sprężynowego o masie m, bez tarcia, przy x mierzonym od długości swobodnej i równowagi, energia mechaniczna jest stała:

E = E_k + E_s = mv_x²/2 + kx²/2 = kA²/2

W skrajnym położeniu cała energia jest potencjalna, a w równowadze kinetyczna. W pionowym oscylatorze trzeba uwzględnić również energię potencjalną ciężkości. Dla współrzędnej y liczonej od równowagi suma obu energii potencjalnych ma postać k(Δl_0 − y)²/2 + mgy = ky²/2 + C, ponieważ kΔl_0 = mg. Po odjęciu stałej C energia drgań ma tę samą postać co w poziomym oscylatorze. Nie oznacza to, że samo wydłużenie sprężyny jest równe wychyleniu y.

:::rysunek d-energia-drgan
Wykres energii w funkcji x/A od −1 do +1, co 0,25; pionowo E/E_calk od 0 do 1, co 0,25. Linia potencjalnej (x/A)² z punktami (−1;1), (−0,5;0,25), (0;0), (0,5;0,25), (1;1). Linia kinetycznej 1 − (x/A)² z punktami odpowiednio (−1;0), (−0,5;0,75), (0;1), (0,5;0,75), (1;0). Linia całkowitej pozioma na 1. Trzy różne style linii, podpisy bez nakładania się.
:::

**Przykład rozwiązany**

Poziomy mechanizm sprężysty oscyluje z amplitudą 8 cm i energią drgań 0,32 J. Wychylenie w pewnej chwili wynosi −4 cm. Wyznaczamy energie potencjalną i kinetyczną.

1. E_s/E = (x/A)² = (−4/8)² = 1/4.
2. E_s = 0,32/4 J = 0,08 J.
3. E_k = E − E_s = 0,24 J.

**Przykład częściowo rozwiązany**

W innym poziomym oscylatorze energia drgań wynosi 0,50 J, a aktualne wychylenie x = 0,6A.

:::pytanie
Uzupełnij E_k = E[1 − (…)²] i wyznacz energię kinetyczną.
Odpowiedź:
E_k = 0,50·[1 − 0,6²] J = 0,32 J.
:::

:::pytanie
Jeśli w innym oscylatorze x = A/3, jaką część energii drgań stanowi energia kinetyczna?
Odpowiedź:
1 − (1/3)² = 8/9.
:::

### 3.3 Pęd i ruch względny

:::pytanie
Dwa wagony jadą po prostym torze w tym samym kierunku. Tylny wagon jedzie szybciej od przedniego. Czy odległość między nimi rośnie?
Odpowiedź:
Nie. Tylny wagon zbliża się do przedniego, ponieważ różnica ich prędkości powoduje zmniejszanie odległości.
:::

Pęd ciała jest wektorem. Przyjmujemy wspólną oś x i sumujemy współrzędne pędów ze znakami. Dla dwóch ciał p_x = m_A·v_A + m_B·v_B. Jeżeli wzdłuż osi brak wypadkowej siły zewnętrznej, p_x jest stały. Wewnętrzne oddziaływanie przez lekką sprężynę zmienia pędy poszczególnych ciał, ale nie ich sumę. Przy pomijalnej masie sprężyny siły na jej końcach mają równe wartości i przeciwne zwroty, niezależnie od mas ciał.

Prędkość ciała B względem A wzdłuż osi to v_{B/A} = v_B − v_A. Jeżeli ciała nie mijają się i oddziałują poprzez umieszczoną między nimi sprężynę, zmiana odległości ich punktów styku jest związana z tą różnicą. W chwili ekstremalnego odkształcenia podczas płynnego ruchu odległość chwilowo przestaje się zmieniać. Nie wynika z tego, że oba ciała spoczywają względem podłoża.

**Przykład rozwiązany**

Dwie platformy na poziomej prowadnicy mają masy 2 kg i 3 kg oraz prędkości +4 m/s i −1 m/s. Wyznaczamy całkowity pęd i prędkość drugiej względem pierwszej.

1. p_x = 2·4 + 3·(−1) kg·m/s = +5 kg·m/s.
2. v_{B/A} = −1 − 4 m/s = −5 m/s.

:::dlaczego Zwrot pędu
Pędy o przeciwnych zwrotach częściowo się znoszą. Dodanie ich wartości zamiast współrzędnych dałoby w tym przykładzie 11 kg·m/s, czyli błędny wynik.
:::

:::pytanie
Dwa ciała połączone sprężyną mają różne masy. Czy równe wartości działających na nie sił sprężystości oznaczają równe wartości przyspieszeń?
Odpowiedź:
Nie. Przy tej samej wartości siły przyspieszenie ciała o większej masie jest mniejsze, jeśli pozostałe siły wzdłuż osi się równoważą.
:::

### 3.4 Bilans energii układu ze sprężyną

:::pytanie
Czy w czasie idealnie sprężystego zderzenia suma energii kinetycznych ciał musi być stała w każdej chwili?
Odpowiedź:
Nie. W trakcie oddziaływania część energii kinetycznej może przejściowo być energią odkształcenia sprężystego.
:::

Dla dwóch ciał i lekkiej sprężyny na poziomej powierzchni bez tarcia zachowujemy sumę energii kinetycznych obu ciał i energii sprężystości. Używamy tej samej osi, tego samego układu odniesienia i tych samych dwóch stanów co w bilansie pędu.

E = m_A·v_A²/2 + m_B·v_B²/2 + k(Δl)²/2

W zderzeniu idealnie sprężystym suma energii kinetycznych przed kontaktem i po zakończeniu kontaktu jest jednakowa, o ile sprężyna powróciła do długości swobodnej i nie nastąpiły straty energii. W trakcie kontaktu może być mniejsza. W zderzeniu niesprężystym część energii mechanicznej może przejść w energię wewnętrzną; pęd nadal jest zachowany w izolowanym układzie.

:::rysunek d-bilans-zderzenia
Trzy jakościowe panele słupków energii, wspólna skala względna E/E_pocz od 0 do 1 co 0,25. Przed kontaktem: E_k = 1 i E_s = 0. Podczas kontaktu w wybranej modelowej chwili: E_k = 0,75 i E_s = 0,25 (nie oznaczać jako maksymalnego ściśnięcia). Po rozłączeniu w idealnie sprężystym zderzeniu: E_k = 1 i E_s = 0. Nad panelami zaznaczyć E_k + E_s = 1; E_k oznacza łączną energię kinetyczną obu ciał. Nie podawać mas ani prędkości.
:::

**Przykład rozwiązany**

Pojedynczy ruchomy element o masie 0,40 kg zostaje wypchnięty przez zamocowaną do podłoża sprężynę. W chwili oddzielenia sprężyna oddała mu 0,80 J energii i nie wystąpiły straty. Element początkowo spoczywał.

1. mv²/2 = 0,80 J.
2. v = √(2·0,80/0,40) m/s = 2 m/s.
3. Pęd elementu ma wartość 0,80 kg·m/s. Sam element nie jest układem izolowanym: sprężyna przekazuje mu pęd, a mocowanie przekazuje przeciwny popęd podłożu.

:::dlaczego Dobór układu
Zasada zachowania pędu wymaga uwzględnienia oddziaływań zewnętrznych. Dla dwóch swobodnych ciał sprężyna jest elementem wewnętrznym, ale dla pojedynczego elementu i sprężyny umocowanej do ściany mocowanie może wywierać siłę zewnętrzną.
:::

:::pytanie
Po zderzeniu dwóch ciał izolowanych od zewnętrznych sił ich łączna energia kinetyczna zmalała o 3 J, a sprężyna ma znów długość swobodną. Czy zderzenie było idealnie sprężyste i czy całkowity pęd mógł pozostać stały?
Odpowiedź:
Nie było idealnie sprężyste. Pęd mógł i w izolowanym układzie musiał pozostać stały; utrata 3 J energii kinetycznej oznacza transfer do innych form energii.
:::

# C. Wskazówki i audyt zadań CKE

## C.1 Coaching

Kolejność wpisów zgodna z `zadania_CKE_drgania.md` (5 wiązek, 12 podzadań). Obiekty mają cztery zamówione pola. Tablice grupują wskazówki według wiązek; nazwy kluczy są roboczymi identyfikatorami, nie założeniem o istniejących nazwach zmiennych portalu.

```javascript
const drganiaCoaching = {
  maj2024: {cke:[
    // maj 2024 · 3.1
    {
      plain:"Oceń trzy stwierdzenia, korzystając z wykresu prędkości. Rozróżnij wartość prędkości, przyspieszenie i energię kinetyczną.",
      skill:"Rozpoznaję stan oscylatora na podstawie wykresu prędkości.",
      hints:[
        "Zwróć uwagę na miejsca zerowe i ekstrema krzywej.",
        "Przyspieszenie odczytujesz po nachyleniu stycznej do v_y(t), nie po wysokości wykresu. Energia kinetyczna zależy od kwadratu prędkości.",
        "Porównaj nachylenia stycznych w chwilach 0,2 s, 0,4 s i 0,5 s oraz kwadraty współrzędnych prędkości w chwilach 0,1 s i 0,3 s."
      ],
      explain:"W ruchu harmonicznym przejście przez równowagę i chwilowe zatrzymanie w skrajnym położeniu to różne stany. Siła wypadkowa wynika z przyspieszenia, a energia kinetyczna nie zależy od zwrotu ruchu."
    },
    // maj 2024 · 3.2
    {
      plain:"Narysuj dwa wektory sił działających na ciężarek w punkcie P. Porównaj ich wartości.",
      skill:"Rysuję wektory sił i porównuję ich wartości w pionowym oscylatorze.",
      hints:[
        "Rozpatrz każdą siłę osobno. Co wyznacza jej zwrot?",
        "Porównaj długość sprężyny w punkcie P z jej długością w równowadze. Czy zmiana położenia wpływa na ciężar?",
        "W równowadze F_s = F_g. Z prawa Hooke'a ustal zmianę F_s, a następnie narysuj obie strzałki zaczepione w P, dobierając ich długości proporcjonalnie do wartości."
      ],
      explain:"Ciężar jest stały w jednorodnym polu grawitacyjnym, natomiast siła sprężystości zależy od odkształcenia. Długości wektorów powinny odzwierciedlać relację wartości sił, a zwroty — kierunki oddziaływań."
    },
    // maj 2024 · 3.3
    {
      plain:"Oblicz wartość siły sprężystości w najniższym położeniu. Użyj danych z wykresu i uwzględnij obie działające siły.",
      skill:"Łączę parametry ruchu harmonicznego z II zasadą dynamiki.",
      hints:[
        "Znajdź okres oraz maksymalną wartość prędkości na wykresie.",
        "Połącz v_max = ωA i a_max = ω²A, eliminując amplitudę. Ustal zwrot przyspieszenia w najniższym położeniu.",
        "Dla osi zwróconej w górę zapisz m·a_max = F_s − mg. Wyznacz F_s, użyj ω = 2π/T i masy w kilogramach."
      ],
      explain:"W najniższym położeniu przyspieszenie ma największą wartość i jest skierowane ku równowadze. Iloczyn masy i przyspieszenia określa siłę wypadkową, nie samą siłę sprężystości."
    }
  ]},
  czerwiec2024: {cke:[
    // czerwiec 2024 · 3.1
    {
      plain:"Oceń, jak w podanym przedziale zmieniają się wartość prędkości, odległość od równowagi i wartość siły wypadkowej.",
      skill:"Wnioskuję o zmianach ruchu i siły z wykresu przyspieszenia.",
      hints:[
        "Odczytaj wartość bezwzględną przyspieszenia na początku i na końcu przedziału.",
        "W ruchu harmonicznym a_x = −ω²x. Z tej zależności wywnioskuj, jak zmienia się |x|.",
        "Położenie względem równowagi określa etap ruchu; porównaj energię kinetyczną w kolejnych położeniach oraz zastosuj F_w = m|a_x|."
      ],
      explain:"Przy stałych parametrach oscylatora wartość przyspieszenia jest proporcjonalna do odległości od równowagi. Gdy układ bez strat oddala się od równowagi, energia kinetyczna maleje na rzecz energii potencjalnej."
    },
    // czerwiec 2024 · 3.2
    {
      plain:"Z wykresu wyznacz maksymalną wartość siły wypadkowej i liczbę pełnych drgań przypadających na sekundę.",
      skill:"Odczytuję amplitudę przyspieszenia i okres oraz wyznaczam siłę i częstotliwość.",
      hints:[
        "Znajdź największą wartość |a_x| i dwa kolejne maksima o tym samym znaku.",
        "Skorzystaj z masy ciała oraz różnicy czasów obu maksimów.",
        "Zastosuj F_max = m·a_max i f = 1/T, gdzie T jest odczytanym odstępem czasu."
      ],
      explain:"Masa jest stała, więc największej wartości przyspieszenia odpowiada największa wartość siły. Pełny okres łączy dwa identyczne stany fazowe, a częstotliwość jest jego odwrotnością."
    },
    // czerwiec 2024 · 3.3
    {
      plain:"Oblicz wartość prędkości w podanej chwili. Najpierw ustal, w jakim położeniu jest wtedy ciało.",
      skill:"Wyznaczam wartość prędkości z parametrów wykresu przyspieszenia.",
      hints:[
        "Odczytaj a_x w chwili 0,8 s i ustal odpowiadające mu wychylenie.",
        "Odczytaj T i a_max. Ustal, czy poszukiwana wartość prędkości jest ekstremalna.",
        "Z zależności a_max = ω²A i v_max = ωA usuń A. Wstaw ω = 2π/T."
      ],
      explain:"W ruchu harmonicznym przyspieszenie i wychylenie są proporcjonalne, ale mają przeciwne zwroty. Zależności amplitud prędkości i przyspieszenia pozwalają wyeliminować nieznaną amplitudę położenia."
    }
  ]},
  czerwiec2025: {cke:[
    // czerwiec 2025 · 5.1
    {
      plain:"Narysuj trzy wykresy współrzędnych sił w zależności od położenia. Ustal znak każdej współrzędnej zgodnie z osią x.",
      skill:"Konstruuję wykresy sił z prawa Hooke'a, warunku równowagi i sumowania współrzędnych.",
      hints:[
        "Odróżnij położenie, w którym sprężyna ma długość swobodną, od położenia równowagi.",
        "W równowadze siły mają równe wartości. To pozwala obliczyć k z wydłużenia sprężyny, a nie z dowolnej współrzędnej x.",
        "Dla dowolnego x zapisz F_{s x} = k(0,10 m − x) i F_{c x} = −F_c, używając x w metrach. Dodaj współrzędne sił i narysuj trzy odcinki na zadanym przedziale."
      ],
      explain:"Współrzędna siły sprężystości zmienia się liniowo, a współrzędna ciężaru jest stała. Punkt przecięcia wykresu siły wypadkowej z osią położeń odpowiada równowadze."
    },
    // czerwiec 2025 · 5.2
    {
      plain:"Oblicz okres drgań klocka, wykorzystując dane o jego położeniu równowagi.",
      skill:"Eliminuję nieznane parametry oscylatora za pomocą warunku równowagi.",
      hints:[
        "Zapisz wzór na okres drgań ciężarka na sprężynie.",
        "W położeniu równowagi ciężar ma tę samą wartość co siła sprężystości. Ustal wtedy wydłużenie względem długości swobodnej.",
        "Z mg = kΔl_0 wyznacz m/k i podstaw do T = 2π√(m/k). Przelicz wydłużenie na metry."
      ],
      explain:"Okres zależy od ilorazu masy i współczynnika sprężystości. W tym zadaniu ten iloraz można uzyskać z równowagi statycznej, bez wyznaczania osobno masy i k."
    }
  ]},
  czerwiec2023: {cke:[
    // czerwiec 2023 · 4.1
    {
      plain:"Ustal, ile pełnych drgań wykonano podczas pomiaru. Zapisz obliczenie uzasadniające odpowiedź.",
      skill:"Łączę czas całkowity pomiaru z okresem i liczbą cykli.",
      hints:[
        "Okres to czas jednego pełnego cyklu.",
        "Całkowity czas pomiaru jest iloczynem liczby pełnych cykli i okresu.",
        "Przekształć t_n = nT względem n i podstaw zmierzone czasy w tych samych jednostkach."
      ],
      explain:"Jeżeli okres jest stały, każdy pełny cykl zwiększa czas pomiaru o tę samą wartość. Liczba cykli jest bezwymiarowa."
    },
    // czerwiec 2023 · 4.2
    {
      plain:"Wyznacz g z dwóch pomiarów: wydłużenia nieruchomej sprężyny pod obciążeniem i okresu jej drgań.",
      skill:"Łączę pomiar statyczny i dynamiczny w celu wyznaczenia przyspieszenia ziemskiego.",
      hints:[
        "Zapisz warunek równowagi nieruchomego ciężarka i wzór na okres.",
        "W obu zależnościach występuje iloraz k/m. Wyraź go osobno z każdej z nich.",
        "Przyrównaj k/m = g/x do k/m = (2π/T)², wyznacz g i podstaw wydłużenie w metrach."
      ],
      explain:"Wydłużenie statyczne zawiera informację o ciężarze i sztywności, a okres o masie i sztywności. Po połączeniu obu pomiarów masa i współczynnik sprężystości nie muszą być znane."
    }
  ]},
  czerwiec2026: {cke:[
    // czerwiec 2026 · 3.1
    {
      plain:"Oceń dwa stwierdzenia o siłach sprężystości i prędkości względnej w chwili największego ściśnięcia sprężyny.",
      skill:"Analizuję oddziaływania przez lekką sprężynę i ruch względny dwóch ciał.",
      hints:[
        "Rozpatrz siły działające na oba końce sprężyny oraz zmianę odległości między klockami.",
        "Przy pomijalnej masie sprężyny jej siły na końcach równoważą się. Dla ruchu względnego interesuje Cię różnica współrzędnych prędkości.",
        "Użyj III zasady dynamiki dla każdego kontaktu klocek–sprężyna. Ustal, jaka jest chwilowa szybkość zmiany długości sprężyny w jej ekstremum."
      ],
      explain:"Równe wartości sił na końcach lekkiej sprężyny wynikają z modelu jej pomijalnej masy i zasad dynamiki. Ekstremum długości sprężyny w płynnym ruchu oznacza chwilowe ustanie zmiany odległości, a nie koniecznie spoczynek względem stołu."
    },
    // czerwiec 2026 · 3.2
    {
      plain:"Wyprowadź wzór na maksymalne ściśnięcie wyłącznie w funkcji k, m i v_1. Zapisz równania; dane liczbowe wykorzystaj dopiero do kontroli wzoru.",
      skill:"Łączę zasady zachowania pędu i energii mechanicznej dla układu dwóch ciał ze sprężyną.",
      hints:[
        "Porównaj stan przed kontaktem i stan największego ściśnięcia. Które ciała poruszają się w każdym z nich?",
        "Z zachowania pędu wyznacz wspólną prędkość w stanie ściśnięcia; przyjmij dodatni zwrot zgodny z v_1.",
        "Zapisz mv_1²/2 = 2m·v_2²/2 + kΔx_max²/2. Podstaw v_2 wyznaczone z pędu, przenieś energię kinetyczną na lewą stronę i wyciągnij dodatni pierwiastek."
      ],
      explain:"Siły wewnętrzne zmieniają pędy poszczególnych ciał, ale nie pęd całego izolowanego układu wzdłuż osi ruchu. Energia kinetyczna w trakcie kontaktu częściowo przechodzi w energię sprężystości, przy zachowaniu energii mechanicznej układu."
    }
  ]}
};
```

## C.2 Audyt merytoryczny i redakcyjny

Sprawdzono wszystkie 12 podzadań względem danych, opisów rysunków, praw fizyki i znaczenia kodów wymagań. Rozwiązania i odpowiedzi są merytorycznie poprawne; potrzebne są poniższe korekty precyzji, informacji zwrotnej i jednego klucza liczbowego błędu. Nie zmieniam skali punktowej. Weryfikacja kodów dotyczy ich sensu i odpowiedników, nie pełnej ponownej transkrypcji wszystkich oficjalnych kluczy CKE.

| Podzadanie | Stare (dokładny cytat) | Nowe |
| --- | --- | --- |
| maj 2024 · 3.1 | `Tam wychylenie jest największe, a siła wypadkowa i przyspieszenie mają największą wartość.` | Tam wartość bezwzględna wychylenia jest największa, a siła wypadkowa i przyspieszenie mają największe wartości. |
| maj 2024 · 3.1 | `W chwili 0,4 s ciężarek jest w skrajnym położeniu (v = 0, największe przyspieszenie), a w chwili 0,5 s przechodzi przez położenie równowagi (największa prędkość, przyspieszenie równe zeru).` | W chwili 0,4 s ciężarek jest w skrajnym położeniu (v_y = 0, największa wartość przyspieszenia), a w chwili 0,5 s przechodzi przez równowagę (największa wartość prędkości, przyspieszenie równe zeru). |
| maj 2024 · 3.3 | `To ciężar ciężarka, czyli siła sprężystości w położeniu równowagi. W najniższym położeniu sprężyna jest bardziej rozciągnięta.` | To wartość siły grawitacji, równa wartości siły sprężystości w położeniu równowagi. W najniższym położeniu sprężyna jest bardziej rozciągnięta. |
| maj 2024 · 3.3 | `To siła wypadkowa m·a_max. Siła sprężystości jest od niej większa o ciężar ciężarka.` | To wartość siły wypadkowej m·a_max. W najniższym położeniu do tej wartości trzeba dodać mg, aby uzyskać wartość siły sprężystości. |
| czerwiec 2024 · 3.1 | `Wartość przyspieszenia rośnie od 0 do 0,25 m/s², a w ruchu harmonicznym a jest proporcjonalne do wychylenia, więc odległość od położenia równowagi rośnie.` | Wartość przyspieszenia rośnie od 0 do 0,25 m/s². Ponieważ a_x = −ω²x, wartość przyspieszenia jest proporcjonalna do wartości bezwzględnej wychylenia, więc odległość od równowagi rośnie. |
| czerwiec 2024 · 3.2 | `typowy błąd 0.0025: Sprawdź mnożenie: 0,10 kg · 0,25 m/s².` | typowy błąd 0.0025: Przyjęto masę 0,01 kg zamiast 0,10 kg. Sprawdź miejsce przecinka w danych. |
| czerwiec 2024 · 3.2 | `Kryteria samooceny:` (puste pole) | Odczytałem a_max z wykresu. \| Zastosowałem II zasadę dynamiki F_max = m·a_max. \| Odczytałem pełny okres T i obliczyłem f = 1/T. |
| czerwiec 2024 · 3.3 | `≈ 0,13 m/s.` | ≈ 0,127 m/s ≈ 0,13 m/s. (Oba zaokrąglenia są poprawne; pierwsze ujednolica zapis z polem odpowiedzi.) |
| czerwiec 2025 · 5.1 | `Dodano wartości sił zamiast współrzędnych: F_{w x} = F_{s x} + F_{c x} = 2 N − 1 N.` | Dodano wartości sił: 2 N + 1 N = 3 N. Należy dodać współrzędne: +2 N + (−1 N) = +1 N. |
| czerwiec 2025 · 5.2 | `typowy błąd 0.635: Użyto wydłużenia 10 cm. W warunku równowagi mg = kΔx_0 wydłużenie wynosi 5 cm.` | typowy błąd 0.634: Użyto wydłużenia 10 cm zamiast 5 cm w warunku równowagi. |
| czerwiec 2025 · 5.2 | `Siła wypadkowa ma postać F_w = −kΔx_1, gdzie Δx_1 to wychylenie z położenia równowagi` | Współrzędna siły wypadkowej ma postać F_{w x} = −kΔx_1, gdzie Δx_1 = x − x_0 jest wychyleniem ze znakiem od położenia równowagi. |
| czerwiec 2023 · 4.1 | `Kryteria samooceny: Zapisałem T = t_n/n.` | Kryteria samooceny: Zapisałem T = t_n/n. \| Przekształciłem równanie i obliczyłem liczbę pełnych drgań. |
| czerwiec 2026 · 3.1 | `Sprężyna ma pomijalną masę, więc siła wypadkowa na nią jest zerowa: obie jej końce działają na klocki siłami o równych wartościach.` | W modelu sprężyny o pomijalnej masie siły wywierane na jej końce przez klocki mają równe wartości i przeciwne zwroty. Z III zasady dynamiki wynika, że także siły sprężyny działające na oba klocki mają równe wartości i przeciwne zwroty. |
| czerwiec 2026 · 3.1 | `Sprężyna przestaje się skracać, gdy klocki mają równe prędkości – wtedy ich prędkość względna jest zerowa.` | W chwili maksymalnego ściśnięcia długość sprężyny osiąga minimum, więc chwilowa szybkość jej zmiany jest zerowa. Współrzędne prędkości klocków są wtedy równe, a ich prędkość względna wynosi zero. |
| czerwiec 2026 · 3.2 | `typowy błąd 12.2: Energia kinetyczna przy maksymalnym ściśnięciu to (1/2)(2m)v_2² – uwzględnij oba klocki.` | typowy błąd 12.2: W energii kinetycznej przy maksymalnym ściśnięciu uwzględniono tylko jeden klocek (mv_2²/2 zamiast 2m·v_2²/2). |

Maj 2024 · 3.2 — bez korekt merytorycznych. Czerwiec 2023 · 4.2 — bez korekt rozwiązania. Pozostałe wartości odpowiedzi są poprawne. Pole 3.3 z czerwca 2024 powinno akceptować 0,13 m/s, a pole 4.2 z czerwca 2023 — 9,8 m/s²; zalecane tolerancje bezwzględne odpowiednio 0,004 m/s i 0,03 m/s (jeśli mechanizm portalu interpretuje tolerancję bezwzględnie). Dla 5.2 z czerwca 2025 zalecam tolerancję 0,003 s, akceptującą 0,45 s.

## C.3 Rachunki typowych błędów

Poniżej każdy wpis liczbowy z pliku CKE ma wskazaną jedną konkretną pomyłkę; tam, gdzie opis nie wskazywał jednoznacznego działania, przyjęto i opisano konkretne błędne podstawienie. Nie są to dane o częstości występowania błędów u zdających.

| Podzadanie i pole | Wartość błędu | Rachunek i przyczyna |
| --- | ---: | --- |
| maj 2024 · 3.3 F_s | 1923 | 100·(2π·0,6/0,4 + 9,81) = 1923,48; podstawiono 100 g jako 100 kg. |
| maj 2024 · 3.3 F_s | 0,981 | 0,1·9,81 = 0,981; obliczono wyłącznie mg. |
| maj 2024 · 3.3 F_s | 0,94 | 0,1·2π·0,6/0,4 = 0,94248; obliczono wyłącznie siłę wypadkową. |
| czerwiec 2024 · 3.2 F_max | 0,25 | Odczytano a_max = 0,25 m/s² i wpisano jako siłę w N, bez mnożenia przez m. |
| czerwiec 2024 · 3.2 F_max | 0,0025 | 0,01·0,25 = 0,0025; odczytano masę 0,01 kg zamiast 0,10 kg. |
| czerwiec 2024 · 3.2 f | 3,2 | Wpisano T = 3,2 s jako f. |
| czerwiec 2024 · 3.2 f | 0,625 | 1/(3,2/2) = 0,625; połowę okresu uznano za okres. |
| czerwiec 2024 · 3.2 f | 1,96 | 2π/3,2 = 1,9635; wpisano częstość kołową zamiast częstotliwości. |
| czerwiec 2024 · 3.3 v | 0,2 | 0,25·0,8 = 0,2; przyjęto stałe przyspieszenie równe a_max. |
| czerwiec 2024 · 3.3 v | 0,8 | 0,25·3,2 = 0,8; w a_max·T/(2π) pominięto 2π w mianowniku. |
| czerwiec 2024 · 3.3 v | 0,0124 | 0,25/(2π·3,2) = 0,012434; użyto ω = 2πT. |
| czerwiec 2025 · 5.1 F_{s x}(0) | 1 | 20·0,05 = 1; użyto wydłużenia równowagowego zamiast aktualnego. |
| czerwiec 2025 · 5.1 F_{s x}(0) | −2 | −20·0,10 = −2; przyjęto błędny znak siły sprężystości. |
| czerwiec 2025 · 5.1 F_{c x} | 1 | +F_c = +1; przyjęto zwrot ciężaru zgodny z osią x. |
| czerwiec 2025 · 5.1 F_{w x}(0) | 3 | 2 + 1 = 3; zsumowano wartości zamiast współrzędnych. |
| czerwiec 2025 · 5.1 F_{w x}(0) | −1 | 1 − 2 = −1; odwrócono kolejność odejmowania wartości sił. |
| czerwiec 2025 · 5.1 F_{w x}(10 cm) | 0 | 20·(0,10 − 0,10) = 0; pominięto ciężar. |
| czerwiec 2025 · 5.1 F_{w x}(10 cm) | 1 | 0 + 1 = +1; przyjęto błędny znak ciężaru. |
| czerwiec 2025 · 5.2 T | 0,634 (było 0,635) | 2π√(0,10/9,81) = 0,634374; użyto maksymalnego wydłużenia zamiast równowagowego. |
| czerwiec 2025 · 5.2 T | 4,49 | 2π√(5/9,81) = 4,48570; podstawiono centymetry jako metry. |
| czerwiec 2025 · 5.2 T | 0,0714 | √(0,05/9,81) = 0,071392; pominięto czynnik 2π. |
| czerwiec 2023 · 4.1 n | 0,05 | 0,56/11,2 = 0,05; odwrócono iloraz. |
| czerwiec 2023 · 4.1 n | 6,272 | 11,2·0,56 = 6,272; pomnożono zamiast podzielić. |
| czerwiec 2023 · 4.2 g | 982 | 4π²·7,8/0,56² = 981,925; podstawiono centymetry jako metry. |
| czerwiec 2023 · 4.2 g | 0,249 | 0,078/0,56² = 0,248724; pominięto czynnik 4π². |
| czerwiec 2023 · 4.2 g | 5,5 | 4π²·0,078/0,56 = 5,49878; nie podniesiono T do kwadratu. |
| czerwiec 2023 · 4.2 g | 0,102 | 0,56²/(4π²·0,078) = 0,101841; odwrócono iloraz. |
| czerwiec 2026 · 3.2 Δx_max | 14,1 | 100·√(2·1/100) = 14,142 cm; przyjęto E_s = 1 J, pomijając końcową energię kinetyczną obu klocków. |
| czerwiec 2026 · 3.2 Δx_max | 12,2 | 100·√(2·(1 − 0,25)/100) = 12,247 cm; odjęto energię kinetyczną tylko jednego klocka, przy poprawnie wyznaczonej v_2 = 1 m/s. |

## C.4 Kontrola zadania czerwiec 2026 · 3.2

Dane liczbowe są dobrym testem kontrolnym, ale nie stanowią oryginalnego polecenia CKE. Przy m = 0,50 kg, k = 100 N/m i v_1 = 2,0 m/s:

- p_pocz = 0,50·2,0 = 1,0 kg·m/s; v_2 = 1,0 m/s;
- E_{k pocz} = 0,50·2,0²/2 = 1,0 J;
- E_{k ścisk} = 2·0,50·1,0²/2 = 0,50 J;
- E_s = 1,0 − 0,50 = 0,50 J;
- Δx_max = √(2·0,50/100) m = 0,10 m = 10 cm.

Wzór: Δx_max = v_1√(m/(2k)), gdzie v_1 oznacza dodatnią wartość prędkości. Wymiar √(kg/(N/m)) = s, więc wymiar całego wyrażenia to m. Oba błędy są prawidłowo odseparowane od wyniku kontrolnego (przy tolerancji np. 0,1 cm).

**Warunek wdrożeniowy:** pole liczbowe nie sprawdza poprawności wyprowadzenia. Zachować osobną samoocenę równania pędu, równania energii, eliminacji v_2 i końcowego wzoru. Oznaczyć kontrolę jako dodatkową, autorską. W przypadku braku mechanizmu sprawdzania wzoru nie przyznawać automatycznie 4 punktów CKE na podstawie samego wpisania 10 cm. Analogicznie pola liczbowe w 5.1 nie zastępują oceny trzech wykresów.

## C.5 Kody wymagań archiwalnych i PP 2024

Źródła normatywne: [Dz.U. 2022 poz. 1246](https://eli.gov.pl/eli/DU/2022/1246/ogl), [Dz.U. 2024 poz. 1019](https://eli.gov.pl/api/acts/DU/2024/1019/text.html). Teksty porównane na podstawie [wymagań 2023–2024, zakres rozszerzony](https://fizyka.dlamaturzysty.info/s/5037/81539-matura-od-2023-wymagania.htm) oraz [PP 2024, ZPE, zakres rozszerzony](https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/fizyka). Porównanie dotyczy wymagań szczegółowych; nie należy mylić numerów zakresu podstawowego i rozszerzonego.

| Stary kod 2023–2024 | Kod PP 2024 | Zakres odpowiednika |
| --- | --- | --- |
| I.6 | I.6 | Tworzenie wykresów i schematów |
| I.7 | I.7 | Odczyt i przetwarzanie informacji |
| I.14 | I.13 | Uśrednianie powtarzanych pomiarów |
| II.13 | II.13 | Zasady dynamiki |
| V.1 | V.1 | Siła sprężystości i współczynnik sprężystości |
| V.2 | V.2 | Ruch pod działaniem siły sprężystości |
| V.3 | V.3 | Parametry i faza ruchu harmonicznego |
| V.4 | V.4 | Zależności czasowe i wykresy harmoniczne |
| V.5 | V.5 | Okres wahadła i oscylatora sprężynowego |
| V.6 | V.6 | Energia sprężystości i przemiany energii |

| Wiązka i podzadanie | Kody archiwalne z pliku | Odpowiedniki PP 2024 |
| --- | --- | --- |
| maj 2024 · 3.1 | I.7, V.2, V.4, V.6 | I.7, V.2, V.4, V.6 |
| maj 2024 · 3.2 | I.6, I.7, II.13, V.2 | I.6, I.7, II.13, V.2 |
| maj 2024 · 3.3 | I.7, II.13, V.1, V.2, V.5 | I.7, II.13, V.1, V.2, V.5 |
| czerwiec 2024 · 3.1 | I.7, V.2, V.4 | I.7, V.2, V.4 |
| czerwiec 2024 · 3.2 | I.7, V.2, V.4 | I.7, V.2, V.4 |
| czerwiec 2024 · 3.3 | I.7, V.3, V.4 | I.7, V.3, V.4 |
| czerwiec 2023 · 4.1 | I.7, I.14 | I.7, I.13 |
| czerwiec 2023 · 4.2 | I.7, V.5 | I.7, V.5 |

Wszystkie wymienione archiwalne kody mają odpowiedniki. I.14 → I.13 jest odwzorowaniem formalnym, ale uśrednianie kilku pomiarów nie jest bezpośrednio sprawdzane w 4.1: dzielenie czasu wielu cykli przez ich liczbę nie jest tym samym co średnia z kilku niezależnie powtórzonych pomiarów. Zachować historyczny kod, a w autorskiej klasyfikacji PP 2024 można dodatkowo przypisać V.3 (opis ruchu harmonicznego) i I.4 (obliczenia). W 4.2 metoda sprężynowa nie jest identyczna z doświadczeniem V.8e (wyznaczanie g wahadłem), dlatego nie przypisuję tego kodu do zadania archiwalnego.

Kody bieżących podzadań z pliku są zgodne znaczeniowo z PP 2024: czerwiec 2025 · 5.1 — I.6, I.7, II.13, V.1, V.2; 5.2 — I.7, V.1, V.2, V.5; czerwiec 2026 · 3.1 — I.7, II.1, II.3, II.13; 3.2 — I.7, II.15, II.16, II.20, V.1, V.6. II.16 opisuje kontekst zderzenia; V.6 i II.20 są kluczowe dla bilansu energii, II.15 dla bilansu pędu.

# D. Wiązki fizLOGOS

```javascript
Object.assign(bundles.find(b=>b.code==="D1"),{
  transfer:"W CKE analizuje się wykresy prędkości i przyspieszenia, a w wiązce fizLOGOS wyznacza się parametry ruchu i współrzędne sił na podstawie wykresu położenia ruchomej platformy.",
  own:{
    name:"Drgania platformy pomiarowej",source:"fizLOGOS · wiązka D01",img:"d01",
    alt:"Pozioma platforma na sprężystym zawieszeniu; wykres wychylenia o amplitudzie 12,5 cm, z maksimami w chwilach 0 i π/2 s oraz minimum w chwili π/4 s.",
    intro:"Platforma pomiarowa o masie 0,30 kg porusza się bez tarcia wzdłuż poziomej osi x, której początek znajduje się w położeniu równowagi. Sprężyste zawieszenie zapewnia siłę wypadkową F_{w x} = −kx. Wykres przedstawia jej wychylenie x(t). Oś czasu jest wyskalowana w sekundach, a oś wychylenia w centymetrach.",
    tasks:[
      openTask("1.1","Okres i częstość kołowa","Odczytaj okres drgań, podaj go w sekundach z dokładnością do 0,001 s i wyznacz częstość kołową.",[
        num("T",1.571,"s",{"0.785":"Odcinek od maksimum do minimum odpowiada połowie okresu.","3.142":"Odczytano czas dwóch pełnych drgań."},0.002),
        num("ω",4,"rad/s",{"0.637":"Obliczono częstotliwość f zamiast częstości kołowej.","8":"Użyto połowy okresu zamiast pełnego okresu."},0.02)],2,
        "T = π/2 s ≈ 1,571 s. ω = 2π/T = 4 rad/s.",
        [],"Odczytaj odstęp między maksimami o tym samym znaku i zastosuj ω = 2π/T.","I.7, V.3, V.4"),
      openTask("1.2","Maksymalna prędkość i przyspieszenie","Oblicz maksymalne wartości prędkości i przyspieszenia platformy.",[
        num("v_max",0.5,"m/s",{"50":"Amplitudę w centymetrach podstawiono jak w metrach.","2":"Obliczono a_max zamiast v_max."},0.005),
        num("a_max",2,"m/s²",{"0.5":"Użyto ωA zamiast ω²A.","200":"Amplitudę podstawiono w centymetrach zamiast w metrach."},0.02)],2,
        "A = 12,5 cm = 0,125 m. v_max = ωA = 4·0,125 m/s = 0,50 m/s. a_max = ω²A = 16·0,125 m/s² = 2,0 m/s².",
        [],"Z wykresu odczytaj amplitudę, a z okresu wyznacz ω.","I.7, V.3, V.4"),
      openTask("1.3","Współrzędne przyspieszenia i siły","W chwili t = π/12 s oblicz współrzędną przyspieszenia i współrzędną siły wypadkowej. Na podstawie znaków określ zwrot siły i uzasadnij, czy platforma wtedy przyspiesza, czy zwalnia w sensie zmiany wartości prędkości.",[
        num("a_x",-1,"m/s²",{"1":"Pominięto znak minus w a_x = −ω²x.","-2":"Użyto amplitudy zamiast chwilowego wychylenia."},0.02),
        num("F_{w x}",-0.3,"N",{"0.3":"Pominięto ujemny znak współrzędnej przyspieszenia.","-0.6":"Użyto maksymalnej wartości przyspieszenia zamiast chwilowej."},0.005)],2,
        "x = 0,125 cos(4·π/12) m = 0,0625 m. a_x = −16·0,0625 m/s² = −1 m/s². F_{w x} = 0,30·(−1) N = −0,30 N. Wykres x(t) opada, więc v_x jest ujemna; siła i prędkość mają ten sam zwrot (w lewo), dlatego wartość prędkości rośnie.",
        [],"Odczytaj znak nachylenia wykresu i oblicz chwilowe wychylenie z funkcji cosinus.","I.7, II.13, V.2, V.3, V.4")
    ]
  }
});
```

:::rysunek d01
Dwa panele. Górny: platforma jako prostokąt 6 × 3 cm na poziomej prowadnicy, środek na x = 0, lekkie sprężyste zawieszenie przytwierdzone po obu stronach do nieruchomych ram; oś x w prawo, przerywana linia równowagi. Dolny: wykres x [cm] od −15 do +15, podziałka 2,5 cm; t [s] od 0 do π, znaczniki 0, π/8, π/4, 3π/8, π/2, 5π/8, 3π/4, 7π/8, π. Gładka krzywa x = 12,5 cos(4t) cm. Maksima (0;12,5), (π/2;12,5), (π;12,5); minima (π/4;−12,5), (3π/4;−12,5); zera w pozostałych wskazanych ćwiartkach okresu. Dodatkowy znacznik π/12 na osi czasu i delikatna pionowa linia pomocnicza do krzywej (rzędna 6,25 cm, nie podpisywać jej liczbowo). Nie rysować wektorów sił w tym punkcie.
:::

```javascript
Object.assign(bundles.find(b=>b.code==="D2"),{
  transfer:"W CKE łączy się wykresy sił i okres sprężyny z pomiarem statycznym, a w wiązce fizLOGOS porównuje się sprężynowy czujnik siły z wahadłem użytym do pomiaru g.",
  own:{
    name:"Czujnik sprężynowy i wahadło",source:"fizLOGOS · wiązka D02",img:"d02",
    alt:"Pionowa sprężyna czujnika z osią z zwróconą w dół od długości swobodnej oraz wahadło o długości 1,00 m wychylone o 5 stopni.",
    intro:"W pracowni badane są dwa przyrządy. Ruchoma część pionowego czujnika sprężynowego ma masę 0,50 kg, a sprężyna współczynnik k = 50 N/m. Oś z jest zwrócona w dół, z = 0 odpowiada długości swobodnej sprężyny. W badanym zakresie sprężyna pozostaje rozciągnięta lub ma długość swobodną. Do obliczeń dla czujnika przyjmij g = 9,81 m/s². Drugim przyrządem jest wahadło matematyczne o długości 1,00 m, wychylane o około 5°. Zmierzono czasy 20 pełnych drgań: 39,8 s, 40,0 s i 40,2 s. W obu układach pomijamy opory i masę elementów sprężystych lub nici.",
    tasks:[
      openTask("2.1","Współrzędne sił i równowaga","Oblicz położenie równowagi z_0 w centymetrach oraz współrzędne siły wypadkowej dla z = 4 cm i z = 12 cm. Naszkicuj wykresy współrzędnych siły sprężystości, ciężkości i siły wypadkowej od z = 0 do z = 12 cm.",[
        num("z_0",9.81,"cm",{"0.0981":"Podano metry zamiast centymetrów.","19.62":"W warunku równowagi przyjęto masę 1 kg zamiast 0,50 kg."},0.03),
        num("F_{w z}(4 cm)",2.905,"N",{"6.905":"Dodano wartości sił zamiast współrzędnych.","-2.905":"Odwrócono znak wypadkowej względem osi skierowanej w dół."},0.02),
        num("F_{w z}(12 cm)",-1.095,"N",{"10.905":"Dodano wartości sił zamiast współrzędnych.","1.095":"Podano wartość siły zamiast jej ujemnej współrzędnej."},0.02)],3,
        "F_{g z} = +mg = +4,905 N. F_{s z} = −kz. F_{w z} = mg − kz. z_0 = mg/k = 0,0981 m = 9,81 cm. Dla z = 0,04 m: F_{w z} = 4,905 − 2 = 2,905 N; dla z = 0,12 m: F_{w z} = 4,905 − 6 = −1,095 N. Wykres F_g jest poziomy na +4,905 N; F_s biegnie od (0;0) do (12;−6), F_w od (0;4,905) do (12;−1,095), jeśli z podano w cm.",
        [],"Najpierw zapisz znaki sił dla osi skierowanej w dół. W równowadze ich suma wynosi zero.","I.6, I.7, II.13, V.1, V.2"),
      openTask("2.2","Okres drgań czujnika","Oblicz okres swobodnych drgań czujnika. Następnie oblicz okres po czterokrotnym zwiększeniu sztywności przy niezmienionej masie.",[
        num("T",0.628,"s",{"0.1":"Pominięto czynnik 2π.","6.283":"Przyjęto k = 0,50 N/m zamiast 50 N/m."},0.004),
        num("T_nowy",0.314,"s",{"0.157":"Przyjęto odwrotną proporcjonalność okresu do k zamiast do √k.","1.257":"Zwiększenie sztywności pomylono ze zwiększeniem masy."},0.004)],2,
        "T = 2π√(0,50/50) s = 0,2π s ≈ 0,628 s. Przy k_nowy = 4k okres skraca się √4 = 2 razy, więc T_nowy ≈ 0,314 s.",
        [],"Okres zależy od pierwiastka z ilorazu m/k.","V.5"),
      openTask("2.3","Pomiar przyspieszenia ziemskiego wahadłem","Wyznacz średni okres drgań wahadła, a następnie oszacuj g z długości i okresu. Podaj g do dwóch miejsc po przecinku.",[
        num("T",2,"s",{"40":"Podano średni czas 20 drgań zamiast okresu.","1":"Policzono każde przejście przez równowagę jako pełny cykl (40 zamiast 20 cykli)."},0.005),
        num("g",9.87,"m/s²",{"0.25":"Pominięto czynnik 4π² we wzorze g = 4π²l/T².","19.74":"Nie podniesiono okresu do kwadratu w mianowniku.","0.0247":"Użyto średniego czasu 20 cykli zamiast okresu jednego cyklu."},0.015)],2,
        "Średni czas 20 drgań: (39,8 + 40,0 + 40,2)/3 s = 40,0 s. T = 40,0/20 s = 2,00 s. g = 4π²l/T² = 4π²·1,00/4 m/s² = π² m/s² ≈ 9,87 m/s². Jest to oszacowanie z podanych pomiarów, nie wartość przyjęta do zadania o czujniku.",
        [],"Uśrednij czasy, podziel przez liczbę cykli, a potem przekształć wzór na okres wahadła.","I.7, I.13, I.15, V.5, V.8e")
    ]
  }
});
```

:::rysunek d02
Dwa panele. Lewy: pionowa sprężyna zamocowana na statywie. Oś z [cm] w dół, zero na wysokości dolnego końca sprężyny o długości swobodnej 20 cm. Podziałka od 0 do 12 cm co 2 cm. Przerywany kontur dolnego końca przy z = 0 oraz dwa położenia ruchomej części w postaci symboli o środku na z = 4 i z = 12 cm (osobne boczne kolumny ze wspólnymi poziomami odniesienia). Długości sprężyny 24 i 32 cm. Nie zaznaczać z_0 ani wektorów sił. Prawy: wahadło z punktem O, przerywaną pionową nicią równowagi i ciągłą nicią długości 1,00 m nachyloną o 5° w prawo od pionu; środek kulki na końcu nici, wymiar l od O do środka. Łuk toru symetryczny od −5° do +5°. Obok tabela z nagłówkami seria, n, czas [s] oraz wierszami 1/20/39,8; 2/20/40,0; 3/20/40,2. Bez obliczonych wartości T i g.
:::

```javascript
Object.assign(bundles.find(b=>b.code==="D3"),{
  transfer:"W CKE wyznacza się największe ściśnięcie podczas zderzenia, a w wiązce fizLOGOS odtwarza się początkowe ściśnięcie sprężyny z rozdzielenia dwóch uczestników i analizuje ich siły oraz ruch względny.",
  own:{
    name:"Rozdzielenie platform na lodzie",source:"fizLOGOS · wiązka D03",img:"d03",
    alt:"Dwie platformy ślizgowe A i B o masach 40 kg i 60 kg, początkowo nieruchome z zablokowaną sprężyną pomiędzy nimi; po zwolnieniu blokady A porusza się w lewo z prędkością 3 m/s, B w prawo.",
    intro:"Na poziomym lodzie dwie platformy ślizgowe wraz z obciążeniem mają masy m_A = 40 kg i m_B = 60 kg. Są początkowo nieruchome. Między nimi znajduje się ściśnięty, lekki moduł sprężynowy o k = 15 000 N/m, utrzymywany przez idealną blokadę wewnętrzną. Po zwolnieniu blokady sprężyna rozpycha platformy. W chwili, gdy osiąga długość swobodną, przestaje na nie działać i platformy rozdzielają się. Zmierzono wtedy prędkość platformy A: 3 m/s w lewo. Przyjmij oś x skierowaną w prawo, brak tarcia, pomijalną masę sprężyny i brak strat energii przy zwolnieniu blokady.",
    tasks:[
      openTask("3.1","Pęd i prędkość względna","Oblicz współrzędną prędkości platformy B po rozdzieleniu i współrzędną prędkości B względem A.",[
        num("v_B",2,"m/s",{"-2":"Przyjęto ten sam zwrot prędkości obu platform.","3":"Założono równe wartości prędkości mimo różnych mas i zerowego całkowitego pędu."},0.02),
        num("v_{B/A}",5,"m/s",{"-5":"Odjęto v_B od v_A zamiast v_A od v_B.","-1":"Dodano współrzędne prędkości zamiast obliczyć ich różnicę."},0.02)],2,
        "Początkowy pęd jest zerowy. 40·(−3) + 60·v_B = 0, więc v_B = 2 m/s. v_{B/A} = v_B − v_A = 2 − (−3) = 5 m/s.",
        [],"Zapisz zasadę zachowania pędu ze znakami, a potem odejmij współrzędne prędkości.","II.1, II.3, II.15"),
      openTask("3.2","Energia i początkowe ściśnięcie","Oblicz energię początkowo zgromadzoną w module sprężynowym i jego początkowe ściśnięcie w centymetrach.",[
        num("E_s",300,"J",{"180":"Uwzględniono tylko energię kinetyczną platformy A.","120":"Uwzględniono tylko energię kinetyczną platformy B.","600":"Pominięto czynnik 1/2 we wzorach na energie kinetyczne."},0.5),
        num("Δl",20,"cm",{"0.2":"Podano metry zamiast centymetrów.","14.142":"Pominięto czynnik 2 przy przekształcaniu E_s = k(Δl)²/2."},0.1)],2,
        "E_s = 40·3²/2 + 60·2²/2 J = 180 J + 120 J = 300 J. |Δl| = √(2E_s/k) = √(600/15000) m = 0,20 m = 20 cm.",
        [],"Przy rozdzieleniu sprężyna ma długość swobodną. Uwzględnij energie kinetyczne obu platform.","II.20, V.6"),
      openTask("3.3","Siły podczas rozprężania","Gdy ściśnięcie sprężyny zmaleje do połowy początkowego, oblicz współrzędną siły działającej na A i współrzędną przyspieszenia B. Uzasadnij, dlaczego wartości sił na obie platformy są równe mimo różnych przyspieszeń.",[
        num("F_{s A}",-1500,"N",{"1500":"Podano wartość siły zamiast współrzędnej skierowanej w lewo.","-3000":"Użyto początkowego ściśnięcia zamiast połowy."},2),
        num("a_B",25,"m/s²",{"37.5":"Podzielono siłę przez masę A zamiast masy B.","-25":"Siła na B jest skierowana w prawo, zgodnie z osią x."},0.1)],2,
        "Wartość siły sprężystości wynosi 15000·0,10 N = 1500 N. F_{s A} = −1500 N, F_{s B} = +1500 N. a_B = 1500/60 m/s² = 25 m/s². Siły na końcach lekkiej sprężyny mają równe wartości i przeciwne zwroty, lecz przyspieszenia zależą również od mas platform.",
        [],"Zastosuj prawo Hooke'a do aktualnego odkształcenia, a II zasadę dynamiki do właściwej platformy.","II.13, V.1")
    ]
  }
});
```

:::rysunek d03
Trzy poziome panele ze wspólną osią x w prawo; płaszczyzna lodu jako pozioma linia. Platformy jako zaokrąglone prostokąty o wymiarach graficznych 4 × 2 cm, podpisy A (40 kg), B (60 kg). Między wewnętrznymi krawędziami moduł sprężynowy, jego swobodna długość graficzna 4 cm. Panel 1: wewnętrzne krawędzie przy x = −1 i +1 cm graficznie, sprężyna ściśnięta do 2 cm graficznych, symbol wewnętrznej blokady, podpisy v_A = v_B = 0. Panel 2: krawędzie przy x = −1,6 i +1,4 cm graficznie, długość 3 cm (połowa początkowego odkształcenia, skala umowna, nie podpisywać rzeczywistego ściśnięcia), brak blokady. Panel 3: platformy rozdzielone od swobodnej sprężyny, krawędzie przy x = −3,4 i +2,6 cm; sprężyna od x = −2,4 do +1,6 cm. Nad A strzałka prędkości w lewo z podpisem v_A = −3 m/s, nad B strzałka w prawo z podpisem v_B bez wartości; strzałki graficzne nie w skali, aby nie sugerować odpowiedzi. Rysunek nie przedstawia położenia środka masy sprężyny ani jej dalszego ruchu po rozdzieleniu. Brak podanych długości liczbowych i sił.
:::

# E. Kontrola rachunkowa i techniczna

## E.1 Rachunki wstępów

| Sekcja | Rachunek niezależny | Wynik |
| --- | --- | --- |
| 1.1 | −150·12/1000 | −1,8 N |
| 1.2 | 1/5; 2π·5; −2π·5·0,05 | 0,20 s; 10π rad/s; −π/2 rad |
| 1.2 | 1/4; 1/(2·4) | 0,25 s; 0,125 s |
| 1.3 | cos i sin dla faz 0, π/2, π, 3π/2, 2π | Tabela zgodna z x, v_x i a_x; ostatni punkt wykresu (t/T = 1,25) daje 0, −1, 0 |
| 1.3 | −50²·0,002; 50·0,004 | −5 m/s²; 0,20 m/s; błędny znak +5 m/s² |
| 1.3 | 0,008·cos(π/3); −20·0,008·sin(π/3) | 0,004 m; −0,138564 m/s |
| 2.1 | 30 − 20 (rysunek); 6/(0,21−0,18); 0,18 + 10/200 | 10 cm; 200 N/m; 0,23 m |
| 2.1 | 200·0,015 | 3 N |
| 2.2 | 0,30√(0,80/0,20); 0,60/√9 | 0,60 s; 0,20 s |
| 2.2 | 0,40√(1/16) | 0,10 s |
| 2.3 | 9,81·2²/(4π²) | 0,993961 m = 99,3961 cm |
| 2.3 | √(g/(g/4)) | 2 |
| 2.3 rysunek | 100 sin 8°; 100 cos 8°; 30 sin 8° | 13,9173 cm; 99,0268 cm; 4,1752 cm |
| 2.4 | (0,96+1,02+1,02)/3; 1,02−0,96 | 1,00 s; 0,06 s |
| 2.4 | 4π²/4,00; (4−1)/(1−0,25) | 9,869604 m/s²; nachylenie 4 s²/m |
| 2.4 | odstęp między kolejnymi przejściami przez równowagę w przeciwnych kierunkach | T/2 |
| 2.5 | brak rachunku liczbowego; opis jakościowy | Zgodny z modelem rezonansu |
| 3.1 | 120·0,06; 120·0,06²/2; 7,2·0,06; 3² | 7,2 N; 0,216 J; błędne 0,432 J; czynnik 9 |
| 3.2 | (−4/8)²; 0,32/4; 0,32−0,08; 1−(1/3)² | 1/4; 0,08 J; 0,24 J; 8/9 |
| 3.2 | 0,50·(1−0,6²) | 0,32 J |
| 3.2 rysunek | dla x/A = ±0,5: 0,5² i 1−0,5² | 0,25 i 0,75 |
| 3.3 | 2·4+3·(−1); −1−4; 8+3 | +5 kg·m/s; −5 m/s; błędne 11 kg·m/s |
| 3.4 | √(2·0,80/0,40); 0,40·2 | 2 m/s; 0,80 kg·m/s |
| 3.4 rysunek | 1+0; 0,75+0,25; 1+0 | W każdym stanie 1 |

## E.2 Rachunki wiązek autorskich

| Podzadanie | Rachunek kontrolny | Wynik |
| --- | --- | --- |
| D01 · 1.1 | π/2; 2π/(π/2) | 1,570796 s; 4 rad/s |
| D01 · 1.2 | 4·0,125; 16·0,125 | 0,5 m/s; 2 m/s² |
| D01 · 1.3 | cos(π/3) = 1/2; −16·0,125/2; 0,30·(−1) | x = 0,0625 m; a_x = −1 m/s²; F = −0,30 N |
| D01 · 1.3 | −4·0,125·sin(π/3) | v_x ≈ −0,433 m/s, a_x i v_x zgodne, wartość prędkości rośnie |
| D02 · 2.1 | 0,50·9,81/50·100; 4,905−50·0,04; 4,905−50·0,12 | 9,81 cm; 2,905 N; −1,095 N |
| D02 · 2.2 | 2π√(0,50/50); 2π√(0,50/200) | 0,628319 s; 0,314159 s |
| D02 · 2.3 | (39,8+40+40,2)/(3·20); 4π²·1/2² | 2 s; 9,869604 m/s² |
| D03 · 3.1 | −40·(−3)/60; 2−(−3) | +2 m/s; +5 m/s |
| D03 · 3.2 | 40·9/2+60·4/2; √(2·300/15000)·100 | 300 J; 20 cm |
| D03 · 3.3 | −15000·0,20/2; +15000·0,10/60 | −1500 N; +25 m/s² |

## E.3 Weryfikacja kluczy błędów w wiązkach autorskich

| Pole | Błędne podstawienia i wyniki |
| --- | --- |
| D01 T | π/4 ≈ 0,785; π ≈ 3,142 |
| D01 ω | 1/T ≈ 0,637; 2π/(T/2) = 8 |
| D01 v_max | 4·12,5 = 50; 16·0,125 = 2 |
| D01 a_max | 4·0,125 = 0,5; 16·12,5 = 200 |
| D01 a_x | +16·0,0625 = 1; −16·0,125 = −2 |
| D01 F_w | +0,3·1 = 0,3; 0,3·(−2) = −0,6 |
| D02 z_0 | 4,905/50 = 0,0981 m; 1·9,81/50·100 = 19,62 cm |
| D02 F_w (4 cm) | 4,905+2 = 6,905; 2−4,905 = −2,905 |
| D02 F_w (12 cm) | 4,905+6 = 10,905; 6−4,905 = 1,095 |
| D02 T | √(0,50/50) = 0,1; 2π√(0,50/0,50) ≈ 6,283 |
| D02 T_nowy | 0,628319/4 ≈ 0,157; 2·0,628319 ≈ 1,257 |
| D02 T wahadła | (39,8+40+40,2)/3 = 40; 40/40 = 1 |
| D02 g | 1/2² = 0,25; 4π²/2 ≈ 19,74; 4π²/40² ≈ 0,0247 |
| D03 v_B | −120/60 = −2; przyjęcie wartości v_B równej wartości v_A daje 3 |
| D03 v_{B/A} | −3−2 = −5; 2+(−3) = −1 |
| D03 E_s | 40·9/2 = 180; 60·4/2 = 120; 40·9+60·4 = 600 |
| D03 Δl | √(600/15000) = 0,2 m; √(300/15000)·100 ≈ 14,142 cm |
| D03 F_s | +15000·0,1 = 1500; −15000·0,2 = −3000 |
| D03 a_B | 1500/40 = 37,5; −1500/60 = −25 |

## E.4 Rachunki kontrolne CKE

- Maj 2024 · 3.1: F, P, P. Wartości przyspieszenia dla t = 0,2 i 0,4 s wynoszą 0,6·2π/0,4 ≈ 9,425 m/s², dla 0,5 s zero. Energie przy 0,1 i 0,3 s: 0,1·0,6²/2 = 0,018 J.
- Maj 2024 · 3.2: F_s > F_g, zwroty przeciwne, poprawna relacja długości wektorów. 3.3: 0,1·(9,81+0,6·2π/0,4) ≈ 1,923478 N.
- Czerwiec 2024 · 3.1: F, F, P. 3.2: 0,10·0,25 = 0,025 N; 1/3,2 = 0,3125 Hz. 3.3: 0,25·3,2/(2π) ≈ 0,127324 m/s.
- Czerwiec 2025 · 5.1: k = 1/0,05 = 20 N/m; F_s(0) = 2 N, F_c = −1 N, F_w(0) = 1 N i F_w(0,10 m) = −1 N. 5.2: 2π√(0,05/9,81) ≈ 0,448570 s.
- Czerwiec 2023 · 4.1: 11,2/0,56 = 20. 4.2: 4π²·0,078/0,56² ≈ 9,819249 m/s².
- Czerwiec 2026 · 3.1: P, P. 3.2: v_2 = v_1/2, Δx_max = v_1√(m/(2k)), kontrola 10 cm, jak w C.4.

## E.5 Zakres kontroli technicznej

- Cztery bloki JavaScript uruchomiono w Node.js v22.16.0 z zastępczymi funkcjami `num` i `openTask` oraz tablicą `bundles` zawierającą D1–D3. Sprawdzono składnię, 9 argumentów każdego wywołania `openTask`, 12 obiektów coachingu (po trzy wskazówki i cztery wymagane pola) oraz trzy wiązki po trzy podzadania.
- Dla wszystkich 19 pól `num` sprawdzono automatycznie każdy klucz błędnej odpowiedzi: |błąd − wynik| > tolerancja. Wynik: brak kolizji z przedziałami poprawności przy tolerancji bezwzględnej.
- Sprawdzono parowanie bloków `:::` i separatorów tabel, unikatowość kluczy rysunków, brak znaków indeksów dolnych Unicode oraz obecność dosłownych starych cytatów w dostarczonym pliku z zadaniami.
- Test jest lokalny: nie uruchamiano właściwego silnika portalu ani nie rysowano ilustracji. Przed wklejeniem należy sprawdzić, czy istnieją obiekty o kodach D1, D2 i D3. Weryfikacja jakości rysunków oraz integracji mechanizmu tolerancji z rzeczywistym `num` pozostaje po stronie wdrożenia.
- R11: powtórki są przeplatane we wstępach (siła i okres w temacie 2, faza i energia w temacie 3). Rozłożenie powtórek w czasie wymaga osobnego harmonogramu użycia portalu; nie deklaruję, że sam statyczny Markdown je realizuje.
- Zakres audytu CKE: wszystkie obliczenia sprawdzono z danych w załączniku; porównano znaczenie kodów z tekstami wymagań. Nie przeprowadzono ponownej, niezależnej kontroli wszystkich oryginalnych grafik ani wszystkich stron pięciu kluczy CKE.
