# Elektrostatyka — fizLOGOS

# A. Układ tematów

**Bez zmian.** Kolejność prowadzi od oddziaływań i pola przez zachowanie materii w polu do dynamiki i energii; w każdym temacie pozostaje co najmniej jedna wiązka CKE. Kolejność wiązek zachowana: aktualna przed archiwalną; w temacie 3 najpierw pole jednorodne, potem zmienne.

| Temat | Wiązki CKE | Zakres PP 2024 we wstępie |
| --- | --- | --- |
| 1. Siła Coulomba i natężenie pola układu ładunków | maj 2026 z. 7; maj 2024 z. 6 | VII.1–5 |
| 2. Przewodnik w polu elektrycznym | Informator z. 15 | VII.1, VII.6, VII.11, VII.12a |
| 3. Ruch ładunku w polu elektrycznym | czerwiec 2025 z. 9; czerwiec 2024 z. 8 | VII.7–10, VII.12b |

Podstawa odniesienia: [PP 2024, Dz.U. 2024 poz. 1019](https://eli.gov.pl/eli/DU/2024/1019/ogl), [tekst ZPE, zakres rozszerzony, dział VII](https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/fizyka), [wymagania 2023–2024](https://eli.gov.pl/eli/DU/2022/1246/ogl), [tekst wymagań archiwalnych](https://fizyka.dlamaturzysty.info/s/5037/81539-matura-od-2023-wymagania.htm), [PP SP 2024](https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/fizyka). PP 2024 wymaga ilościowego opisu pola kondensatora płaskiego i jakościowego opisu magazynowania energii oraz polaryzacji dielektryków, ale nie wymaga osobno obliczania pojemności ani energii z pojemności. Te ostatnie zależności pozostają wyraźnie oznaczonym uzupełnieniem. Doświadczenia VII.12a–b wymagają rzeczywistego pokazu, którego tekst nie zastępuje.

# B. Wstępy do tematów

## Temat 1

### 1.1 Ładunek elektryczny i zasada jego zachowania

:::pytanie
Po potarciu dwóch początkowo obojętnych materiałów jeden staje się ujemny. Czy drugi może pozostać obojętny, jeśli żaden ładunek nie odpływa do otoczenia?
Odpowiedź:
Nie. Materiał, który utracił elektrony, uzyskuje dodatni ładunek o takiej samej wartości bezwzględnej.
:::

Ładunek elektryczny jest właściwością materii odpowiedzialną za oddziaływanie elektryczne. Proton ma ładunek +e, elektron −e, a neutron jest elektrycznie obojętny. Masa protonu wynosi 1,673·10^{−27} kg, a masa elektronu 9,11·10^{−31} kg. Jednostką ładunku jest kulomb (C). W zwykłych procesach elektryzowania ciał ładunek zmienia się o całkowitą wielokrotność ładunku elementarnego e = 1,602·10^{−19} C.

Q = n·e, gdzie n jest liczbą całkowitą ze znakiem.

Elektryzowanie przez pocieranie lub dotyk polega na przekazywaniu ładunku. W typowych ciałach stałych przemieszczają się elektrony, nie jądra atomowe. Ciało dodatnie ma niedobór elektronów, a ujemne ich nadmiar. W układzie izolowanym elektrycznie suma ładunków pozostaje stała.

:::rysunek e-zachowanie-ladunku
Dwa kadry. W pierwszym prostokąty A (x = 0–3 cm, y = 0–2 cm) i B (x = 4–7 cm, y = 0–2 cm), każdy z czterema znakami + i czterema − w dwóch rzędach. W drugim jeden znak − przeniesiony z A do B, pozostałe bez zmian; strzałka nad prostokątami z A do B opisana „elektron”. Pod kadrami odpowiednio Q_A = Q_B = 0 oraz Q_A = +e, Q_B = −e. Bez osi.
:::

**Przykład rozwiązany**

Izolowana próbka utraciła 5·10^{10} elektronów.

1. Utrata ujemnych ładunków oznacza dodatnią zmianę ładunku.
2. ΔQ = 5·10^{10}·1,602·10^{−19} C = 8,01 nC.

:::dlaczego Obojętność elektryczna
Ciało obojętne nie jest pozbawione ładunków. Ich suma algebraiczna wynosi zero. Przekazywanie elektronów zmienia tę sumę dla pojedynczego ciała, ale nie dla całego izolowanego układu.
:::

:::pytanie
Dwa ciała mają początkowo ładunki +12 nC i −7 nC. Po zetknięciu pierwszy ma +2 nC. Jaki ładunek ma drugi, jeśli układ był izolowany?
Odpowiedź:
Suma wynosi +5 nC, więc drugie ciało ma +3 nC.
:::

### 1.2 Prawo Coulomba

:::pytanie
Dwie małe naładowane kulki oddalono od siebie trzykrotnie. Czy siła zmaleje trzykrotnie?
Odpowiedź:
Nie. Dla niezmienionych ładunków punktowych zmaleje dziewięciokrotnie.
:::

Ładunki jednoimienne się odpychają, różnoimienne przyciągają. Siły działające na oba ładunki leżą na prostej łączącej je, mają równe wartości i przeciwne zwroty, lecz działają na różne ciała.

Dla nieruchomych ładunków punktowych w próżni wartość siły wynosi:

F = k·|Q_1·Q_2|/r²

k = 8,99·10^{9} N·m²/C²; r to odległość między ładunkami. Model jest dobrym przybliżeniem dla odpowiednio małych kulek, których rozmiary są znacznie mniejsze od r i których rozkład ładunku nie zmienia się istotnie. Powietrze można w wielu zadaniach przybliżyć próżnią.

:::rysunek e-coulomb
Dwa kadry z osią x w prawo. W każdym A w (0,0), B w (6,0) cm, odcinek r = 6 cm. Kadr I: A dodatni, B dodatni; strzałki sił zaczepione w A i B, długości 1,5 cm, odpowiednio w lewo i w prawo. Kadr II: A dodatni, B ujemny, strzałki tych samych długości ku sobie. Podpisy F_A, F_B. Wartości ładunków niepodane.
:::

**Przykład rozwiązany**

Ładunki +2 μC oraz −3 μC są oddalone o 0,60 m.

1. Ładunki się przyciągają.
2. F = 8,99·10^{9}·2·10^{−6}·3·10^{−6}/0,60² N ≈ 0,150 N.

**Analiza błędu**

Uczeń sądzi, że większy ładunek działa silniej na mniejszy niż mniejszy na większy.

:::dlaczego Trzecia zasada dynamiki
Zamiana Q_1 z Q_2 nie zmienia iloczynu w prawie Coulomba. Siły wzajemnego oddziaływania mają jednakowe wartości; różne mogą być przyspieszenia, jeżeli masy ciał są różne.
:::

:::pytanie
Odległość między dwoma ładunkami zwiększono dwukrotnie, a wartość jednego ładunku także dwukrotnie. Jak zmieniła się siła?
Odpowiedź:
Iloczyn ładunków zwiększył się dwukrotnie, mianownik czterokrotnie. Siła zmalała dwukrotnie.
:::

### 1.3 Dodawanie sił

:::pytanie
Czy dwie niezerowe siły elektryczne działające na jedno ciało mogą nie zmieniać jego pędu?
Odpowiedź:
Tak, jeśli ich wektory sumują się do zera i nie działa żadna inna niezrównoważona siła.
:::

Każde źródło pola działa na rozpatrywany ładunek niezależnie od innych źródeł, o ile ładunki i ich położenia są ustalone. Siła wypadkowa jest sumą wektorową sił. Nie dodaje się automatycznie ich wartości. W układzie współrzędnych osobno sumuje się składowe x i y, a następnie wyznacza wartość wektora.

F_w = √(F_x² + F_y²)

W zapisie F_x i F_y oznaczają współrzędne ze znakami, natomiast F_w jest wartością nieujemną. Konstrukcja graficzna polega na przeniesieniu wektorów równolegle, bez zmiany ich długości, kierunku i zwrotu, oraz połączeniu początku z końcem sumy.

:::rysunek e-skladowe-sily
Osie x i y ze strzałkami w prawo i górę. Skala 1 cm = 1 mN. Początek w O. Wektory F_1 od O do (4,3) cm i F_2 od O do (−2,1) cm. Przenieś F_2 do końca F_1 przerywaną strzałką do (2,4). Wektor F_w od O do (2,4); pomocnicze rzuty przerywane na osie. Podpisz współrzędne w mN.
:::

**Przykład rozwiązany**

Dwie siły mają współrzędne (4,3) mN i (−2,1) mN.

1. F_x = 4 − 2 = 2 mN; F_y = 3 + 1 = 4 mN.
2. F_w = √20 mN ≈ 4,47 mN; zwrot w prawo i w górę.

:::pytanie
Czy zmiana wyłącznie znaku składowej x siły wypadkowej zmienia jej wartość?
Odpowiedź:
Nie. Zmienia zwrot składowej poziomej, ale kwadrat tej składowej pozostaje taki sam.
:::

### 1.4 Natężenie pola elektrycznego i linie pola

:::pytanie
W określonym miejscu w przestrzeni zastąpiono dodatni ładunek próbny ujemnym o tej samej wartości bezwzględnej. Czy zwrot pola się zmienił?
Odpowiedź:
Nie. Zmienił się zwrot siły działającej na ładunek próbny; pole pochodzące od ustalonych źródeł pozostaje takie samo.
:::

Pole elektryczne opisuje możliwość oddziaływania na ładunek znajdujący się w danym miejscu. Wektor natężenia E definiuje się przez siłę działającą na mały dodatni ładunek próbny, który nie zaburza rozkładu źródeł. Wartość E = F/q dla q > 0. Jednostką natężenia jest N/C, równoważną V/m.

W polu ładunku punktowego Q wartość E = k·|Q|/r². Wektor E jest skierowany od dodatniego źródła, a ku ujemnemu. Siła na ładunek q ma wartość F = |q|·E; dla q dodatniego ma zwrot pola, dla q ujemnego przeciwny.

Linie pola są krzywymi, których styczne wskazują kierunek pola, a strzałki jego zwrot. Większe zagęszczenie linii na spójnym schemacie oznacza silniejsze pole. Linie nie przecinają się w punktach o niezerowym natężeniu. Pole centralne ma kierunki promieniowe, a pole jednorodne — ten sam wektor E w każdym punkcie.

:::rysunek e-linie-pola
Trzy kadry, bez osi. I: dodatni ładunek w środku (0,0), osiem promieni co 45° ze strzałkami na zewnątrz; okręgi pomocnicze r = 1 cm i 2 cm, niebędące liniami pola. II: ujemny ładunek, analogiczne promienie, strzałki do środka. III: pionowe płyty x = 0 i 5 cm, y = 0–5 cm, lewa dodatnia, prawa ujemna, pięć poziomych równoległych linii na wysokościach 0,5; 1,5; 2,5; 3,5; 4,5 cm, strzałki w prawo, pominięte brzegi. W każdym kadrze zaznacz wektor E styczny do wybranej linii.
:::

**Przykład rozwiązany**

W pewnym miejscu na dodatni ładunek próbny 8 nC działa siła 24 μN na południe.

E = 24·10^{−6}/(8·10^{−9}) N/C = 3000 N/C, na południe.

**Przykład częściowo rozwiązany**

W tym polu umieszczono ładunek −2 nC.

:::pytanie
Uzupełnij F = |q|·E i określ zwrot siły.
Odpowiedź:
F = 2·10^{−9}·3000 N = 6 μN, na północ.
:::

:::dlaczego Linie pola a tor ruchu
Linia pola wskazuje zwrot siły na dodatni ładunek próbny, a niekoniecznie zwrot prędkości. Cząstka mająca prędkość początkową może poruszać się po torze innym niż linia pola.
:::

:::pytanie
W jednorodnym polu zaznaczono dwa punkty odległe od siebie o 10 cm. Czy ich natężenia mogą mieć różne wartości?
Odpowiedź:
Nie, jeśli oba punkty należą do obszaru jednorodnego pola.
:::

### 1.5 Superpozycja pól i symetria sferyczna

:::pytanie
Czy w punkcie, w którym nie ma żadnego ładunku, może występować pole elektryczne?
Odpowiedź:
Tak. Pole może być wytwarzane przez ładunki znajdujące się w innych miejscach.
:::

Wypadkowe natężenie jest sumą wektorów natężenia od poszczególnych źródeł. Każdy wektor wyznacza się dla tego samego punktu obserwacji. Natężenie nie jest ładunkiem ani siłą; do jego wyznaczenia nie trzeba umieszczać w tym punkcie rzeczywistej cząstki.

Dla sferycznie symetrycznego układu ładunków o całkowitym ładunku Q i promieniu R pole na zewnątrz jest takie jak pole ładunku punktowego Q umieszczonego w środku. Przy r > R: E = k·|Q|/r², gdzie r jest odległością od środka, a nie od powierzchni. Symetria sferyczna oznacza, że rozkład ładunku nie wyróżnia żadnego kierunku względem środka.

:::rysunek e-sfera
Przekrój kuli o promieniu 2 cm, środek O = (0,0), znaki + równomiernie rozmieszczone na okręgu. Oś x w prawo. P = (5,0) cm, odcinek OP opisany r, odcinek od O do powierzchni R. Cztery promieniowe strzałki pola poza kulą na osiach, na zewnątrz; przy P wektor E skierowany w prawo. Nie rysuj pola wewnątrz — schemat dotyczy tylko zewnętrza.
:::

**Przykład rozwiązany**

Sferycznie symetryczna naładowana izolująca powłoka o nieruchomym rozkładzie ładunku ma Q = +9 nC i R = 0,10 m. Punkt P leży 0,20 m od jej powierzchni.

1. r = 0,10 + 0,20 = 0,30 m.
2. E = 8,99·10^{9}·9·10^{−9}/0,30² N/C = 899 N/C, promieniowo od środka.

**Przykład częściowo rozwiązany**

W tym punkcie zewnętrzne jednorodne pole jest skierowane przeciwnie do pola powłoki i ma wartość 1200 N/C.

:::pytanie
Uzupełnij współrzędną E_x = 899 − … N/C, przy osi x skierowanej od środka do P. Jaki jest zwrot pola wypadkowego?
Odpowiedź:
E_x = −301 N/C. Pole wypadkowe jest skierowane ku środkowi.
:::

:::dlaczego Symetria i superpozycja
Zastąpienie rozległego rozkładu jednym ładunkiem w środku jest uzasadnione dla pola zewnętrznego układu o symetrii sferycznej. Nie wolno stosować tego uproszczenia do dowolnej grupy ładunków ani zakładać, że działa wewnątrz kuli.
:::

:::pytanie
Czy dwie powłoki o różnych promieniach, ale jednakowym dodatnim ładunku, dają takie samo pole w jednakowej odległości od ich środków, większej od obu promieni?
Odpowiedź:
Tak, jeżeli oba rozkłady ładunku są sferycznie symetryczne.
:::

## Temat 2

### 2.1 Przewodniki, izolatory i indukcja elektrostatyczna

:::pytanie
Czy elektrony w miedzianym przewodzie i w suchej szklanej płytce mogą przemieszczać się na równie dużą odległość pod wpływem pola?
Odpowiedź:
Nie. W metalu część elektronów może przemieszczać się przez materiał, natomiast w dobrym izolatorze ładunki nie przemieszczają się swobodnie na odległości makroskopowe.
:::

W metalu elektrony przewodnictwa przemieszczają się względem dodatniego szkieletu jonowego. Pole zewnętrzne zmienia ich rozmieszczenie; jest to indukcja elektrostatyczna. W przewodniku odizolowanym od otoczenia zachodzi redystrybucja, nie zmiana całkowitego ładunku. Połączenie przewodnika z ziemią lub innym przewodnikiem umożliwia przepływ ładunku poza pierwotne ciało.

**Przykład rozwiązany**

Dwie stykające się, początkowo obojętne metalowe kule A i B leżą na izolatorach. W wyniku działania pola zewnętrznego z A do B przeszły elektrony o łącznym ładunku −18 nC. Rozdzielono kule przed usunięciem źródła pola.

1. A utraciła elektrony: Q_A = +18 nC.
2. B zyskała elektrony: Q_B = −18 nC.
3. Suma nadal wynosi 0 C. Po usunięciu źródła oba odizolowane ciała zachowują swoje ładunki.

:::rysunek e-indukcja-rozdzielenie
Trzy kadry z kulami A i B promienia 1 cm, na izolujących nóżkach. Kadr I: środki (0,0) i (2,0), obie obojętne, po lewej od A (x = −3 cm) pionowy ujemny pręt. Strzałka ruchu elektronów w prawo przez punkt styku, na A znaki +, na B −. Kadr II: przy obecnym pręcie środki kul oddalone do 4 cm, brak styku. Kadr III: pręt usunięty, znaki rozłożone schematycznie wokół każdej kuli, podpisy Q_A = +18 nC, Q_B = −18 nC. Bez osi liczbowych.
:::

:::dlaczego Indukcja a elektryzowanie
Samo przesunięcie ładunków w jednym odizolowanym przewodniku nie zmienia jego całkowitego ładunku. Rozdzielenie wcześniej połączonych przewodników lub odpowiednio wykonane uziemienie może pozostawić na nich niezerowy ładunek.
:::

:::pytanie
Co się stanie z całkowitym ładunkiem każdej kuli z przykładu, jeśli po usunięciu pręta kule ponownie zetkniemy i odczekamy do równowagi (kule identyczne, brak innych pól)?
Odpowiedź:
Obie będą obojętne; ich suma ładunków jest zerowa, a układ symetryczny.
:::

### 2.2 Pole wewnątrz przewodnika i ekranowanie

:::pytanie
Co stałoby się z elektronami swobodnymi, gdyby wewnątrz metalowej bryły pozostawało niezerowe pole elektrostatyczne?
Odpowiedź:
Działałaby na nie siła, więc nadal zmieniałyby rozmieszczenie. Nie byłaby to równowaga elektrostatyczna.
:::

W równowadze elektrostatycznej E = 0 w materiale przewodnika. Nadmiar ładunku znajduje się na jego powierzchniach, a cała połączona bryła ma jednakowy potencjał. Tuż na zewnątrz powierzchni pole, jeśli jest niezerowe, jest do niej prostopadłe. Składowa styczna spowodowałaby dalszy ruch ładunków.

Zamknięta przewodząca osłona oddziela pustą, pozbawioną wewnętrznych źródeł ładunku wnękę od zewnętrznego pola elektrostatycznego — zasada klatki Faradaya. Uziemienie nie jest warunkiem tego idealnego ekranowania. Ekran z otworami może ekranować niedoskonale; pola zmienne w czasie wymagają osobnego opisu.

:::rysunek e-klatka-faradaya
Dwa kadry. Przekrój zamkniętej metalowej powłoki prostokątnej: krawędzie zewnętrzne x = 0 i 6 cm, y = 0 i 4 cm; wewnętrzne x = 0,4 i 5,6 cm, y = 0,4 i 3,6 cm; metal szary. Po lewej dodatnia płytka x = −2 cm. Linie zewnętrzne zakrzywiają się i dochodzą prostopadle do powierzchni lub ją omijają; we wnęce i metalu żadnych linii. Podpis E = 0 we wnęce i metalu. Drugi kadr: powłoka bez źródła zewnętrznego, zaznaczone trzy dowolne punkty w pustej wnęce i brak wektorów pola. Bez osi liczbowych.
:::

**Przykład rozwiązany**

Mały ładunek +4 nC umieszczono wewnątrz pustej zamkniętej metalowej osłony w ramach modelu niezaburzającej próby. Bez własnego pola próbki pole zewnętrznego źródła w środku jest ekranowane.

Siła od tego ekranowanego pola wynosi F = |q|·0 = 0 N. Rzeczywisty ładunek we wnęce może indukować ładunki na jej ściankach, dlatego nie należy uogólniać tego wyniku na pełną siłę od ścian działającą na rzeczywistą cząstkę.

:::dlaczego Ekranowanie
Ładunki powierzchniowe w metalu wytwarzają pole kompensujące pole zewnętrzne w przewodniku. W pustej zamkniętej wnęce bez źródeł również nie ma pola elektrostatycznego.
:::

:::pytanie
Czy metalowa powłoka musi mieć zerowy całkowity ładunek, aby w jej pustej zamkniętej wnęce nie było pola elektrostatycznego?
Odpowiedź:
Nie. Nadmiar ładunku może znajdować się na powierzchni zewnętrznej.
:::

### 2.3 Rozkład ładunku na powierzchni i efekt ostrza

:::pytanie
Naładowany metalowy przedmiot ma szeroką, zaokrągloną część i cienki ostry koniec. Gdzie pole tuż przy powierzchni jest zwykle silniejsze?
Odpowiedź:
Przy ostrym końcu, gdzie lokalna gęstość ładunku powierzchniowego jest zwykle większa.
:::

Ładunek na przewodniku nie musi rozkładać się równomiernie. W typowych naładowanych przedmiotach pola przy silnie zakrzywionych, ostrych fragmentach są większe niż przy łagodnie zaokrąglonych powierzchniach. Silne pole może jonizować powietrze i prowadzić do ulotu ładunku. Dlatego w urządzeniach elektrostatycznych często unika się ostrych krawędzi.

:::rysunek e-ostrze
Przewodnik w kształcie kropli: szeroka zaokrąglona część po lewej o średnicy około 4 cm, wierzchołek po prawej x = 6 cm, y = 0; powierzchnia dodatnio naładowana. Znaki + rzadziej po lewej, gęściej wokół wierzchołka. Linie pola zaczynają się prostopadle do powierzchni, ze strzałkami na zewnątrz; zagęszczenie większe przy ostrzu. Bez osi; ilustracja jakościowa, nie mapa ilościowa.
:::

**Przykład rozwiązany**

Dwie dodatnio naładowane końcówki są połączone metalowym przewodem. Jedna jest gładka i szeroka, druga ostra. Dodatnia próbka umieszczona tuż przy ostrzu może doświadczać większej siły mimo równości potencjałów obu końcówek. Natężenie pola opisuje lokalną zmianę potencjału z położeniem, a nie sam jego poziom.

:::dlaczego Potencjał i natężenie
Jednakowy potencjał na powierzchni przewodnika nie oznacza jednakowego pola tuż poza nią. Pole zależy od przestrzennego rozkładu ładunków.
:::

**Doświadczenie — obraz linii pola (VII.12a)**

W szkolnym zestawie do wizualizacji pola umieszcza się lekkie drobiny w cieczy izolacyjnej między elektrodami. Nauczyciel zasila elektrody źródłem przeznaczonym do zestawu, zgodnie z instrukcją producenta; uczniowie obserwują układ drobin dla elektrod zaokrąglonych i elektrod z ostrzem. Po odłączeniu zasilania i bezpiecznym rozładowaniu zestawu można zmienić elektrody. Drobiny ustawiają się wzdłuż pola; same nie wskazują zwrotu, który wyznacza się na podstawie znaków elektrod. Nie dotyka się elektrod podczas pracy.

:::pytanie
Dlaczego widoczna orientacja drobin nie rozstrzyga, która elektroda jest dodatnia?
Odpowiedź:
Drobiny pokazują przebieg i kierunek linii, lecz nie ich zwrot. Zamiana znaków elektrod odwraca zwrot pola.
:::

### 2.4 Polaryzacja dielektryków

:::pytanie
Dlaczego obojętny kawałek papieru może reagować na pole naelektryzowanego ciała, choć nie jest metalem?
Odpowiedź:
W izolatorze możliwe są niewielkie przesunięcia ładunków związanych lub uporządkowanie dipoli cząsteczkowych. Pole zmienia ich rozmieszczenie.
:::

Dielektryk jest izolatorem zdolnym do polaryzacji. W zewnętrznym polu centra ładunków dodatnich i ujemnych mogą się nieznacznie rozsunąć, a istniejące dipole mogą się częściowo uporządkować. Wypadkowe pole wewnątrz dielektryka często jest słabsze od pola zewnętrznego, jeżeli rozpatrujemy ustalony rozkład ładunków swobodnych. Polaryzacja nie oznacza swobodnego przepływu elektronów przez cały materiał.

:::rysunek e-dielektryk
Dwa kadry z prostokątnym izolatorem x = 0–6 cm, y = 0–3 cm, sześć owalnych cząsteczek na siatce 3×2. I: w każdej centra + i − nakładają się (zaznacz wspólny punkt). II: pole E_zew w prawo, pięć równoległych strzałek w tle; w każdej cząsteczce − przesunięty 0,2 cm w lewo, + 0,2 cm w prawo względem środka. Zaznacz powierzchniowe ładunki związane − po lewej i + po prawej. Wewnątrz osobna strzałka E_pol w lewo. Schemat jakościowy.
:::

**Przykład rozwiązany**

Izolowana płytka zawiera początkowo chaotycznie zorientowane dipole. Po włożeniu między przeciwnie naładowane elektrody część dipoli ustawia dodatnie końce ku elektrodzie ujemnej. Płytka pozostaje obojętna. Po usunięciu pola zwykły odwracalnie polaryzujący się dielektryk wraca do stanu bez makroskopowego uporządkowania.

:::pytanie
Czy idealny dielektryk w polu elektrostatycznym musi mieć E = 0 we wnętrzu, tak jak metal w równowadze?
Odpowiedź:
Nie. Ładunki związane mogą osłabiać pole, lecz zasadniczo go nie znoszą całkowicie.
:::

## Temat 3

### 3.1 Siła elektryczna i dynamika cząstki

:::pytanie
W tym samym polu znajdują się elektron i proton. Czy ich przyspieszenia mają ten sam zwrot i wartość?
Odpowiedź:
Nie. Ładunki mają przeciwne znaki, więc siły mają przeciwne zwroty, a ze względu na różne masy przyspieszenia mają różne wartości.
:::

W polu o natężeniu E na cząstkę o ładunku q działa siła elektryczna o wartości F = |q|·E. Jeżeli jest to jedyna niezrównoważona siła i masa m jest stała, wartość przyspieszenia wynosi a = |q|·E/m. W polu niejednorodnym przyspieszenie może zmieniać się podczas ruchu.

Pęd cząstki jest wektorem o wartości p = mv (dla prędkości znacznie mniejszych od prędkości światła). II zasada dynamiki wiąże jego zmianę z siłą: dla stałej siły wypadkowej wektor zmiany pędu jest iloczynem wektora siły i czasu jej działania, Δt. W przypadku zmiennej siły analogiczny związek dotyczy popędu, a nie iloczynu chwilowej siły i całego czasu.

**Przykład rozwiązany**

Jon o ładunku +2e i masie 6,64·10^{−27} kg znajduje się w polu o natężeniu 200 N/C. Pomijamy inne siły.

1. F = 2·1,602·10^{−19}·200 N = 6,408·10^{−17} N.
2. a = 6,408·10^{−17}/(6,64·10^{−27}) m/s² ≈ 9,65·10^{9} m/s², zgodnie ze zwrotem pola.

:::dlaczego Siła i prędkość
Siła określa zmianę pędu, nie jego aktualny zwrot. Cząstka może poruszać się przeciwnie do działającej siły i wówczas zmniejszać szybkość.
:::

:::pytanie
W jednorodnym polu, przy braku innych sił, jon o niezmienionej masie i ładunku w pewnej chwili ma dwa razy większą szybkość niż wcześniej. Czy wartość jego przyspieszenia również wzrosła dwukrotnie?
Odpowiedź:
Nie. Wartość a = |q|·E/m pozostaje stała.
:::

### 3.2 Ruch w jednorodnym polu elektrycznym

:::pytanie
Cząstka wpada do jednorodnego pola z prędkością prostopadłą do linii pola. Czy przez cały czas będzie poruszać się wzdłuż prostej?
Odpowiedź:
Nie, jeżeli działa na nią niezerowa siła elektryczna. Przyspieszenie prostopadłe do początkowej prędkości zmienia kierunek ruchu.
:::

Gdy natężenie pola jest stałe, przyspieszenie cząstki jest stałe. Ruch można analizować wzdłuż dwóch prostopadłych osi. W kierunku prostopadłym do pola nie ma składowej siły elektrycznej; składowa prędkości w tym kierunku jest stała. Wzdłuż pola prędkość zmienia się jednostajnie. Przy osi y równoległej do pola i osi x prostopadłej do pola:

v_x = v_{Ax}; v_y = v_{Ay} + a_y·t

Δx = v_{Ax}·t; Δy = v_{Ay}·t + a_y·t²/2

Jeżeli prędkość początkowa jest równoległa do pola, tor jest prostoliniowy. Przy niezerowej składowej prędkości prostopadłej do pola tor jest parabolą (w zakresie nierelatywistycznym, bez innych sił).

:::rysunek e-odchylenie
Osie x w prawo, y w górę, skala 1 cm na jednostkę rysunku. Pole pionowo w dół: równoległe strzałki co 1 cm w obszarze x = 0–6, y = −3–3. Dwa niezależne tory startujące w O = (0,0) z poziomą strzałką v_A długości 1 cm w prawo: dodatnia cząstka po paraboli y = −x²/12, ujemna po y = x²/12, do x = 6. Przy x = 3 zaznacz wektory przyspieszenia pionowo, odpowiednio w dół i w górę, oraz wektory prędkości styczne do torów. Podpisy +q, −q; linie pola odróżnione od torów.
:::

**Przykład rozwiązany**

Mała naładowana cząstka porusza się wzdłuż osi x z początkową składową prędkości 0,40 m/s, a jej początkowa składowa wzdłuż osi y wynosi zero. Jednorodne pole nadaje jej przyspieszenie a_y = −2,0 m/s². Obliczamy położenie po 0,20 s względem punktu startu.

1. Δx = 0,40·0,20 m = 0,080 m.
2. Δy = −2,0·0,20²/2 m = −0,040 m.

**Przykład częściowo rozwiązany**

W identycznym polu cząstka o tej samej masie i przeciwnym ładunku startuje z taką samą prędkością.

:::pytanie
Uzupełnij Δy = …·0,20²/2 m. Jakie będą współrzędne położenia względem punktu startu?
Odpowiedź:
Δy = +2,0·0,20²/2 m = +0,040 m. Δx = 0,080 m.
:::

:::dlaczego Składowe ruchu
Pole nie zmienia składowej pędu prostopadłej do siły. Przy zmianie znaku ładunku i zachowaniu innych danych zmienia się znak przyspieszenia wzdłuż pola.
:::

:::pytanie
Dlaczego wydłużenie obszaru jednorodnego pola w kierunku początkowej prędkości, prostopadłej do pola, może zwiększyć odchylenie cząstki?
Odpowiedź:
Jeżeli cząstka nie uderzy wcześniej w elektrodę, dłużej działa na nią siła, a przemieszczenie wzdłuż pola rośnie z kwadratem czasu.
:::

### 3.3 Potencjał, napięcie i praca siły elektrycznej

:::pytanie
Dodatni i ujemny ładunek o jednakowych wartościach bezwzględnych przemieszczają się między tymi samymi punktami pola. Czy siła elektryczna wykonuje nad nimi jednakową pracę ze znakiem?
Odpowiedź:
Nie, jeśli punkty mają różne potencjały. Prace mają przeciwne znaki.
:::

Energia potencjalna E_p opisuje energię związaną z położeniem ładunku w polu. Potencjał V jest wielkością skalarną opisującą energię potencjalną przypadającą na jednostkę ładunku przy ustalonym poziomie odniesienia: V = E_p/q. Jednostką jest wolt (V = J/C). Napięcie między punktami A i B definiujemy jako U_{AB} = V_A − V_B. Potencjał maleje w kierunku pola.

Praca wykonana przez siłę elektrostatyczną przy przemieszczeniu ładunku q z A do B:

W_{AB} = −ΔE_p = q·(V_A − V_B) = q·U_{AB}

Jeżeli działa wyłącznie siła elektryczna, ΔE_k = W_{AB}. Dodatnia praca zwiększa energię kinetyczną. Praca siły zewnętrznej przy bardzo powolnym przemieszczaniu bez zmiany energii kinetycznej ma przeciwny znak.

W polu jednorodnym, dla punktów rozdzielonych odległością d wzdłuż linii pola, wartość różnicy potencjałów wynosi |U| = E·d. Jeżeli odcinek jest ukośny, znaczenie ma jego rzut na kierunek pola. Punkty na powierzchni ekwipotencjalnej mają jednakowy potencjał.

:::rysunek e-ekwipotencjalne
Osie x i y w cm, x w prawo. Jednorodne pole E = 500 N/C w prawo. Pionowe linie przerywane x = 0, 2, 4, 6 cm opisane V = 30, 20, 10, 0 V, od y = −2 do +3 cm. Poziome strzałki E w prawo na y = −1, 0, 1, 2 cm. Punkty A = (0,0), B = (4,2) cm, C = (4,−1) cm. Odcinek AB przerywany i poziomy rzut długości 4 cm. Linie ekwipotencjalne odróżnione od linii pola.
:::

**Przykład rozwiązany**

Ładunek −3 nC przemieszcza się z punktu o potencjale 30 V do punktu o potencjale 10 V.

1. U_{AB} = 30 − 10 V = 20 V.
2. W_{AB} = −3·10^{−9}·20 J = −60 nJ.
3. ΔE_p = +60 nJ. Jeśli pole jest jedynym źródłem pracy, energia kinetyczna maleje o 60 nJ; ruch jest możliwy, jeśli początkowa energia wystarcza.

**Przykład częściowo rozwiązany**

W polu z rysunku cząstka porusza się z B do C.

:::pytanie
Uzupełnij U_{BC} = 10 − … V i oblicz pracę pola dla dowolnego q.
Odpowiedź:
U_{BC} = 10 − 10 V = 0 V, więc W_{BC} = 0 J.
:::

:::dlaczego Napięcie i natężenie
Napięcie opisuje różnicę potencjałów między dwoma punktami, a natężenie opisuje pole w punkcie. W jednorodnym polu 500 N/C na odcinku 2 cm wzdłuż pola potencjał spada o 10 V; przy przesunięciu poprzecznym nie zmienia się.
:::

:::pytanie
Czy ujemna praca siły elektrycznej oznacza ujemną wartość energii kinetycznej?
Odpowiedź:
Nie. Oznacza jej zmniejszenie, jeżeli innych prac nie ma; sama energia kinetyczna pozostaje nieujemna.
:::

### 3.4 Energia w polu centralnym i praca siły zmiennej

:::pytanie
Czy pole elektrostatyczne może wykonać niezerową pracę przy powrocie cząstki do punktu, z którego wyruszyła?
Odpowiedź:
Nie, jeśli rozkład źródeł pola pozostaje nieruchomy. Praca na drodze zamkniętej w polu elektrostatycznym wynosi zero.
:::

Dla pola punktowego źródła Q przyjmujemy zerowy potencjał w nieskończoności. W odległości r od źródła:

V = kQ/r; E_p = kQq/r

Znaki Q i q pozostają w tych wzorach. Energia potencjalna może być dodatnia lub ujemna względem przyjętego poziomu odniesienia. W polu centralnym, przy nieruchomym źródle i braku pracy innych sił, E_k + E_p jest stałe. Praca pola zależy od położenia początkowego i końcowego, a nie od kształtu toru.

W ruchu wzdłuż osi r pracę siły zmiennej reprezentuje pole ze znakiem pod wykresem jej współrzędnej F_r(r), liczone od położenia początkowego do końcowego. Jeżeli wykres przedstawia wartość F, a ruch zachodzi zgodnie ze zwrotem siły, pole geometryczne nad przedziałem odległości daje dodatnią pracę; przy ruchu przeciwnym — ujemną. Dla toru dowolnego należy uwzględnić składową siły wzdłuż przemieszczenia. Nie zastępujemy krzywej prostą bez zaznaczenia, że to przybliżenie.

**Przykład rozwiązany**

Nieruchome źródło +2 μC wytwarza pole. Punkt A jest oddalony od niego o 0,50 m, a punkt B — również o 0,50 m, ale leży na innej półprostej wychodzącej ze źródła.

1. V_A = V_B = 8,99·10^{9}·2·10^{−6}/0,50 V = 35,96 kV.
2. W_{AB} = q·(V_A − V_B) = 0 J niezależnie od znaku q i kształtu toru (przy nieruchomym źródle).

:::rysunek e-praca-wykres
Osie s [cm] w prawo od 0 do 6, F [mN] w górę od 0 do 5. Linia łamana od (0,1) do (2,1), potem do (4,5), następnie do (6,3). Pod krzywą w przedziale s = 0–4 zaznacz dwa pola: prostokąt o szerokości 2 cm i wysokości 1 mN oraz trapez o szerokości 2 cm i wysokościach 1 i 5 mN. Podpis „siła zgodna z ruchem”; wykres ćwiczy ogólną interpretację pracy, nie przedstawia pola pojedynczego ładunku punktowego.
:::

**Przykład częściowo rozwiązany**

Na rysunku siła wzdłuż drogi jest zmienna. Dla pierwszych 2 cm W = 1 mN·2 cm = 20 μJ.

:::pytanie
Ile wynosi praca na odcinku od 2 do 4 cm i ile łącznie od 0 do 4 cm?
Odpowiedź:
W = (1 + 5)/2·2 mN·cm = 60 μJ. Łącznie 80 μJ.
:::

:::dlaczego Wartość siły i praca
Sama wartość siły w jednym punkcie nie określa pracy podczas przemieszczenia. Pole pod wykresem uwzględnia wszystkie wartości siły na drodze, a znak pracy zależy od jej zwrotu względem ruchu.
:::

:::pytanie
Ładunek przemieszcza się po okręgu wokół nieruchomego ładunku punktowego. Czy siła elektryczna wykonuje pracę na ćwiartce okręgu?
Odpowiedź:
Nie. Promieniowa siła jest prostopadła do chwilowego przemieszczenia, a początek i koniec łuku mają ten sam potencjał.
:::

### 3.5 Kondensator płaski i energia pola

:::pytanie
Dwie metalowe okładki kondensatora mają ładunki +Q i −Q. Czy zerowy ładunek całego kondensatora oznacza brak pola między okładkami?
Odpowiedź:
Nie. Pola obu okładek między nimi mają zgodne zwroty, więc mogą się wzmacniać.
:::

Kondensator to układ dwóch oddzielonych izolatorem lub próżnią przewodników, między którymi istnieje napięcie. Typowo na okładkach występują ładunki o przeciwnych znakach i jednakowych wartościach bezwzględnych. W kondensatorze płaskim, z dala od brzegów dużych równoległych okładek, pole można uznać za jednorodne. Ma zwrot od okładki dodatniej do ujemnej, a jego wartość wynosi E = |U|/d, gdzie d to odstęp okładek. Przy rozładowaniu energia zgromadzona w polu może zostać przekazana innym elementom, np. lampie błyskowej.

:::rysunek e-kondensator
Dwa prostokąty przedstawiające równoległe płyty w przekroju: lewa x = 0 cm, prawa x = 3 cm, y = 0–7 cm. Na wewnętrznych powierzchniach znaki + i − w równych odstępach. Pięć poziomych linii pola ze strzałkami w prawo; odcinek d = 3 cm pomiędzy płytami na y = −0,7 cm, pod nim U = 120 V. Przy środku wektor E w prawo. Przy brzegach można zaznaczyć po jednej lekko zakrzywionej linii pola na każdym końcu. Bez osi liczbowych.
:::

**Przykład rozwiązany**

Między okładkami oddalonymi o 3,0 cm utrzymywane jest napięcie 120 V.

E = 120/0,030 V/m = 4000 V/m = 4,0 kV/m.

**Przykład częściowo rozwiązany**

Przy niezmienionym napięciu zmniejszono odstęp do 1,5 cm.

:::pytanie
Uzupełnij E = 120/… V/m i porównaj pola.
Odpowiedź:
E = 120/0,015 V/m = 8000 V/m. Pole jest dwa razy silniejsze.
:::

:::dlaczego Pole kondensatora
Związek E = |U|/d dotyczy pola jednorodnego. Gdy napięcie jest stałe, zmniejszenie odstępu zwiększa natężenie; nie oznacza to, że taki sam skutek nastąpi przy dowolnych warunkach elektrycznych, np. przy odłączonym źródle napięcia.
:::

**Uzupełnienie — pojemność kondensatora (poza bezpośrednimi wymaganiami VII PP 2024)**

Pojemność C określa, jaki ładunek o wartości Q przypada na napięcie o wartości |U|: C = Q/|U|. Jednostką jest farad (F). W idealnym kondensatorze płaskim C = ε_0·ε_r·S/d, gdzie ε_0 ≈ 8,854·10^{−12} F/m jest przenikalnością elektryczną próżni, ε_r względną przenikalnością jednorodnego liniowego dielektryka wypełniającego odstęp, a S polem powierzchni jednej okładki. Pomijamy efekty brzegowe. W liniowym kondensatorze energia pola wynosi E_kond = C·U²/2 = Q²/(2C). Dielektryk zwiększa pojemność; przy stałym ładunku zmniejsza napięcie i pole, a przy stałym napięciu zwiększa ładunek na okładkach.

**Przykład rozwiązany**

Kondensator o pojemności 20 μF naładowano do 5,0 V.

Q = 20 μF·5 V = 100 μC; E_kond = 20·10^{−6}·5²/2 J = 250 μJ.

**Doświadczenie — przekazywanie energii podczas rozładowania (VII.12b)**

W szkolnym zestawie niskonapięciowym nauczyciel ładuje odpowiednio dobrany kondensator ze źródła zgodnego z jego dopuszczalnym napięciem i biegunowością. Po odłączeniu źródła zamyka obwód rozładowania przez rezystor i diodę LED, dobrane do parametrów zestawu. Krótkie świecenie i jego zanik wskazują przekazywanie energii oraz rozładowanie. Nie zwiera się okładek; nie używa się kondensatorów sieciowych ani układów wysokiego napięcia. Zależnie od pojemności i rezystancji czas świecenia może być różny.

:::pytanie
Dlaczego LED może świecić przez pewien czas po odłączeniu źródła napięcia, jeśli pozostaje połączona w odpowiednio zamkniętym obwodzie z kondensatorem?
Odpowiedź:
Kondensator przekazuje wcześniej zgromadzoną energię do obwodu, a napięcie na nim maleje podczas rozładowania.
:::

# C. Wskazówki i audyt zadań CKE

## C.1 Wskazówki

Tablica `electrostaticsCoaching.cke` jest płaskim zestawieniem w kolejności pliku źródłowego; komentarze identyfikują wiązki, a obiekty zachowują nazwy pól i typy z wzoru. Nie dodano opcjonalnych `probes` i `link`, ponieważ nie podano mapowania indeksów wiązek portalu i nie są wymagane. W `explain` podano zasadę, a nie wynik końcowy.

```javascript
const electrostaticsCoaching = {
  cke:[
    // maj 2026 · 7.1
    {
      plain:"Wybierz rysunek przedstawiający wypadkową siłę działającą na Q_3. Uwzględnij oba pozostałe ładunki.",
      skill:"Wyznaczam kierunek i zwrot wypadkowej siły elektrycznej.",
      hints:[
        "Rozpatrz osobno oddziaływanie każdego z dwóch źródeł z Q_3.",
        "Ustal, która para ładunków się przyciąga, a która odpycha. Porównaj odległości od Q_3.",
        "Siła od ładunku oddalonego o przekątną ma połowę wartości siły od ładunku odległego o bok. Dodaj wektory w tej proporcji."
      ],
      explain:"Prawo Coulomba określa wartość każdego oddziaływania, a znak ładunków — jego zwrot. Wypadkowa jest sumą wektorową, więc jej zwrot zależy od obu kierunków i względnych wartości sił."
    },
    // maj 2026 · 7.2
    {
      plain:"Wyprowadź wzór na wartość natężenia w P w zależności od k, Q i a. Pole liczbowe sprawdza jedynie współczynnik wzoru.",
      skill:"Wyznaczam wypadkowe natężenie od kilku ładunków punktowych.",
      hints:[
        "Narysuj w punkcie P osobne wektory natężenia od każdego źródła.",
        "Dwa źródła leżą w odległości a, a trzecie w odległości a√2. Zastosuj prawo odwrotnego kwadratu odległości.",
        "Najpierw dodaj dwa prostopadłe wektory o równych wartościach; następnie porównaj zwrot ich sumy ze zwrotem trzeciego wektora. Wyłącz wspólny czynnik kQ/a²."
      ],
      explain:"Każdy ładunek wytwarza w P własne pole. Natężenie wypadkowe uwzględnia zarówno wartości, jak i zwroty poszczególnych wektorów."
    },
    // maj 2024 · 6
    {
      plain:"Narysuj w S wektor wypadkowego natężenia i wyprowadź wzór na jego wartość. Pole kontrolne sprawdza współczynnik przy kq/a².",
      skill:"Rozpoznaję symetrię układu ładunków i wyznaczam wypadkowe pole.",
      hints:[
        "Porównaj odległości wszystkich źródeł od S oraz wartości i znaki ich ładunków.",
        "Dwa równe ładunki leżą na przeciwległych końcach jednej przekątnej. Sprawdź zwroty ich wektorów w S.",
        "Dla pola, które pozostaje po uwzględnieniu symetrii, użyj odległości równej połowie przekątnej i ustal zwrot wynikający ze znaku źródła."
      ],
      explain:"Równe wektory o przeciwnych zwrotach dają wektor zerowy. Wartość pozostałego natężenia zależy od rzeczywistej odległości między źródłem i punktem obserwacji."
    },
    // Informator 15 · 15.1
    {
      plain:"Określ rozmieszczenie ładunków w obojętnym klocku oraz rodzaj jego oddziaływania z kulką.",
      skill:"Przewiduję skutki indukcji elektrostatycznej w obojętnym przewodniku.",
      hints:[
        "Przypomnij sobie, które składniki materii mogą swobodnie zmieniać położenie w metalu.",
        "Ustal zwrot siły działającej na te składniki od dodatniej kulki. Całkowity ładunek klocka pozostaje stały.",
        "Porównaj odległości kulki od obszarów z nadmiarem i niedoborem elektronów oraz wynikające z nich wartości oddziaływań."
      ],
      explain:"W izolowanym przewodniku indukcja zmienia rozkład ładunku, a nie jego sumę. Oddziaływanie z zewnętrzną kulką zależy od całego rozkładu ładunku i odległości od poszczególnych obszarów."
    },
    // Informator 15 · 15.2
    {
      plain:"Ustal znak całkowitego ładunku klocka w D2 i uzasadnij go, uwzględniając indukcję oraz oddziaływania elektryczne.",
      skill:"Wnioskuję o znaku ładunku przewodnika na podstawie równowagi oddziaływań.",
      hints:[
        "Brak wypadkowego oddziaływania nie oznacza, że nie ma żadnych ładunków.",
        "Porównaj D2 z D1. Zastanów się, jak indukcja wpływa na oddziaływanie obojętnego przewodnika.",
        "Aby wypadkowa siła na dodatnią kulkę zniknęła, oddziaływanie odpychające musi równoważyć przyciągające. Ustal, jaki nadmiar ładunku może to zapewnić."
      ],
      explain:"W przewodniku zachodzi redystrybucja ładunków. Zanik siły wypadkowej może wynikać z równoważenia się oddziaływań przyciągających i odpychających, a nie z zaniku pola w całym otoczeniu."
    },
    // czerwiec 2025 · 9.1
    {
      plain:"Skonstruuj w punkcie B wektor p_B z właściwym kierunkiem, zwrotem i długością. Odczytaj jego wartość w jednostkach kratki.",
      skill:"Dodaję wektor zmiany pędu do pędu początkowego.",
      hints:[
        "Wyznacz zwrot siły elektrycznej działającej na proton na podstawie znaku jego ładunku.",
        "Zmiana pędu ma zwrot stałej siły wypadkowej. Narysuj ją w skali kratek zgodnej z poleceniem.",
        "Przenieś p_A równolegle do B i dodaj wektor zmiany pędu metodą trójkąta lub równoległoboku. Zwróć uwagę na pionowe składowe."
      ],
      explain:"II zasada dynamiki wiąże zmianę pędu z siłą i czasem jej działania. Pęd końcowy otrzymuje się przez dodawanie wektorów, nie przez dodawanie samych ich długości."
    },
    // czerwiec 2025 · 9.2
    {
      plain:"Oblicz natężenie pola na podstawie zmiany pędu protonu i czasu jego ruchu w polu.",
      skill:"Łączę zmianę pędu z siłą elektryczną i natężeniem pola.",
      hints:[
        "Najpierw wyznacz pęd początkowy z masy i prędkości.",
        "Zmiana wartości wektora pędu w sensie jego długości nie jest tym samym co wartość wektora zmiany pędu. Użyj podanej wartości Δp_{AB} jako części p_A.",
        "Połącz Δp_{AB} = F·Δt oraz F = eE; wyznacz E i przelicz mikrosekundy na sekundy."
      ],
      explain:"W jednorodnym polu siła na proton jest stała. Wartość wektora zmiany pędu jest równa iloczynowi wartości tej siły i czasu jej działania."
    },
    // czerwiec 2024 · 8.1
    {
      plain:"Określ, jak zmienia się wartość przyspieszenia poruszającej się kulki, i wybierz uzasadnienie odnoszące się do siły.",
      skill:"Wnioskuję o zmianie przyspieszenia na podstawie zależności siły od odległości.",
      hints:[
        "Sprawdź, czy odległość kulek podczas ruchu rośnie, czy maleje.",
        "Odczytaj z wykresu albo z prawa Coulomba, co wtedy dzieje się z wartością siły.",
        "Masa kulki jest stała. Zastosuj II zasadę dynamiki w postaci a = F/m do porównania kolejnych położeń."
      ],
      explain:"Jeżeli masa jest stała, wartość przyspieszenia jest proporcjonalna do wartości siły wypadkowej. W polu niejednorodnym siła elektryczna zależy od położenia."
    },
    // czerwiec 2024 · 8.2
    {
      plain:"Wyznacz pracę siły elektrycznej podczas ruchu od A do B, a następnie szybkość kulki w B. Zapisz rachunek i jednostki.",
      skill:"Wyznaczam zmianę energii kinetycznej z pracy zmiennej siły elektrycznej.",
      hints:[
        "Ustal, czy siła ma zwrot zgodny z przemieszczeniem i jaką energię kinetyczną kulka miała na początku.",
        "Wyznacz pole pod krzywą F(r) w przedziale między podanymi odległościami. Możesz też skorzystać ze zmiany energii potencjalnej ładunków różnoimiennych.",
        "Dla drugiej metody użyj E_p = −k|Q_1·Q_2|/r i F = k|Q_1·Q_2|/r², aby powiązać energię potencjalną z danymi z wykresu. Wstaw pracę do ΔE_k = W i wyznacz szybkość."
      ],
      explain:"Praca siły wypadkowej jest równa zmianie energii kinetycznej. W elektrostatyce tę samą pracę można obliczyć z ubytku energii potencjalnej, dlatego zmienność siły nie wymaga stosowania wzoru dla stałego przyspieszenia."
    }
  ]
};
```

## C.2 Audyt merytoryczny i korekty

Zakres audytu: dziewięć podzadań z dostarczonego pliku, ich opisy, rachunki i kody skonfrontowane z treścią wymagań. Nie jest to ponowna transkrypcja wszystkich oficjalnych arkuszy ani kontrola oryginalnych grafik; bez ich obrazów nie można zweryfikować dokładnego układu kratek i skali rysunków. Podane niżej wartości punktowe i historyczne przypisania pozostają danymi źródłowymi. Kody dodatkowe są propozycją indeksowania dydaktycznego, a nie deklaracją, że CKE wpisała je do klucza.

### Maj 2026 · 7.1

Wynik A zgodny z opisem rysunków. Przyjmując jednostkę F_ref = kQ²/a², współrzędne sił wynoszą (−1,0) oraz (1/(2√2),1/(2√2)). Wypadkowa ma współrzędne (−0,64645; +0,35355) w tej jednostce. Kierunek w lewo i górę, około 28,7° powyżej kierunku w lewo. Kody I.5, I.7, II.12, VII.2 są adekwatne. Brak numerycznych dystraktorów w pliku; nie należy przypisywać arbitralnego rachunku literom B–D bez oryginalnych rysunków.

### Maj 2026 · 7.2

Współczynnik i wszystkie trzy wartości błędów są poprawne. Korekta notacji, aby nie sugerować sumowania wartości skalarnych:

- Stare: „E_P = E_1 + E_2 + E_3 (wektorowo).” → Nowe: „Wektor natężenia w P jest sumą wektorów natężeń od Q_1, Q_2 i Q_3. W dalszym rachunku E_1, E_2, E_3 i E_P oznaczają wartości tych wektorów.”
- Stare: „wektory są prostopadłe i odpychają od Q_1 i Q_3” → Nowe: „wektory są prostopadłe i mają zwroty od dodatnich źródeł Q_1 i Q_3”. Pole nie odpycha samo w sobie; zwrot siły zależy również od znaku ładunku próbnego.

Rachunki dystraktorów po podzieleniu przez kQ/a²:

| Wartość | Pomyłka | Rachunek |
| --- | --- | --- |
| 1,914 | Dodano wartości dwóch przeciwnie skierowanych wektorów po poprawnym złożeniu E_1 i E_3 | √2 + 0,5 = 1,9142… |
| 0,414 | Odległość od Q_2 przyjęta jako a | √2 − 1 = 0,4142… |
| 1,5 | Dodano skalarne wartości E_1 i E_3, a następnie odjęto E_2 | 1 + 1 − 0,5 = 1,5 |

I.5, I.7, VII.3 i VII.4 adekwatne. Pole kontrolne: poprawne jako test współczynnika, tolerancja bezwzględna np. 0,005 (przy poleceniu podania do 0,001 lub 0,01); pełna odpowiedź wymaga samodzielnego wzoru (kQ/a²)(√2 − 1/2), z rozpisaniem konstrukcji/sumowania wektorów. Pole liczbowe nie może przyznawać 4 pkt CKE za samą liczbę.

### Maj 2024 · 6

Rozwiązanie, zwrot wektora i wszystkie dystraktory poprawne. W jednostce kq/a²:

| Wartość | Pomyłka | Rachunek |
| --- | --- | --- |
| 1 | Odległość od środka przyjęta jako bok | a²/a² = 1 |
| 10 | Sumowanie trzech wartości bez uwzględnienia zwrotów | 4 + 2 + 4 = 10 |
| 0,5 | Odległość przyjęta jako cała przekątna | a²/(a√2)² = 0,5 |

Pole współczynnika 2 (np. tolerancja 0,01) uzupełnia, ale nie zastępuje rysunku i wzoru. Wektor zaczepiony w S, na prostej SQ_2, zwrócony do Q_2 (na prawo i w dół), podpisany E_S. Uznawać różne długości, o ile arkusz nie ustala skali; sprawdzać kierunek, zwrot i podpis. Obecne kryteria samooceny nie wymagają jawnie końcowego wzoru:

- Stare: „Narysowałem E_S na odcinku SQ_2 ze zwrotem ku Q_2.” → Nowe: „Narysowałem i podpisałem E_S z początkiem w S, w kierunku SQ_2 i ze zwrotem ku Q_2; zapisałem wzór E_S = 2kq/a².”

### Informator 15 · 15.1

B–2 poprawne. Wyjaśnienie rozkładu uściślić:

- Stare: „Dodatnia kulka przyciąga elektrony swobodne w metalu, więc bliżej kulki gromadzi się ładunek ujemny, a po przeciwnej stronie zostaje nadmiar dodatniego.” → Nowe: „Dodatnia kulka przyciąga elektrony przewodnictwa, więc na bliższej powierzchni pojawia się nadmiar elektronów (ładunek ujemny), a na dalszej ich niedobór (ładunek dodatni).”

Zachowanie ładunku dotyczy całego izolowanego klocka, nie obu stron osobno. Kody VII.1, VII.6 i VI.4 SP adekwatne. Odpowiedź jakościowa; ładunki powierzchniowe są rozłożone ciągle, brak danych do obliczenia rzeczywistej wartości siły. Dwa wybory razem są warunkiem pełnego wyniku.

### Informator 15 · 15.2

Wniosek dodatni poprawny w opisanym doświadczeniu. Uściślenie argumentacji i języka:

- Stare: „Ponieważ ładunki dodatnie są dalej, a siła maleje z odległością, musi ich być więcej niż ujemnych.” → Nowe: „W jakościowym modelu indukcji, w którym bliższy obszar ujemny przyciąga kulkę silniej na jednostkę ładunku niż dalszy obszar dodatni ją odpycha, zrównoważenie sił wymaga większej łącznej wartości dodatniego ładunku powierzchniowego. Całkowity ładunek klocka jest więc dodatni. Przy zerowym ładunku, jak w D1, dominuje przyciąganie; nadmiar ładunku ujemnego nie zapewni potrzebnego odpychania.”

Nie używać tego argumentu jako uniwersalnej metody dokładnego obliczania sił od dowolnego przewodnika; jest to model jakościowy opisujący doświadczenie. Kody VII.1, VII.6, VI.2 i VI.4 SP adekwatne. Sam wybór znaku nie zastępuje uzasadnienia. Brak danych do obliczeń liczbowych w tym doświadczeniu.

### Czerwiec 2025 · 9.1

Poprawna konstrukcja: przy osi x w prawo i y w górę p_A ma współrzędne (8,−6) ujp, a zmiana pędu (0,+6) ujp. Pęd końcowy (8,0) ujp. Wszystkie dystraktory poprawne:

| Wartość (ujp) | Pomyłka | Rachunek |
| --- | --- | --- |
| 4 | Odjęcie długości wektorów | 10 − 6 = 4 |
| 16 | Dodanie długości wektorów | 10 + 6 = 16 |
| 14,4 | Zmiana pędu skierowana w dół | √(8² + (−6 − 6)²) = √208 ≈ 14,422 |

- Stare: „Suma p_B = p_A + Δp_{AB} ma 8 kratek w prawo i 0 w pionie: poziomy wektor o długości 8 ujp.” → Nowe: „Wektor p_B jest sumą wektora p_A i wektora Δp_{AB}. Ma współrzędne (8,0) ujp, czyli jest poziomy, zwrócony w prawo i ma długość 8 ujp.”
- Stare: „Narysowałem Δp_{AB} w punkcie B zgodnie ze zwrotem pola E.” → Nowe: „Skonstruowałem Δp_{AB} o długości 6 kratek zgodnie ze zwrotem pola E, stosując metodę równoległoboku lub trójkąta.” W metodzie trójkąta nie należy wymagać, by oba wektory składowe były zaczepione w B.
- Stare: „Dodałem wektory metodą równoległoboku lub trójkąta.” → Nowe: „Dodałem wektory metodą równoległoboku lub trójkąta, a wynikowy p_B narysowałem w B jako poziomą strzałkę w prawo o długości 8 kratek.”

Pole 8 ujp (np. tolerancja 0,1 ujp) sprawdza długość, nie kierunek i zwrot. Rysunek musi być osobno sprawdzony — ręcznie lub z jednoznacznego zapisu dwóch współrzędnych i położenia początku na kratce; nie twierdzić, że kontrola samej długości weryfikuje pełną odpowiedź. Kody I.6, I.7, II.14, VII.3, VII.7 adekwatne; I.5 jest dodatkowym trafnym tagiem dydaktycznym.

### Czerwiec 2025 · 9.2

Wartość 62,7 N/C jest poprawna. Dla jasności:

- Stare: „Wartości pędu i zmiany pędu wiąże zależność Δp_{AB} = 0,6·p_A.” → Nowe: „Wartość wektora zmiany pędu jest równa 0,6 wartości wektora pędu początkowego: Δp_{AB} = 0,6·p_A.” Nie jest to wektorowa równość ani różnica długości p_B − p_A.

| Wartość (N/C) | Pomyłka | Rachunek |
| --- | --- | --- |
| 104 | Użyto wartości całego pędu | 1,673·10^{−23}/(1,602·10^{−25}) = 104,43… |
| 174 | Podzielono pęd przez 0,6 zamiast pomnożyć | 104,43…/0,6 = 174,05… |

Proponowane pole: 62,7 N/C, tolerancja 0,35 N/C (obejmująca także 62,66 i 63). Kody II.13, II.14, VII.3, VII.7 adekwatne. Kryteria zachować, doprecyzować w interfejsie, że mowa o wartościach wektorów.

### Czerwiec 2024 · 8.1

A–1 poprawne. Z wykresu: w A przyspieszenie 0,0002/0,005 = 0,04 m/s², w B 0,0008/0,005 = 0,16 m/s². Jest czterokrotnie większe przy dwukrotnym zmniejszeniu odległości. Nie trzeba dodawać rachunku do odpowiedzi zamkniętej. Kody archiwalne poprawne merytorycznie; ich odpowiedniki podano w C.3.

### Czerwiec 2024 · 8.2

Wynik 0,089 m/s poprawny. Różnoimienność ładunków i model Coulomba stanowią warunki szczególnej metody z iloczynami Fr.

- Stare: „Praca to różnica F_B·r_B − F_A·r_A albo pole pod wykresem między A i B.” → Nowe: „Dla przyciągających się ładunków punktowych i ruchu od A do B praca pola to F_B·r_B − F_A·r_A. Równoważnie można oszacować dodatnią pracę jako pole pod wykresem wartości F(r) między r_B a r_A. Nie jest to ogólny wzór dla dowolnej siły zmiennej.”
- Stare: „typowy błąd 0.1: Pracę obliczono jako średnią siłę razy przemieszczenie. Siła nie zmienia się liniowo – policz pole pod krzywą lub użyj energii potencjalnej.” → Nowe: „typowy błąd 0.100: Jako średnią siłę przyjęto średnią arytmetyczną wartości końcowych F_A i F_B. Wykres nie jest prostą, więc metoda jednego trapezu daje zawyżony szacunek. Oszacuj pole pod rzeczywistą krzywą lub użyj zmiany energii potencjalnej.”
- Stare: „to samo daje różnica energii potencjalnych: E_p = −F·r” → Nowe: „Dla pary różnoimiennych ładunków punktowych, przy zerze energii w nieskończoności, E_p = −k|Q_1·Q_2|/r = −F·r. Praca pola wynosi E_{pA} − E_{pB}.”
- Stare: „Obliczyłem pracę jako pole pod wykresem F(r) albo z energii potencjalnej E_p = −F·r.” → Nowe: „Wyznaczyłem pracę jako oszacowanie pola pod krzywą F(r), uwzględniając zgodność zwrotu siły z ruchem, albo z ubytku energii potencjalnej oddziaływania Coulomba.”

| Wartość (m/s) | Pomyłka | Rachunek |
| --- | --- | --- |
| 0,126 | Uznano iloczyn F_B·r_B za pracę | W = 0,0008·0,05 = 40 μJ; v = √(2·40·10^{−6}/0,005) = 0,12649… |
| 0,100 | Zastosowano pojedynczy trapez zamiast krzywej | W = (0,0002 + 0,0008)/2·0,05 = 25 μJ; v = √(2·25·10^{−6}/0,005) = 0,1 |

Wartość z jednego trapezu jest szacunkiem zawyżonym, nie błędem samej idei aproksymacji pola. [Odtworzone zasady oceniania zadania 8.2](https://maturownik.com/fizyka-rozszerzona/zadania/fizyka-rozszerzona-2024-czerwiec-z8-2) dopuszczają przybliżoną wartość pracy z wykresu. Nie należy automatycznie oznaczać każdej wartości 0,100 jako dowodu popełnienia tej pomyłki. Dla pola liczbowego proponuję rozdzielić metodę dokładną (0,0894, tolerancja np. 0,001 m/s) od oszacowania graficznego (samoocena na podstawie wykresu; nie ustalam oficjalnych granic bez oryginalnej skali i klucza). Kody archiwalne poprawne merytorycznie, z uwagą o dodatkowym tagu II.22 PP 2024 dla metody graficznej.

## C.3 Mapowanie kodów archiwalnych

| Zadanie | Wymagania 2023–2024 | PP 2024 | Zakres odpowiadający |
| --- | --- | --- | --- |
| maj 2024 · 6 | I.6 | I.6 | Graficzne przedstawienie zjawiska |
| maj 2024 · 6 | VII.4 | VII.4 | Pole od kilku ładunków punktowych |
| czerwiec 2024 · 8.1 | I.7 | I.7 | Interpretacja treści, wykresów i rysunków |
| czerwiec 2024 · 8.1 | VI.2 (SP) | VI.2 (SP) | Przyciąganie i odpychanie ładunków |
| czerwiec 2024 · 8.1 | II.13 | II.13 | Zasady dynamiki |
| czerwiec 2024 · 8.1 | VII.2 | VII.2 | Prawo Coulomba |
| czerwiec 2024 · 8.2 | I.2 | I.2 | Korzystanie z tablic i wzorów |
| czerwiec 2024 · 8.2 | I.7 | I.7 | Interpretacja informacji |
| czerwiec 2024 · 8.2 | II.20 | II.20 | Energia mechaniczna; PP 2024 jawnie obejmuje związek pracy siły wypadkowej ze zmianą energii kinetycznej |
| czerwiec 2024 · 8.2 | VII.5 | VII.7 | Ruch ładunków w polu |
| czerwiec 2024 · 8.2 | VII.6 | VII.8 (oraz VII.9 w zakresie obliczeń w polu centralnym) | Praca i zmiana energii potencjalnej; obliczanie zmian energii |

Wszystkie podane stare kody mają odpowiedniki. Dodatkowy kod II.22 PP 2024 dotyczy pola pod wykresem siły od drogi (w 8.2 jako metoda obliczenia pracy). Dla maj 2024 · 6 można dodatkowo indeksować I.5 i VII.3, ale nie zastępują one oryginalnych kodów. Kody VII.5 i VII.6 archiwalne nie mogą być użyte jako ich obecne odpowiedniki: obecnie dotyczą odpowiednio symetrii sferycznej i przewodników.

# D. Wiązki fizLOGOS

Każda z trzech wiązek używa sygnatur `openTask` i `num` z dostarczonego wzoru. W zadaniach wymagających rysunku lub argumentacji wartości kontrolne nie zastępują pełnej konstrukcji ani uzasadnienia. W E02 odpowiedzi jakościowe mają jawne kody 1–3, ponieważ wzór udostępnia wyłącznie `num` jako pole kontrolne; kody nie są wielkościami fizycznymi. Ocena argumentacji pozostaje elementem samooceny.

## E01 Pole elektryczne w układzie elektrod punktowych

```javascript
Object.assign(bundles.find(b=>b.code==="E1"),{
  transfer:"W CKE składa się siły i pola w geometrii kwadratu, a w wiązce fizLOGOS analizuje się ich składowe w układzie osiowym z nierównymi ładunkami i różnymi odległościami.",
  own:{
    name:"Pole elektryczne w układzie elektrod punktowych",source:"fizLOGOS · wiązka E01",img:"e01",
    alt:"Układ osi x i y z dodatnim ładunkiem A na lewo od O, ujemnym B nad O i dodatkowym dodatnim C na prawo od O w drugim etapie.",
    intro:"W próżni unieruchomiono dwa ładunki punktowe A = +30 nC i B = −40 nC. A leży 0,30 m na lewo od O, a B 0,30 m powyżej O. Oś x jest skierowana w prawo, oś y w górę. Przyjmij k = 8,99·10^{9} N·m²/C². W zadaniu 1.1 w O umieszcza się niezaburzający źródeł ładunek próbny −20 nC. W kolejnych zadaniach ładunku próbnego nie ma.",
    tasks:[
      openTask("1.1","Siła działająca na ładunek próbny","Narysuj wektory obu sił oraz ich wypadkową. Oblicz współrzędne siły wypadkowej i jej wartość w μN.",[
        num("F_x",-59.933,"μN",{"59.933":"Siła na ładunek ujemny ma zwrot przeciwny do natężenia pola."},0.1),
        num("F_y",-79.911,"μN",{"79.911":"Ujemny ładunek próbny jest odpychany przez ujemne źródło B."},0.1),
        num("F_w",99.889,"μN",{"139.844":"Dodano wartości prostopadłych sił zamiast złożyć wektory."},0.2)],3,
        "A przyciąga próbkę w lewo, B odpycha ją w dół. F_x = −k·30·10^{−9}·20·10^{−9}/0,30² N ≈ −59,93 μN; F_y ≈ −79,91 μN; F_w = √(F_x² + F_y²) ≈ 99,89 μN. Wypadkowa ma zwrot w lewo i w dół.",
        [],"Najpierw ustal zwrot każdego oddziaływania, następnie wyznacz współrzędne i długość wektora.","I.5, II.12, VII.2"),
      openTask("1.2","Natężenie pola dwóch źródeł","Po usunięciu ładunku próbnego wyznacz współrzędne i wartość natężenia pola w O. Podaj wyniki w kN/C i określ zwrot wektora.",[
        num("E_x",2.996667,"kN/C",{"-2.996667":"Pole dodatniego źródła A jest skierowane od A, nie ku niemu."},0.01),
        num("E_y",3.995556,"kN/C",{"-3.995556":"Pole ujemnego źródła B jest skierowane ku B."},0.01),
        num("E",4.994444,"kN/C",{"6.992222":"Dodano wartości natężeń zamiast prostopadłych wektorów."},0.015)],3,
        "E_x = k·30·10^{−9}/0,30² N/C ≈ 2,997 kN/C; E_y = k·40·10^{−9}/0,30² N/C ≈ 3,996 kN/C. E = √(E_x² + E_y²) ≈ 4,994 kN/C; w prawo i w górę.",
        [],"Zwroty pola zależą od znaków źródeł, nie od usuniętej próbki.","I.5, VII.3, VII.4"),
      openTask("1.3","Superpozycja trzech pól","Do układu dodano ładunek C = +120 nC położony 0,60 m na prawo od O. Oblicz wartość natężenia w O w kN/C i narysuj jego wektor.",[
        num("E",3.995556,"kN/C",{"7.203":"Pole C skierowano w prawo zamiast w lewo.","9.838":"Dla C użyto odległości 0,30 m zamiast 0,60 m."},0.015)],2,
        "Pole C w O ma zwrot w lewo i wartość k·120·10^{−9}/0,60² N/C ≈ 2,997 kN/C. Znika składowa pozioma, pozostaje pole od B: E ≈ 3,996 kN/C, pionowo w górę.",
        [],"Porównaj pola od A i C, uwzględniając kwadraty ich odległości.","I.5, VII.3, VII.4")
    ]
  }
});
```

:::rysunek e01
Dwa kadry z identycznym układem osi w metrach, x w prawo, y w górę, skala 1 cm = 0,10 m. Zakres x od −0,4 do +0,7 m, y od −0,3 do +0,4 m. W obu A = (−0,30;0) m, znak +, podpis +30 nC; B = (0;0,30) m, znak −, podpis −40 nC; O = (0;0), otwarte kółko. W kadrze I tylko A i B, z podpisem „O: miejsce ładunku próbnego w 1.1”. W kadrze II dodaj C = (+0,60;0) m, znak +, podpis +120 nC. Zaznacz odległości liniami wymiarowymi, nie rysuj wektorów odpowiedzi. Siatka pomocnicza co 0,10 m.
:::

## E02 Metalowa czasza w polu elektrycznym

```javascript
Object.assign(bundles.find(b=>b.code==="E2"),{
  transfer:"W CKE rozpatruje się indukcję w klocku pod wpływem dodatniej kulki, a w wiązce fizLOGOS analizuje się metalową czaszę w polu ujemnego źródła oraz ilościowy model równoważenia oddziaływań.",
  own:{
    name:"Metalowa czasza w polu elektrycznym",source:"fizLOGOS · wiązka E02",img:"e02",
    alt:"Metalowa zaokrąglona czasza na izolującej podstawie nad ujemnie naładowaną małą kulką, a w drugim kadrze uproszczony model z dwoma ładunkami punktowymi na osi.",
    intro:"Metalową czaszę ustawiono na izolującym uchwycie nad małą ujemnie naładowaną kulką; nie ma kontaktu ani przepływu ładunku z otoczenia. Kulka znajduje się na osi symetrii czaszy. W zadaniu 2.1 czasza jest początkowo obojętna. W zadaniu 2.2 używamy odrębnego, uproszczonego modelu dwóch skupień ładunku punktowego, a nie dokładnego rozkładu powierzchniowego metalu.",
    tasks:[
      openTask("2.1","Indukcja i zwrot oddziaływania","Określ znak ładunku na bliższej kulce powierzchni początkowo obojętnej czaszy (1 = ujemny, 2 = zerowy, 3 = dodatni) oraz rodzaj oddziaływania (1 = odpychanie, 2 = brak siły wypadkowej, 3 = przyciąganie). Uzasadnij oba wybory, wskazując ruch elektronów.",[
        num("Kod znaku",3,"",{"1":"Ujemna kulka odpycha elektrony ku dalszej części czaszy.","2":"Obojętność całej czaszy nie oznacza zerowego lokalnego ładunku powierzchniowego."},0.01),
        num("Kod oddziaływania",3,"",{"1":"Bliższy obszar przyciągający jest silniej sprzężony z kulką.","2":"Równe sumy przeciwnych ładunków przy różnych odległościach nie oznaczają równych sił."},0.01)],2,
        "Elektrony przesuwają się ku dalszej części metalu. Bliżej ujemnej kulki pozostaje niedobór elektronów, czyli dodatni ładunek powierzchniowy. W jakościowym modelu obojętnego przewodnika przeważa przyciąganie; oba kody to 3. Suma ładunków czaszy wynosi nadal zero.",
        [],"Porównaj zwrot siły na elektrony i odległości obszarów o przeciwnych znakach.","VII.1, VII.6, VI.4 (SP)"),
      openTask("2.2","Równowaga sił w modelu punktowym","W osobnym modelu na pionowej osi nieruchomy ładunek próbny −q leży 0,20 m poniżej skupienia +8 nC i 0,40 m poniżej skupienia −Q, gdzie Q > 0. Oblicz Q oraz całkowity ładunek obu skupień w nC, jeżeli siła elektryczna na próbkę znika. Wyjaśnij znak sumy.",[
        num("Q",32,"nC",{"8":"Przyjęto równe ładunki, pomijając różne odległości.","16":"Użyto zależności odwrotnej od odległości zamiast od jej kwadratu."},0.1),
        num("Q_sum",-24,"nC",{"40":"Dodano wartości bezwzględne zamiast ładunków ze znakami.","24":"Odjęto ładunek dodatni od wartości ujemnego, ale pominięto znak sumy."},0.1)],2,
        "Siła od +8 nC przyciąga próbkę w górę, od −Q odpycha w dół. Z równowagi kq·8/0,20² = kq·Q/0,40² (ładunki w tej samej jednostce); Q = 8·(0,40/0,20)² nC = 32 nC. Q_sum = 8 − 32 nC = −24 nC.",
        [],"Zrównaj wartości przeciwnie skierowanych sił Coulomba, zachowując znaki przy obliczaniu sumy ładunków.","VII.1, VII.2, VII.6"),
      openTask("2.3","Znak ładunku przewodnika","Wróć do doświadczenia z metalową czaszą i ujemną kulką. W drugim doświadczeniu, przy tej samej geometrii, kulka nie doświadcza wypadkowej siły elektrycznej od czaszy. Określ znak całkowitego ładunku czaszy (1 = ujemny, 2 = zerowy, 3 = dodatni) i uzasadnij bez traktowania czaszy jak dokładnie dwóch ładunków punktowych.",[
        num("Kod znaku",1,"",{"2":"Obojętna czasza w pierwszym doświadczeniu przyciągała kulkę.","3":"Dodatni nadmiar ładunku sprzyja przyciąganiu ujemnej kulki, nie zapewnia potrzebnego odpychania."},0.01)],2,
        "Obojętna czasza przyciąga ujemną kulkę wskutek indukcji. W opisanym układzie zanik wypadkowej wymaga dodatkowego oddziaływania odpychającego, zapewnianego przez nadmiar ładunku ujemnego na czaszy. Kod 1. Model z 2.2 ilustruje mechanizm, ale nie wyznacza rzeczywistego ładunku czaszy.",
        [],"Zestaw skutek indukcji obojętnego przewodnika z oddziaływaniem nadmiarowego ładunku.","VII.1, VII.6, VI.2 (SP), VI.4 (SP)")
    ]
  }
});
```

:::rysunek e02
Dwa kadry. I: metalowa czasza jako gruby łuk symetryczny względem pionowej osi y, otwarta w górę, dolny punkt (0,2 cm), brzegi (−3,5 cm) i (3,5 cm); szary materiał. Izolujący uchwyt z boku nie dotyka kulki. Mała ujemna kulka o promieniu 0,3 cm w (0,0), znak − i podpis „kulka”. Nie zaznaczaj rozkładu ładunku na czaszy ani strzałek odpowiedzi. II: oddzielny schemat modelu z osią y skierowaną w górę, skala 1 cm = 0,10 m; punkt −q w y = 0, +8 nC w y = 0,20 m, −Q w y = 0,40 m. Zaznacz obie odległości od −q odrębnymi liniami wymiarowymi, bez wektorów sił. Nie nakładaj modelu na obrys czaszy.
:::

## E03 Ruch naładowanych cząstek i kulek

```javascript
Object.assign(bundles.find(b=>b.code==="E3"),{
  transfer:"W CKE analizuje się pęd protonu i przyciąganie kulek, a w wiązce fizLOGOS bada się odchylenie ujemnej cząstki i oddalanie odpychających się ładunków.",
  own:{
    name:"Ruch naładowanych cząstek i kulek",source:"fizLOGOS · wiązka E03",img:"e03",
    alt:"Ujemna cząstka w jednorodnym polu skierowanym pionowo w dół oraz oddzielny wykres wartości siły odpychania dwóch kulek od ich odległości.",
    intro:"W próżni, w warunkach pomijalnej grawitacji, ujemnie naładowana mikrocząstka ma masę 2,0 mg i ładunek −4,0 nC. Wpada w obszar jednorodnego pola skierowanego pionowo w dół. Jej początkowy pęd jest poziomy, w prawo, o wartości 12 nN·s. Po 1,0 ms opuszcza pole; wartość zmiany pędu wynosi 5,0 nN·s. Pomijamy inne siły. Odrębny układ w zadaniu 3.3 to dwie małe kulki o ładunkach jednoimiennych, jedna nieruchoma, druga o masie 2,0 g, początkowo w spoczynku. Ich oddziaływanie w przybliżeniu punktowym opisuje wykres F(r) = K/r², K = 6,0·10^{−6} N·m². Tarcie pomijamy.",
    tasks:[
      openTask("3.1","Pęd końcowy mikrocząstki","Na siatce narysuj w punkcie B wektor zmiany pędu oraz pęd końcowy. Przyjmij skalę 1 kratka = 1 nN·s. Podaj współrzędną pionową pędu końcowego (oś y w górę) oraz jego wartość.",[
        num("p_y",5,"nN·s",{"-5":"Na ujemną cząstkę działa siła przeciwnie do wektora pola."},0.05),
        num("p_B",13,"nN·s",{"17":"Dodano długości prostopadłych wektorów.","7":"Odjęto długości wektorów zamiast złożyć je geometrycznie."},0.05)],2,
        "Zmiana pędu ma zwrot w górę. p_x = 12 nN·s, p_y = +5 nN·s. Wektor p_B ma początek w B, współrzędne (12,5) nN·s, a jego długość wynosi √(12² + 5²) = 13 nN·s.",
        [],"Ustal zwrot siły na ujemny ładunek i złóż pędy wektorowo.","I.5, I.6, II.14, VII.7"),
      openTask("3.2","Natężenie pola i przyspieszenie","Oblicz natężenie pola w kN/C oraz wartość przyspieszenia cząstki w m/s².",[
        num("E",1.25,"kN/C",{"3":"Użyto pędu początkowego zamiast wartości zmiany pędu.","0.25":"Zamiast wartości zmiany pędu 5 nN·s przyjęto jedną jednostkę skali, 1 nN·s."},0.01),
        num("a",2.5,"m/s²",{"6":"Do obliczenia siły użyto pędu początkowego zamiast jego zmiany."},0.03)],2,
        "E = Δp/(|q|·Δt) = 5·10^{−9}/(4·10^{−9}·10^{−3}) N/C = 1250 N/C = 1,25 kN/C. F = Δp/Δt = 5·10^{−6} N. a = F/m = 5·10^{−6}/(2·10^{−6}) m/s² = 2,5 m/s².",
        [],"Przelicz milisekundę i miligramy na jednostki SI; połącz zmianę pędu z siłą.","II.13, II.14, VII.3, VII.7"),
      openTask("3.3","Przyspieszenie i energia odpychanej kulki","Ruchomą kulkę zwolniono w odległości r_A = 0,10 m od nieruchomej. Oblicz stosunek wartości przyspieszeń a_A/a_B oraz szybkość w cm/s po oddaleniu do r_B = 0,30 m. Wyjaśnij, dlaczego wartość przyspieszenia maleje.",[
        num("a_A/a_B",9,"",{"3":"Przyjęto zależność odwrotną od odległości zamiast od jej kwadratu.","0.111111":"Odwrócono kolejność przyspieszeń w ilorazie."},0.03),
        num("v_B",20,"cm/s",{"34.641":"Przyjęto stałą siłę początkową na całej drodze.","25.820":"Przyjęto średnią arytmetyczną sił końcowych jako średnią na całej drodze."},0.1)],3,
        "a_A/a_B = F_A/F_B = (r_B/r_A)² = 9. Siła i przyspieszenie maleją przy wzroście odległości. Dla ładunków jednoimiennych E_p = K/r. W = K·(1/r_A − 1/r_B) = 40 μJ. E_{kB} = W, v_B = √(2W/m) = 0,20 m/s = 20 cm/s.",
        [],"Zależność siły od odległości daje stosunek przyspieszeń; do szybkości użyj zmiany energii potencjalnej lub pola pod krzywą.","II.13, II.20, II.22, VII.2, VII.7, VII.8, VII.9")
    ]
  }
});
```

:::rysunek e03
Dwa niezależne panele. I: obszar pola prostokątny od x = 0 do 13 kratek i od y = −8 do +8 kratek (układ schematyczny, nie skala położeń cząstki). Linie pola pionowe ze strzałkami w dół, górna płyta dodatnia, dolna ujemna. Punkt A na lewym brzegu, B na prawym brzegu nieco wyżej (bez wartości odchylenia); tor nie jest wymagany, położenie B schematyczne. Osobna siatka konstrukcji wektorów o szerokości co najmniej 15 kratek i wysokości 12 kratek, z punktem B na (1,2), osią y w górę; narysuj przy legendzie p_A jako poziomy wektor 12 kratek w prawo. Skala 1 kratka = 1 nN·s, nie rysuj p_B ani Δp. II: schemat kulek na osi r, nieruchoma przy r = 0; ruchoma w A (0,10 m) i B (0,30 m) zaznaczona w dwóch kadrach, oba znaki +. Wykres pozioma oś r [cm] od 10 do 30, podział co 2 cm; pionowa F [mN] od 0 do 0,65, podział co 0,05 mN. Gładka krzywa F [mN] = 60/r² z r [cm] (punkty kontrolne: 10→0,600; 12→0,417; 15→0,267; 20→0,150; 25→0,096; 30→0,0667). Zaznacz A i B na wykresie, bez cieniowania pola.
:::

# E. Kontrola rachunkowa i techniczna

## E.1 Wstępy

| Sekcja | Rachunek | Wynik |
| --- | --- | --- |
| 1.1 | 5·10^{10}·1,602·10^{−19} C | +8,01 nC |
| 1.1 | 12 − 7 − 2 nC | +3 nC |
| 1.2 | F(3r)/F(r) = 1/3²; 8,99·10^{9}·6·10^{−12}/0,36 N | 1/9; 0,149833… N |
| 1.2 | 2/2² | 1/2 pierwotnej siły |
| 1.3 | (4 − 2, 3 + 1) mN; √(2² + 4²) mN | (2,4) mN; 4,4721… mN |
| 1.4 | 24·10^{−6}/(8·10^{−9}) N/C; 2·10^{−9}·3000 N | 3000 N/C; 6 μN |
| 1.5 | 0,10 + 0,20 m; 8,99·10^{9}·9·10^{−9}/0,09 N/C; 899 − 1200 N/C | 0,30 m; 899 N/C; −301 N/C |
| 2.1 | Utrata/przyrost 18 nC ujemnego ładunku; 18 − 18 nC | +18 nC i −18 nC; 0 nC |
| 2.2 | 4·10^{−9}·0 N | 0 N od ekranowanego pola |
| 3.1 | 2·1,602·10^{−19}·200 N; 6,408·10^{−17}/(6,64·10^{−27}) m/s² | 6,408·10^{−17} N; 9,6506·10^{9} m/s² |
| 3.2 | 0,40·0,20 m; ±2,0·0,20²/2 m | 0,080 m; ±0,040 m |
| 3.3 | 30 − 10 V; −3·10^{−9}·20 J; 500·0,02 V; 10 − 10 V | 20 V; −60 nJ; 10 V; 0 V |
| 3.4 | 8,99·10^{9}·2·10^{−6}/0,50 V; q·(35 960 − 35 960) J/C | 35 960 V w obu punktach; 0 J |
| 3.4 | 1·10^{−3}·0,02 J; (1 + 5)/2·10^{−3}·0,02 J; suma | 20 μJ; 60 μJ; 80 μJ |
| 3.5 | 120/0,030; 120/0,015 V/m | 4000 i 8000 V/m; stosunek 2 |
| 3.5 | 20·10^{−6}·5 C; 20·10^{−6}·25/2 J | 100 μC; 250 μJ |

Sekcje 2.3–2.4 zawierają przykłady jakościowe, bez wyniku liczbowego. Odpowiedzi opisowe wynikają z warunków równowagi i polaryzacji podanych we wstępach. Przykłady nie odtwarzają kwadratu CKE, konstrukcji pędu protonu z kompensacją składowej pionowej ani obliczania szybkości przy zbliżaniu kulek; stosują zasady w innych konfiguracjach.

## E.2 Wiązki autorskie

### E01

- Pole A: 8,99·10^{9}·30·10^{−9}/0,09 = 2996,6667 N/C; pole B: 3995,5556 N/C. Stosunek składowych 3:4, stąd długość 4994,4444 N/C. Siła na −20 nC: składowe −59,9333 i −79,9111 μN, długość 99,8889 μN. Błędne dodanie długości: 139,8444 μN lub 6,992222 kN/C. Błędne znaki składowych: wartości te same z przeciwnym znakiem.
- Pole C: 8,99·10^{9}·120·10^{−9}/0,36 = 2996,6667 N/C, w lewo. Wypadkowa 3995,5556 N/C. Odwrócenie zwrotu C daje √(5,993333² + 3,995556²) = 7,2031 kN/C. Podstawienie 0,30 m zamiast 0,60 m daje pole C 11,986667 kN/C i wypadkową √((2,996667 − 11,986667)² + 3,995556²) = 9,838 kN/C (w przybliżeniu).

### E02

- Kody 2.1: znak dodatni = 3, przyciąganie = 3; 2.3: znak ujemny = 1. Kody są umowne, nie podlegają obliczeniom fizycznym. Każdy dystraktor ma wartość niezerową i różni się co najmniej o 1 od poprawnego kodu.
- 2.2: Q = 8·(0,40/0,20)² = 32 nC, suma 8 − 32 = −24 nC. Przy pominięciu odległości Q = 8 nC; przy zależności 1/r: Q = 16 nC. Suma wartości bezwzględnych 8 + 32 = 40 nC, odwrócenie znaku sumy +24 nC.

### E03

- 3.1: (12,0) + (0,5) = (12,5) nN·s; √(144 + 25) = 13 nN·s. Błędy: p_y = −5 (zły zwrot); 12 + 5 = 17; 12 − 5 = 7.
- 3.2: 5·10^{−9}/(4·10^{−9}·10^{−3}) = 1250 N/C. F = 5·10^{−9}/10^{−3} N = 5 μN. 2 mg = 2·10^{−6} kg; a = 5·10^{−6}/(2·10^{−6}) = 2,5 m/s². Użycie p_A daje E = 3 kN/C i a = 6 m/s²; podstawienie 1 nN·s zamiast 5 nN·s daje 0,25 kN/C.
- 3.3: F_A = 6·10^{−6}/0,10² N = 0,600 mN; F_B = 6·10^{−6}/0,30² N = 0,0666667 mN. a_A = 0,30 m/s², a_B = 0,0333333 m/s²; iloraz 9. Błędy: 3 (zależność 1/r), 1/9 ≈ 0,111111 (odwrócony iloraz). W = 6·10^{−6}·(10 − 10/3) J = 40 μJ; v = √(80·10^{−6}/0,002) m/s = 0,20 m/s. Stała siła początkowa daje W = 120 μJ, v = 34,641 cm/s; pojedynczy trapez daje W = 66,6667 μJ, v = 25,820 cm/s. Wykres w mN i cm: F = 60/r²; punkty odpowiednio 0,600; 0,416667; 0,266667; 0,150; 0,096; 0,066667 mN.

## E.3 Zakres kontroli technicznej

Kontrola dotyczy pliku Markdown i składni JavaScript, nie uruchomienia portalu. Nie udostępniono implementacji `num`, `openTask`, renderera indeksów ani rzeczywistych identyfikatorów w `bundles`; kody E1–E3 i sygnatury przyjęto zgodnie z poleceniem i wzorem. Nie wprowadzano zmian w repozytorium. Wszystkie pola liczbowe wiązek mają określoną tolerancję bezwzględną; wartości błędów są sprawdzane poza tą tolerancją. Kodów odpowiedzi jakościowych nie należy prezentować jako jednostek fizycznych. Do rysunków przekazano instrukcje, nie wygenerowano grafik.

**Wyniki wykonanych testów:** Node.js v22.16.0: `node --check` dla czterech wyodrębnionych bloków JavaScript — wszystkie poprawne składniowo. Uruchomienie z funkcjami zastępczymi `num`, `openTask` i trzema obiektami `bundles` — 3 wiązki, 9 podzadań autorskich, 18 pól `num`, 28 dystraktorów; każdy dystraktor spełnia |wartość błędu − wynik| > tolerancja oraz |wartość błędu| ≥ 0,1. Wskazówki: 9 obiektów po 3 stopnie. Markdown: 14 sekcji dydaktycznych, 16 unikatowych kluczy rysunków, 62 otwarcia i 62 zamknięcia bloków specjalnych; brak znaków indeksów dolnych Unicode. Test zastępczy nie potwierdza zgodności z faktycznym silnikiem portalu.
