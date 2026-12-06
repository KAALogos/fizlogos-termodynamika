## Temat 1

### 1.1 Parametry stanu gazu

:::pytanie
Szczelny pojemnik z gazem ogrzano, nie zmieniając jego objętości. Dlaczego cząsteczki silniej oddziałują na ścianki?
Odpowiedź:
Przy wyższej temperaturze cząsteczki mają średnio większą energię kinetyczną ruchu postępowego. Zderzenia ze ściankami powodują większy przekaz pędu w jednostce czasu, więc ciśnienie rośnie.
:::

Stan ustalonej ilości gazu doskonałego opisują ciśnienie p, objętość V i temperatura bezwzględna T. Liczba moli gazu n pozostaje stała, jeżeli gaz nie wydostaje się z naczynia ani nie dopływa do niego z zewnątrz.

p·V = n·R·T

R ≈ 8,31 J/(mol·K) – uniwersalna stała gazowa.

:::rysunek t1-czasteczki
Dwa jednakowe sztywne naczynia z 12 cząsteczkami. W naczyniu o temperaturze 340 K strzałki prędkości są średnio dłuższe niż w naczyniu o temperaturze 280 K.
:::

| Wielkość | Jednostka SI |
|---|---|
| p | Pa |
| V | m³ |
| T | K |
| n | mol |

:::dlaczego Temperatura bezwzględna
W równaniu stanu używamy kelwinów: T = t + 273,15 K, gdy t oznacza wartość temperatury w stopniach Celsjusza. Różnica temperatur ma tę samą wartość liczbową w K i w °C, ale iloraz temperatur należy wyznaczać z wartości w kelwinach.
:::

**Przykład rozwiązany**

W szczelnym zbiorniku o objętości 0,025 m³ znajduje się 0,8 mola gazu doskonałego o temperaturze 310 K. Oblicz ciśnienie.

1. Z równania stanu: p = n·R·T/V.
2. p = 0,8·8,31·310/0,025 Pa.
3. p ≈ 82 440 Pa ≈ 82,4 kPa.

**Przykład częściowo rozwiązany**

Zbiornik o objętości 0,016 m³ zawiera gaz doskonały o ciśnieniu 95 kPa i temperaturze 305 K. Liczbę moli można wyznaczyć z n = p·V/(R·T).

:::pytanie
Podstaw dane w jednostkach SI i oblicz n.
Odpowiedź:
n = 95 000·0,016/(8,31·305) mol ≈ 0,600 mol.
:::

:::pytanie
Gaz ma temperaturę 17°C. Jaką wartość T należy podstawić do równania stanu?
Odpowiedź:
T = 290,15 K. Nie należy podstawiać liczby 17 jako temperatury bezwzględnej.
:::

### 1.2 Przemiany gazowe

:::pytanie
Gaz zamknięto w sztywnym pojemniku, a następnie umieszczono w cieplejszym otoczeniu. Który parametr stanu nie może się zmienić?
Odpowiedź:
Objętość V. Ścianki pojemnika są nieruchome.
:::

W przemianie gazowej jeden lub więcej parametrów stanu ulega zmianie. Szczególne rodzaje przemian można rozpoznać po tym, który parametr pozostaje stały.

| Przemiana | Parametr stały | Zależność dla ustalonej ilości gazu |
|---|---|---|
| Izochoryczna | V | p/T = const |
| Izobaryczna | p | V/T = const |
| Izotermiczna | T | p·V = const |

**Przykład rozwiązany**

Gaz znajduje się w cylindrze z ruchomym tłokiem. Stałe obciążenie i stałe ciśnienie atmosferyczne zapewniają niezmienne ciśnienie gazu podczas powolnego ogrzewania. Gaz ma początkowo temperaturę 275 K i objętość 2,8 dm³. Oblicz temperaturę, przy której objętość wyniesie 3,92 dm³.

1. Ciśnienie jest stałe: jest to przemiana izobaryczna.
2. Z równania stanu V₁/T₁ = V₂/T₂.
3. T₂ = T₁·V₂/V₁ = 275·3,92/2,8 K = 385 K.

:::dlaczego Stałe ciśnienie
Ruchomy tłok sam w sobie nie gwarantuje stałego ciśnienia. Potrzebne jest stałe ciśnienie zewnętrzne oraz powolna przemiana, w której ciśnienie gazu jest w przybliżeniu równe ciśnieniu zewnętrznemu.
:::

**Przykład częściowo rozwiązany**

W sztywnym naczyniu ciśnienie gazu wzrosło ze 112 kPa do 126 kPa. Początkowa temperatura wynosiła 288 K.

:::pytanie
Uzupełnij T₂ = 288·(…/…) K. Oblicz temperaturę końcową.
Odpowiedź:
T₂ = 288·126/112 K = 324 K. Stała objętość pozwala wykorzystać proporcjonalność p do T.
:::

:::pytanie
Cylinder z gazem pozostaje w kontakcie z dużą kąpielą wodną o stałej temperaturze. Tłok przesuwa się bardzo powoli, a temperatura gazu nie zmienia się. Jak nazywa się ta przemiana?
Odpowiedź:
Przemiana izotermiczna. Rozpoznajemy ją po stałej temperaturze, niezależnie od zmian ciśnienia i objętości.
:::

### 1.3 Wykres p(T) i objętość gazu

:::pytanie
Czy pionowa odległość punktu od osi temperatury na wykresie p(T) przedstawia objętość gazu?
Odpowiedź:
Nie. Przedstawia ciśnienie zgodnie ze skalą osi pionowej. Objętość nie jest na tym wykresie współrzędną.
:::

Na osi poziomej wykresu p(T) odkładamy temperaturę bezwzględną T, na pionowej – ciśnienie p. Każdy punkt odpowiada stanowi gazu, a niekoniecznie określonej chwili pomiaru.

Dla ustalonej liczby moli:

p = (n·R/V)·T

Przy stałej objętości wykres jest prostą, której przedłużenie przechodzi przez początek układu współrzędnych. Współczynnik kierunkowy tej prostej wynosi n·R/V. Zatem przy tej samej ilości gazu większej objętości odpowiada mniejsze nachylenie izochory. Ogólna zależność pozwalająca wyznaczać objętość to V = n·R·T/p.

:::rysunek t1-izochory
Wykres p(T) z dwiema prostymi przez początek układu: V₁ przez (200 K; 100 kPa), V₂ przez (200 K; 60 kPa). Prosta V₁ jest bardziej stroma.
:::

**Przykład rozwiązany**

Dla dwóch sztywnych zbiorników z taką samą liczbą moli gazu otrzymano powyższe proste. Który zbiornik ma większą objętość?

1. Nachylenie izochory V₁ jest większe od nachylenia izochory V₂.
2. Współczynnik kierunkowy n·R/V jest odwrotnie proporcjonalny do V przy ustalonym n.
3. V₂ > V₁. Zbiornik oznaczony V₂ ma większą objętość.

:::dlaczego Znaczenie nachylenia
Nachylenie prostej izochory ma jednostkę Pa/K. Nie jest ono ani objętością, ani szybkością ogrzewania. Dotyczy zależności między ciśnieniem a temperaturą, a nie zależności od czasu.
:::

**Przykład częściowo rozwiązany**

Dwie izochory dla tej samej ilości gazu mają współczynniki kierunkowe 0,38 kPa/K i 0,62 kPa/K.

:::pytanie
Uzupełnij: większej objętości odpowiada izochora o nachyleniu … . Wyjaśnij dlaczego.
Odpowiedź:
0,38 kPa/K, ponieważ współczynnik kierunkowy n·R/V maleje ze wzrostem objętości przy stałej liczbie moli.
:::

:::pytanie
Na wykresie p(T) prosta ma stałe nachylenie, ale jej przedłużenie nie przechodzi przez początek układu. Czy może przedstawiać izochorę ustalonej ilości gazu doskonałego?
Odpowiedź:
Nie, jeżeli obie osie są liniowe, temperatura jest podana w kelwinach, a ciśnienie jest ciśnieniem bezwzględnym. Izochora musi spełniać zależność p = const·T.
:::

### 1.4 Ciepło molowe przy stałej objętości

:::pytanie
Gaz ogrzewa się w sztywnym zbiorniku. Czy może wykonać pracę objętościową na nieruchomych ściankach?
Odpowiedź:
Nie. Siły działają na ścianki, ale granica układu się nie przesuwa.
:::

Ciepło molowe przy stałej objętości Cᵥ określa, ile ciepła należy dostarczyć jednemu molowi gazu, aby zwiększyć jego temperaturę o 1 K przy stałej objętości. Jednostką jest J/(mol·K).

Dla gazu doskonałego o stałym Cᵥ:

ΔU = n·Cᵥ·ΔT

W przemianie izochorycznej W = 0, dlatego z pierwszej zasady termodynamiki ΔU = Q + W wynika:

Qᵥ = n·Cᵥ·ΔT

**Przykład rozwiązany**

Do 0,7 mola gazu w sztywnym naczyniu dostarczono 294 J ciepła. Cᵥ = 21 J/(mol·K). Oblicz przyrost temperatury.

1. Objętość jest stała, więc Qᵥ = n·Cᵥ·ΔT.
2. ΔT = Qᵥ/(n·Cᵥ).
3. ΔT = 294/(0,7·21) K = 20 K.

:::dlaczego Energia wewnętrzna i ciepło
Wzór ΔU = n·Cᵥ·ΔT stosujemy do zmiany energii wewnętrznej gazu doskonałego o stałym Cᵥ również wtedy, gdy jego objętość się zmienia. Zapis Q = n·Cᵥ·ΔT dotyczy tutaj przemiany izochorycznej. Nie należy utożsamiać tych dwóch wielkości we wszystkich przemianach.
:::

**Przykład częściowo rozwiązany**

0,9 mola gazu o Cᵥ = 24 J/(mol·K) w sztywnym zbiorniku otrzymuje 367,2 J ciepła.

:::pytanie
Uzupełnij ΔT = …/(0,9·24) K. Oblicz przyrost temperatury.
Odpowiedź:
ΔT = 367,2/(0,9·24) K = 17 K.
:::

:::pytanie
Wartość Cᵥ wynosi 21 J/(mol·K). Czy jest to energia potrzebna do ogrzania 1 kg gazu o 1 K?
Odpowiedź:
Nie. Cᵥ odnosi się do jednego mola gazu, a nie do jednego kilograma.
:::

### 1.5 Ciepło molowe przy stałym ciśnieniu

:::pytanie
Gaz ogrzewa się w cylindrze pod ruchomym tłokiem przy stałym ciśnieniu. Czy cała dostarczona energia musi pozostać w gazie?
Odpowiedź:
Nie. Część energii gaz przekazuje otoczeniu, przesuwając tłok.
:::

Ciepło molowe przy stałym ciśnieniu Cₚ określa ilość ciepła potrzebną do ogrzania jednego mola gazu o 1 K przy stałym ciśnieniu.

Qₚ = n·Cₚ·ΔT

Dla gazu doskonałego obowiązuje zależność Mayera:

Cₚ = Cᵥ + R

:::rysunek t1-cp
Cylinder z obciążonym tłokiem: ciepło Q dopływa do gazu, gaz zwiększa energię wewnętrzną ΔU i wykonuje pracę Wg. Obok podział Q na ΔU i Wg.
:::

:::dlaczego Zależność Mayera
Przy stałym ciśnieniu p·ΔV = n·R·ΔT. Pierwsza zasada w konwencji ΔU = Q + W, gdzie W = −Wg, daje Q = ΔU + Wg. Dla gazu doskonałego ΔU = n·Cᵥ·ΔT i Wg = n·R·ΔT. Stąd Qₚ = n·(Cᵥ + R)·ΔT. Przy stałym ciśnieniu część ciepła podczas ogrzewania pokrywa pracę gazu, dlatego Cₚ jest większe od Cᵥ.
:::

**Przykład rozwiązany**

W doświadczeniu zmierzono Cₚ gazu doskonałego: 30,5 J/(mol·K). Oblicz Cᵥ.

1. Cₚ = Cᵥ + R.
2. Cᵥ = Cₚ − R.
3. Cᵥ = (30,5 − 8,31) J/(mol·K) = 22,19 J/(mol·K).

**Przykład częściowo rozwiązany**

Przy stałym ciśnieniu 0,55 mola gazu o Cₚ = 29 J/(mol·K) pobiera 478,5 J ciepła.

:::pytanie
Oblicz przyrost temperatury. Uzupełnij ΔT = …/(0,55·29) K.
Odpowiedź:
ΔT = 478,5/(0,55·29) K = 30 K.
:::

**Analiza błędu**

Dla tego samego gazu podano Cₚ = 25 J/(mol·K) i Cᵥ = 33,31 J/(mol·K).

:::pytanie
Czy wartości są zgodne z zależnością Mayera? Wskaż błąd.
Odpowiedź:
Nie. Cₚ powinno być większe od Cᵥ o R, a nie mniejsze. Przy Cₚ = 25 J/(mol·K) wartość Cᵥ wynosi około 16,69 J/(mol·K).
:::

### 1.6 Bilans energii i znaki wielkości

:::pytanie
Gaz pobiera ciepło, ale jego temperatura maleje. Czy jest to możliwe?
Odpowiedź:
Tak. Gaz może przekazać otoczeniu przez pracę więcej energii, niż pobrał w postaci ciepła.
:::

Dla ustalonej ilości gazu doskonałego rozpatrujemy wymianę ciepła i pracę objętościową. Pierwsza zasada termodynamiki ma postać:

ΔU = Q + W

W = −Wg

| Znak | Q | W | Wg |
|---|---|---|---|
| + | Gaz pobiera ciepło netto | Energia przez pracę dopływa do gazu | Energia przez pracę odpływa od gazu |
| − | Gaz oddaje ciepło netto | Energia przez pracę odpływa od gazu | Energia przez pracę dopływa do gazu |
| 0 | Brak wymiany ciepła netto | Zerowa praca netto | Zerowa praca netto |

Znak ΔU wynika z całego bilansu. Dla ustalonej ilości gazu doskonałego jest taki sam jak znak zmiany temperatury. W izotermicznej przemianie tego gazu ΔU = 0. Nie oznacza to automatycznie, że Q i W są osobno równe zeru.

**Przykład rozwiązany**

Podczas powolnego sprężania gazu w izolowanym cieplnie cylindrze otoczenie wykonuje nad nim pracę 63 J. Oblicz ΔU.

1. Izolacja cieplna oznacza Q = 0.
2. Energia przez pracę dopływa do gazu, więc W = +63 J.
3. ΔU = 0 + 63 J = +63 J. Temperatura gazu wzrasta.

**Przykład częściowo rozwiązany**

W innym doświadczeniu gaz ma Q = 0 i Wg = +42 J.

:::pytanie
Uzupełnij W oraz ΔU. Ustal kierunek zmiany temperatury.
Odpowiedź:
W = −42 J; ΔU = −42 J. Temperatura maleje.
:::

:::pytanie
Na podstawie samego wzrostu temperatury gazu można ustalić znak ΔU. Czy można z niego ustalić także znak Q? Uzasadnij odpowiedź.
Odpowiedź:
Nie. Wzrost temperatury wskazuje dodatnią zmianę energii wewnętrznej, ale gaz mógł otrzymać energię przez pracę. Do ustalenia Q potrzebne są dodatkowe informacje o wymianie energii.
:::

## Temat 2

### 2.1 Bilans cieplny

:::pytanie
Metalowa łyżka włożona do ciepłej wody nagrzewa się. Skąd pochodzi energia przekazana łyżce?
Odpowiedź:
Z wody i ewentualnie z innych cieplejszych elementów otoczenia. Energia jest przekazywana w postaci ciepła wskutek różnicy temperatur.
:::

Ciepło to energia przekazywana między układami wskutek różnicy temperatur. Samorzutnie ciepło przepływa od ciała o wyższej temperaturze do ciała o niższej temperaturze. Przekazywanie ciepła może zmieniać temperaturę lub stan skupienia substancji.

W układzie izolowanym od otoczenia, w którym nie wykonuje się pracy i nie zachodzą inne transfery energii, energia oddana przez jedno ciało jest równa energii pobranej przez drugie.

Q₁ + Q₂ = 0

Przyjmujemy Q > 0 dla ciała pobierającego ciepło i Q < 0 dla ciała oddającego ciepło. Gdy używamy dodatnich wartości bezwzględnych, zapisujemy Qodd = Qpob.

:::rysunek t2-ciala
Układ izolowany: ciało A o temperaturze 65°C przekazuje ciepło ciału B o temperaturze 18°C. Q₁ < 0, Q₂ > 0.
:::

**Przykład rozwiązany**

Gorący metal przekazuje chłodniejszej cieczy 750 J ciepła. Układ jest izolowany od otoczenia.

1. Metal oddaje energię, więc Qmetal = −750 J.
2. Ciecz pobiera energię, więc Qciecz = +750 J.
3. Bilans: −750 J + 750 J = 0 J.

:::dlaczego Bilans układu
Ciepło oddane przez jedno ciało nie znika. Jeżeli układ jest izolowany i nie zachodzą inne transfery energii, tę samą ilość energii otrzymuje drugie ciało. W rzeczywistym doświadczeniu część energii może trafić także do naczynia lub otoczenia.
:::

:::pytanie
W izolowanym układzie jedno ciało oddało 470 J, a drugie i trzecie pobrały odpowiednio 150 J oraz nieznaną ilość ciepła. Oblicz ciepło pobrane przez trzecie ciało.
Odpowiedź:
−470 J + 150 J + Q₃ = 0, więc Q₃ = +320 J.
:::

### 2.2 Ciepło właściwe

:::pytanie
Dwie próbki o tej samej temperaturze i takiej samej masie są wykonane z różnych materiałów. Każda pobiera tyle samo energii. Czy ich temperatury muszą wzrosnąć o tę samą wartość?
Odpowiedź:
Nie. Przyrost temperatury zależy również od ciepła właściwego materiału.
:::

Ciepło właściwe c określa ilość energii potrzebną do ogrzania 1 kg substancji o 1 K w określonych warunkach, bez zmiany stanu skupienia. Jego jednostką jest J/(kg·K).

Jeżeli c można uznać za stałe w rozpatrywanym przedziale temperatur:

Q = m·c·ΔT

ΔT = T₂ − T₁

**Przykład rozwiązany**

Aluminiowy element o masie 0,35 kg i cieple właściwym 900 J/(kg·K) początkowo ma temperaturę 21°C. Pobiera 6300 J ciepła. Pomijamy straty. Oblicz temperaturę końcową.

1. ΔT = Q/(m·c).
2. ΔT = 6300/(0,35·900) K = 20 K.
3. Temperatura końcowa wynosi 21°C + 20°C = 41°C.

:::dlaczego Różnica temperatur
Przyrost o 1 K jest równy przyrostowi o 1°C. W obliczaniu ciepła właściwego istotna jest różnica temperatur, a nie wybór początku skali.
:::

**Przykład częściowo rozwiązany**

Mosiężny element o masie 0,25 kg i cieple właściwym 380 J/(kg·K) stygnie od 58°C do 42°C.

:::pytanie
Uzupełnij Q = 0,25·380·(…) J. Oblicz ciepło i określ, czy element je pobrał, czy oddał.
Odpowiedź:
ΔT = −16 K. Q = −1520 J. Element oddał 1520 J ciepła.
:::

:::pytanie
Na etykiecie materiału widnieje c = 840 J/(kg·K). Wyjaśnij znaczenie tego zapisu bez wykonywania obliczeń.
Odpowiedź:
Ogrzanie jednego kilograma tego materiału o jeden kelwin wymaga około 840 J ciepła, jeśli w tym zakresie nie zmienia się stan skupienia ani ciepło właściwe.
:::

### 2.3 Temperatura końcowa w bilansie cieplnym

:::pytanie
Po zmieszaniu cieplejszej i chłodniejszej wody temperatura końcowa zawsze jest średnią arytmetyczną temperatur początkowych. Czy to prawda?
Odpowiedź:
Nie. Dla tej samej substancji bez strat ciepła jest tak tylko wtedy, gdy mieszamy równe masy o takim samym cieple właściwym.
:::

Jeżeli dwa ciała osiągają wspólną temperaturę Tₖ, a nie zmieniają stanu skupienia, ich ciepło można opisać zależnością Q = m·c·ΔT. W układzie izolowanym, pomijając pojemność cieplną naczynia:

m₁·c₁·(Tₖ − T₁) + m₂·c₂·(Tₖ − T₂) = 0

**Przykład rozwiązany**

Zmieszano 0,4 kg wody o temperaturze 55°C i 0,6 kg wody o temperaturze 25°C. Pomijamy straty ciepła i ogrzewanie naczynia. Przyjmujemy stałe ciepło właściwe wody.

1. Woda cieplejsza oddaje ciepło, a chłodniejsza je pobiera.
2. Obie porcje mają to samo c, które skraca się w równaniu bilansu.
3. 0,4·(55 − tₖ) = 0,6·(tₖ − 25).
4. 22 − 0,4·tₖ = 0,6·tₖ − 15.
5. tₖ = 37°C. Wynik leży między temperaturami początkowymi i jest bliższy temperaturze większej porcji wody.

**Przykład częściowo rozwiązany**

W tych samych warunkach zmieszano 0,3 kg wody o temperaturze 70°C i 0,9 kg wody o temperaturze 18°C.

:::pytanie
Uzupełnij równanie 0,3·(70 − tₖ) = 0,9·(tₖ − …) i wyznacz temperaturę końcową.
Odpowiedź:
0,3·(70 − tₖ) = 0,9·(tₖ − 18). Stąd 1,2·tₖ = 37,2 i tₖ = 31°C.
:::

**Analiza błędu**

W pierwszym doświadczeniu ktoś podał temperaturę końcową 40°C, obliczając (55 + 25)/2.

:::pytanie
Jakiego składnika bilansu nie uwzględniono?
Odpowiedź:
Różnych mas wody. Obie porcje nie mają tej samej pojemności cieplnej, więc nie można użyć zwykłej średniej arytmetycznej.
:::

:::pytanie
W izolowanym naczyniu zmieszano dwie porcje wody o temperaturach 12°C i 48°C. Czy temperatura równowagi może wynieść 52°C bez dodatkowego źródła energii?
Odpowiedź:
Nie. Przy tych założeniach temperatura końcowa musi leżeć między temperaturami początkowymi.
:::

### 2.4 Ciepło topnienia

:::pytanie
Czysta substancja topi się przy stałym ciśnieniu. Dlaczego trzeba dostarczać energię, chociaż jej temperatura nie wzrasta?
Odpowiedź:
Energia jest potrzebna do zmiany stanu skupienia, w szczególności do zmiany oddziaływań między cząstkami. Nie musi zwiększać średniej energii kinetycznej związanej z temperaturą.
:::

Ciepło topnienia L określa ilość energii potrzebną do stopienia jednego kilograma substancji w temperaturze topnienia przy określonym ciśnieniu.

Q = m·L

Jednostką L jest J/kg. Masa m oznacza masę, która rzeczywiście zmieniła stan skupienia, a nie koniecznie masę całej próbki.

:::rysunek t2-fazy
Trzy schematy cząstek w temperaturze topnienia: uporządkowane ciało stałe, ciało stałe razem z cieczą oraz ciecz. Między nimi dopływ energii.
:::

**Przykład rozwiązany**

Porcja czystej substancji o masie 0,18 kg znajduje się w temperaturze topnienia. L = 185 kJ/kg. Ile energii trzeba dostarczyć, aby stopić całą porcję?

1. L = 185 000 J/kg.
2. Q = m·L = 0,18·185 000 J.
3. Q = 33 300 J = 33,3 kJ.

:::dlaczego Topnienie i krzepnięcie
Przy tym samym ciśnieniu stopienie określonej masy czystej substancji wymaga takiej samej wartości ciepła, jaką ta masa oddaje podczas krzepnięcia w tej samej temperaturze. Zmienia się kierunek przekazywania energii.
:::

**Przykład częściowo rozwiązany**

W temperaturze krzepnięcia zestala się 0,07 kg tej samej substancji o L = 185 kJ/kg.

:::pytanie
Uzupełnij Q = −0,07·… J. Oblicz ciepło.
Odpowiedź:
Q = −0,07·185 000 J = −12 950 J. Substancja oddaje 12,95 kJ ciepła.
:::

:::pytanie
Z próbki o masie 0,5 kg stopiło się tylko 0,16 kg. Której masy należy użyć w równaniu opisującym energię zużytą na tę zmianę stanu skupienia?
Odpowiedź:
0,16 kg, ponieważ tylko ta część próbki przeszła w stan ciekły.
:::

### 2.5 Moc grzałki i energia

:::pytanie
Dwie grzałki dostarczyły taką samą ilość energii. Czy musiały pracować równie długo?
Odpowiedź:
Nie. Czas zależy od mocy grzałki. Większa moc oznacza większą ilość energii dostarczanej w jednostce czasu.
:::

Moc P to iloraz przekazywanej energii E i czasu Δt. Jeden wat jest równy jednemu dżulowi na sekundę.

P = E/Δt

Przy stałej mocy:

E = P·Δt

Czas Δt oznacza czas trwania rozpatrywanego procesu, a nie chwilę odczytaną na zegarze.

**Przykład rozwiązany**

Licznik energii wskazał, że grzałka podczas pracy zużyła 19,8 kJ energii w ciągu 45 s. Oblicz jej średnią moc.

1. E = 19 800 J.
2. P = E/Δt = 19 800/45 W.
3. P = 440 W.

**Przykład częściowo rozwiązany**

Grzałka o stałej mocy 720 W ma przekazać 54 kJ energii. Oblicz czas jej pracy.

:::pytanie
Uzupełnij Δt = …/720 s.
Odpowiedź:
Δt = 54 000/720 s = 75 s.
:::

:::dlaczego Moc i energia
Moc wyrażona w watach nie jest ilością energii. Żeby określić całkowitą energię przekazaną przez grzałkę, potrzebujemy także czasu jej pracy.
:::

:::pytanie
Grzałka o mocy 350 W pracowała przez 1,5 minuty. Ile energii zużyła?
Odpowiedź:
Δt = 90 s; E = 350·90 J = 31 500 J = 31,5 kJ.
:::

### 2.6 Straty energii i bilans ogrzewania

:::pytanie
Grzałka ogrzewa ciecz w otwartym naczyniu. Czy cała energia elektryczna pobierana przez grzałkę musi zwiększać energię wewnętrzną cieczy?
Odpowiedź:
Nie. Część energii może ogrzewać naczynie lub trafiać do otoczenia.
:::

W bilansie ogrzewania należy rozróżnić energię dostarczoną przez grzałkę E, energię otrzymaną przez próbkę Qpob oraz energię przekazaną pozostałym elementom układu i otoczeniu Estrat. Gdy nie ma innych istotnych składników bilansu:

E = Qpob + Estrat

Wszystkie trzy wielkości w tym zapisie oznaczają nieujemne wartości energii. Jeżeli każdemu strumieniowi energii odpowiada stała moc, ten sam bilans można opisać mocami:

P = Ppróbki + Pstrat

:::rysunek t2-grzalka
Energia E z grzałki dzieli się na ciepło pobrane przez próbkę Qpob i energię przekazaną naczyniu i otoczeniu Estrat.
:::

**Przykład rozwiązany**

W pomiarze zużycia energii grzałka pobrała 72 kJ. Na ogrzewanie próbki przypadło 61 kJ. Wyznacz energię przekazaną pozostałym elementom i otoczeniu oraz jej udział w energii dostarczonej.

1. E = Qpob + Estrat.
2. Estrat = 72 kJ − 61 kJ = 11 kJ.
3. Udział strat = 11/72 ≈ 0,153, czyli około 15,3%.

:::dlaczego Strata energii
Energia określana jako strata nie znika. Nie trafia jedynie do wybranego odbiornika, którego ogrzewanie jest celem doświadczenia.
:::

**Przykład częściowo rozwiązany**

W innym pomiarze próbka otrzymała 43 kJ, a pozostałe elementy i otoczenie 7 kJ.

:::pytanie
Uzupełnij E = … + … . Oblicz udział energii otrzymanej przez próbkę w całkowitej energii dostarczonej.
Odpowiedź:
E = 43 kJ + 7 kJ = 50 kJ. Udział energii otrzymanej przez próbkę to 43/50 = 86%.
:::

:::pytanie
Po zaizolowaniu naczynia zmniejszono energię przekazywaną otoczeniu. Przy tej samej całkowitej energii dostarczonej i niezmienionych pozostałych składnikach bilansu, czy próbka otrzyma więcej, czy mniej energii?
Odpowiedź:
Więcej. Mniejsza część energii trafia do otoczenia, a większa pozostaje w rozpatrywanej próbce.
:::

## Temat 3

### 3.1 Praca objętościowa gazu

:::pytanie
Gaz w szczelnym cylindrze podnosi obciążony tłok. Który układ przekazuje energię przez pracę: gaz czy otoczenie? Uzasadnij odpowiedź.
Odpowiedź:
Gaz przekazuje energię otoczeniu. Wywiera siłę na tłok i przesuwa go, zwiększając energię obciążenia.
:::

Rozpatrujemy ustaloną ilość gazu doskonałego w cylindrze z ruchomym tłokiem. Cząsteczki gazu zderzają się z tłokiem i wywierają na niego ciśnienie. Gdy tłok się oddala, gaz może przekazywać mu energię. Gdy tłok jest wciskany, przekazywanie energii przez pracę odbywa się w przeciwnym kierunku.

:::rysunek t3-cylindry
Dwa cylindry z gazem. W cylindrze A tłok przesuwa się w dół, energia przez pracę dopływa do gazu. W cylindrze B tłok przesuwa się w górę, energia odpływa od gazu.
:::

Wg oznacza pracę wykonaną przez gaz, a W – pracę wykonaną nad gazem. Są to wielkości ze znakiem.

W = −Wg

| Przemiana przy dodatnim ciśnieniu | Wg | W |
|---|---:|---:|
| Rozprężanie | + | − |
| Sprężanie | − | + |
| Stała objętość | 0 | 0 |

:::dlaczego Praca i temperatura
Znak pracy określa kierunek przekazywania energii przez pracę. Nie określa jeszcze całkowitej zmiany energii wewnętrznej: gaz może jednocześnie wymieniać ciepło z otoczeniem.
:::

**Przykład rozwiązany**

Gaz podniósł ciężarek, zwiększając jego energię potencjalną o 18 J. Pomijamy tarcie i inne zmiany energii mechanicznej; tłok i ciężarek zaczynają i kończą ruch w spoczynku, a jedynym obciążeniem jest ciężarek (idealizowany tłok o pomijalnej masie, nad nim próżnia).

1. Gaz przekazał ciężarkowi 18 J energii przez pracę.
2. Wg = +18 J.
3. W = −18 J.

:::pytanie
Ciężarek podczas powolnego opadania przekazuje gazowi 27 J energii przez pracę. Podaj W i Wg. Dlaczego znaki są przeciwne?
Odpowiedź:
W = +27 J, Wg = −27 J. Obie wielkości opisują ten sam transfer energii, ale z przeciwnych perspektyw.
:::

### 3.2 Praca przy stałym ciśnieniu

:::pytanie
Dwa tłoki o takich samych powierzchniach przesuwają się o tę samą odległość. Gaz pod jednym tłokiem wywiera większą siłę niż gaz pod drugim. Który gaz wykonuje większą pracę?
Odpowiedź:
Gaz wywierający większą siłę. Przy tym samym przesunięciu praca jest proporcjonalna do siły.
:::

Ciśnienie p określa siłę nacisku przypadającą na jednostkę powierzchni. Jeżeli powierzchnia tłoka wynosi S, to F = p·S. Podczas powolnego rozprężania przy stałym ciśnieniu tłok przesuwa się o h. Wzrost objętości wynosi S·h.

:::rysunek t3-tlok
Cylinder z tłokiem o powierzchni S przesuniętym o h. Dodatkowa objętość ΔV = S·h, siła gazu F = p·S skierowana w górę.
:::

Wg = F·h = p·S·h = p·ΔV

ΔV = V₂ − V₁

W = −p·ΔV

Wzory dotyczą pracy objętościowej w rozpatrywanej powolnej przemianie przy stałym ciśnieniu p. Przy sprężaniu ΔV jest ujemne.

:::dlaczego Jednostka pracy
Pa·m³ = (N/m²)·m³ = N·m = J. W obliczeniach można używać paskali i metrów sześciennych.
:::

**Przykład rozwiązany**

Gaz podnosi tłok o powierzchni 0,003 m² przy stałym ciśnieniu 130 kPa. Tłok przesuwa się o 0,07 m. Oblicz Wg i W.

1. p = 130 000 Pa.
2. F = p·S = 130 000·0,003 N = 390 N.
3. Wg = F·h = 390·0,07 J = 27,3 J.
4. W = −27,3 J, ponieważ energia jest przekazywana otoczeniu przez gaz.

**Przykład częściowo rozwiązany**

Tłok o powierzchni 0,005 m² jest wciskany o 0,06 m przy stałym ciśnieniu 110 kPa. Siła nacisku ma wartość 550 N. Wyznacz wartość bezwzględną pracy, a następnie W i Wg.

:::pytanie
Uzupełnij: |W| = 550 N·…; W = …; Wg = … .
Odpowiedź:
|W| = 550·0,06 J = 33 J. W = +33 J, Wg = −33 J. Energia przez pracę trafia do gazu.
:::

:::pytanie
Przy powolnym sprężaniu tłok przesuwa się o 0,025 m pod działaniem siły o stałej wartości 760 N. Oblicz W.
Odpowiedź:
W = 760·0,025 J = +19 J. Siła zewnętrzna wykonuje pracę nad gazem.
:::

### 3.3 Praca na wykresie p(V)

:::pytanie
Na wykresie p(V) zaznaczono krzywą. Czy sam kształt krzywej, bez informacji o kierunku przemiany, wystarcza do ustalenia znaku pracy?
Odpowiedź:
Nie. Trzeba wiedzieć, czy gaz się rozpręża, czy spręża. Odwrócenie kierunku przemiany zmienia znak pracy.
:::

Na osi poziomej wykresu p(V) odkładamy objętość V, na osi pionowej ciśnienie p. Każdy punkt odpowiada stanowi gazu. Dla powolnych przemian, w których gaz przechodzi przez kolejne stany równowagi, pracę objętościową można wyznaczyć na podstawie pola pod wykresem.

Przy zmiennym ciśnieniu można podzielić obszar pod krzywą na wąskie pionowe paski i dodawać ich pola. Im węższe paski, tym dokładniejsze przybliżenie pracy. Przy stałym ciśnieniu obszar ten jest prostokątem o polu p·|ΔV|.

:::rysunek t3-pole
Wykres p(V): krzywa od X (2 dm³; 150 kPa) do Y (4 dm³; 75 kPa), kierunek od Y do X. Obszar pod krzywą przybliżony wąskimi prostokątami.
:::

**Przykład rozwiązany**

W powyższej przemianie pole pod krzywą odpowiada energii około 208 J. Wyznacz znak pracy oraz jej przybliżoną wartość.

1. Strzałka wskazuje ruch od większej do mniejszej objętości.
2. Otoczenie wykonuje pracę nad gazem.
3. W ≈ +208 J, a Wg ≈ −208 J.

:::dlaczego Pole i znak pracy
Geometryczne pole figury jest nieujemne. Znak pracy nie jest znakiem pola, lecz wynika z kierunku przemiany. W przypadku krzywej, na której kierunek zmiany objętości się odwraca, trzeba rozpatrywać poszczególne fragmenty oddzielnie.
:::

**Przykład częściowo rozwiązany**

W innej powolnej przemianie gaz zwiększa objętość. Pole pod krzywą odpowiada 73 J.

:::pytanie
Wartość bezwzględna pracy jest równa 73 J. Uzupełnij Wg i W.
Odpowiedź:
Wg = +73 J, W = −73 J.
:::

:::pytanie
Czy dwie krzywe o tej samej długości na rysunku muszą odpowiadać pracy o tej samej wartości? Wyjaśnij.
Odpowiedź:
Nie. Praca zależy od pola pod krzywą i kierunku przemiany, a nie od długości narysowanej linii.
:::

### 3.4 Pierwsza zasada termodynamiki

:::pytanie
Gaz oddaje ciepło do otoczenia, a jednocześnie jest sprężany. Czy jego temperatura musi zmaleć?
Odpowiedź:
Nie. Jeżeli przez pracę otrzyma więcej energii, niż odda w postaci ciepła, jego energia wewnętrzna i temperatura wzrosną.
:::

Zmiana energii wewnętrznej zamkniętego układu jest sumą ciepła przekazanego do układu i pracy wykonanej nad nim, jeżeli pomijamy zmiany jego energii kinetycznej i potencjalnej jako całości.

ΔU = Q + W

ΔU = U₂ − U₁ – zmiana energii wewnętrznej gazu; Q – ciepło netto przekazane gazowi; W – praca netto wykonana nad gazem. Rozpatrujemy tylko pracę objętościową.

| Znak | Q | W | ΔU |
|---|---|---|---|
| + | Dopływ ciepła netto | Dopływ energii przez pracę netto | Wzrost energii wewnętrznej |
| − | Odpływ ciepła netto | Odpływ energii przez pracę netto | Spadek energii wewnętrznej |
| 0 | Brak wymiany ciepła netto | Zerowa praca netto | Brak zmiany energii wewnętrznej |

**Przykład rozwiązany**

Gaz doskonały jest sprężany. Otoczenie wykonuje nad nim pracę 90 J, a gaz oddaje 35 J ciepła. Oblicz ΔU.

:::rysunek t3-bilans
Schemat gazu: praca nad gazem W = +90 J dopływa, ciepło Q = −35 J odpływa, zmiana energii wewnętrznej nieznana.
:::

1. W = +90 J, ponieważ praca jest wykonywana nad gazem.
2. Q = −35 J, ponieważ gaz oddaje ciepło.
3. ΔU = −35 J + 90 J = +55 J.
4. Energia wewnętrzna i temperatura gazu wzrosły.

:::dlaczego Ciepło i energia wewnętrzna
Ciepło jest sposobem przekazywania energii wynikającym z różnicy temperatur. Nie jest energią zgromadzoną w gazie ani jego temperaturą. O zmianie energii wewnętrznej decyduje cały bilans.
:::

**Przykład częściowo rozwiązany**

Gaz pobrał 110 J ciepła i wykonał pracę 140 J. Q = +110 J.

:::pytanie
Uzupełnij W i ΔU. Uzasadnij, dlaczego samo dostarczenie ciepła nie gwarantuje wzrostu temperatury.
Odpowiedź:
W = −140 J. ΔU = 110 J − 140 J = −30 J. Gaz oddaje przez pracę więcej energii, niż pobiera w postaci ciepła.
:::

**Analiza błędu**

Gaz pobrał 71 J ciepła i wykonał pracę 43 J. W dwóch rozwiązaniach zapisano:

A: ΔU = 71 J + 43 J = 114 J.

B: ΔU = 71 J − 43 J = 28 J.

:::pytanie
Które rozwiązanie jest poprawne? Wskaż konkretny błąd w niepoprawnym rozwiązaniu.
Odpowiedź:
B. W rozwiązaniu A pracę wykonaną przez gaz potraktowano jako dodatnią pracę wykonaną nad gazem. Poprawnie W = −43 J.
:::

:::dlaczego Równoważne konwencje zapisu
Ponieważ W = −Wg, pierwszą zasadę można również zapisać jako ΔU = Q − Wg. Znak w równaniu zależy od definicji pracy. Nie wolno podstawiać wartości Wg w miejsce W bez zmiany znaku.
:::

:::pytanie
Gaz oddał 24 J ciepła. Jego energia wewnętrzna zmalała o 9 J. Oblicz pracę wykonaną nad gazem.
Odpowiedź:
W = ΔU − Q = −9 J − (−24 J) = +15 J. Otoczenie wykonało pracę nad gazem.
:::

### 3.5 Energia wewnętrzna jako funkcja stanu

:::pytanie
W szczelnym cylindrze gaz najpierw się ogrzał, a później ochłodził do temperatury początkowej. Czy jego energia wewnętrzna po tych zmianach jest inna niż na początku?
Odpowiedź:
Dla ustalonej ilości gazu doskonałego nie. Jeśli temperatura końcowa jest równa początkowej, energia wewnętrzna ma tę samą wartość, nawet gdy zmieniła się objętość.
:::

Energia wewnętrzna U jest funkcją stanu: jej wartość zależy od aktualnego stanu układu, a nie od historii przemian. W przypadku ustalonej ilości gazu doskonałego zależy ona tylko od temperatury.

Jeżeli molowe ciepło przy stałej objętości Cᵥ można uznać za stałe, to niezależnie od rodzaju przemiany gazu doskonałego:

ΔU = n·Cᵥ·ΔT

n – liczba moli gazu, Cᵥ – molowe ciepło przy stałej objętości, ΔT – zmiana temperatury w kelwinach.

:::rysunek t3-temperatura
Wykres T(t): temperatura rośnie od 295 K w chwili 0 s do 325 K w chwili 35 s, potem spada do 295 K w chwili 90 s.
:::

**Przykład rozwiązany**

W powyższym doświadczeniu cylinder zawiera 0,4 mola gazu doskonałego o Cᵥ = 21 J/(mol·K). Tłok może się poruszać. Oblicz zmianę energii wewnętrznej od chwili 0 s do 35 s oraz od chwili 0 s do 90 s.

1. W pierwszym przedziale ΔT = 325 K − 295 K = 30 K.
2. ΔU = 0,4·21·30 J = +252 J.
3. Dla całego doświadczenia ΔT = 295 K − 295 K = 0 K.
4. Całkowita zmiana energii wewnętrznej wynosi 0 J.

:::dlaczego Funkcja stanu a transfer energii
U opisuje stan układu. Q i W opisują przekazywanie energii w czasie przemiany; nie są wielkościami zgromadzonymi w gazie. Zerowa zmiana U nie oznacza, że w trakcie przemiany nie wystąpiło przekazywanie energii.
:::

:::pytanie
Po wykonaniu pewnej przemiany gaz o n = 0,2 mola i Cᵥ = 21 J/(mol·K) ma temperaturę o 17 K niższą niż początkowo. Uzupełnij: ΔU = 0,2·21·(…) J = … .
Odpowiedź:
ΔU = 0,2·21·(−17) J = −71,4 J.
:::

:::pytanie
Czy wskazanie termometru na początku i na końcu przemiany ustalonej ilości gazu doskonałego pozwala stwierdzić, czy jego energia wewnętrzna wzrosła? Czy wystarcza do ustalenia wartości wykonanej pracy?
Odpowiedź:
Pozwala ustalić znak ΔU. Nie wystarcza do ustalenia pracy, ponieważ nie opisuje przebiegu zmian objętości i ciśnienia.
:::

### 3.6 Cykl termodynamiczny

:::pytanie
Po jednym pełnym cyklu gaz wraca do stanu początkowego. Czy musi to oznaczać, że w cyklu nie wykonał pracy netto?
Odpowiedź:
Nie. W cyklu zmiana energii wewnętrznej jest zerowa, lecz gaz może wykonać niezerową pracę netto kosztem ciepła pobranego netto.
:::

Cykl termodynamiczny jest ciągiem przemian, po których układ powraca do stanu początkowego. Na wykresie p(V) tworzy zamkniętą krzywą. W prostym cyklu przebiegającym zgodnie z ruchem wskazówek zegara gaz wykonuje dodatnią pracę netto Wg. W cyklu przebiegającym w przeciwnym kierunku dodatnia jest praca netto W.

:::rysunek t3-cykl
Wykres p(V): prostokątny cykl K (2; 160) → M (3,5; 160) → N (3,5; 100) → P (2; 100) → K, zgodnie z ruchem wskazówek zegara.
:::

**Przykład rozwiązany**

W przedstawionym cyklu pole wnętrza pętli odpowiada 90 J. Podczas rozprężania ciśnienie jest większe niż podczas sprężania.

1. W cyklu gaz wykonuje większą pracę podczas rozprężania niż wartość pracy wykonanej nad nim podczas sprężania.
2. Wg netto = +90 J, a W netto = −90 J.
3. Gaz wraca do stanu początkowego, więc ΔU = 0.
4. Z pierwszej zasady 0 = Q − 90 J, stąd Q = +90 J.

Ciepło pobrane netto odpowiada pracy wykonanej netto przez gaz. Nie oznacza to, że gaz pobierał ciepło w każdej części cyklu.

**Przykład częściowo rozwiązany**

W innym cyklu o polu odpowiadającym 112 J kierunek obiegu jest przeciwny do ruchu wskazówek zegara. ΔU = 0.

:::pytanie
Ustal znak W. Uzupełnij bilans 0 = Q + … . Czy gaz pobiera, czy oddaje ciepło netto?
Odpowiedź:
W = +112 J. Q = −112 J. Gaz oddaje ciepło netto.
:::

:::pytanie
W pewnym cyklu gaz oddaje netto 86 J ciepła. Oblicz Wg i W. Uzasadnij, dlaczego nie wolno w bilansie przyjąć Q = 0 tylko dlatego, że stan końcowy jest równy początkowemu.
Odpowiedź:
ΔU = 0, więc W = −Q = +86 J, a Wg = −86 J. Powrót do stanu początkowego dotyczy energii wewnętrznej, a nie sumy ciepła przekazanego podczas cyklu.
:::
