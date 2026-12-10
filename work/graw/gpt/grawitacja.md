# A. Układ tematów

Zachowuję trzy tematy, zmieniam kolejność wiązek wewnątrz dwóch pierwszych i rozszerzam nazwę pierwszego o energię.

| Temat | Kolejność wiązek CKE |
| --- | --- |
| G1. Prawo grawitacji, orbity kołowe i energia | czerwiec 2026 z. 6 → Informator z. 5 → grudzień 2024 z. 4 → styczeń 2026 z. 5 |
| G2. Prawa Keplera i orbity eliptyczne | Informator z. 6 → maj 2025 z. 5 → maj 2026 z. 5 → czerwiec 2025 z. 4 → Informator z. 7 |
| G3. Rozszerzanie się Wszechświata | grudzień 2024 z. 8 → Informator z. 8 → Informator z. 9 |

- G1: najpierw pojedyncza orbita i pole planety, następnie porównania orbit, na końcu bilans energii i ucieczka z pola.
- Styczeń 2026 z. 5 pozostaje w G1: punktem wyjścia jest orbita kołowa i jej prędkość, a rozwiązanie wymaga energii, lecz nie geometrii elipsy ani II prawa Keplera.
- G2: jakościowe rozpoznanie ruchu poprzedza obliczenia okresów i prędkości, a porównanie dwóch rodzajów orbit oraz wyprowadzenie wzorów zamykają temat.
- Czerwiec 2025 z. 4 pozostaje w G2: mimo kołowej orbity w 4.1 cała wiązka sprawdza porównanie okręgu z elipsą.
- G3: bez zmian.

Identyfikatory C poniżej pozostają w kolejności pliku źródłowego, niezależnie od proponowanej kolejności dydaktycznej.

# B. Wstępy do tematów

## Temat 1

### 1.1 Oddziaływanie grawitacyjne i odległość

:::pytanie
Czy dwa swobodnie unoszące się w przestrzeni kamienie przyciągają się, jeśli w pobliżu nie ma żadnej planety?
Odpowiedź:
Tak. Każde dwa ciała mające masę oddziałują grawitacyjnie, choć dla niewielkich mas to oddziaływanie jest bardzo słabe.
:::

Grawitacja jest oddziaływaniem przyciągającym. Dwie masy punktowe przyciągają się siłami o takich samych wartościach i przeciwnych zwrotach. Każda siła działa na inne ciało. Wartość siły wynosi:

F_g = GMm/r²

G = 6,674·10^{−11} N·m²/kg², M i m są masami ciał, r jest odległością między nimi. Dla rozłącznych ciał o sferycznie symetrycznych rozkładach mas używamy odległości między ich środkami. Dla ciała w odległości h od powierzchni planety o promieniu R zachodzi r = R + h. Nie stosujemy tego wzoru z całkowitą masą planety do punktu wewnątrz niej.

:::rysunek g-sila-centralna
Układ x, y w metrach, zakres x od −1 do 8, y od −2 do 2. Dwa koła o środkach M=(0,0), m=(6,0) i promieniach odpowiednio 0,7 i 0,3 m (umowne rozmiary). Odcinek od środka do środka z opisem r = 6 m pod osią x. Dwie strzałki jednakowej długości 1,5 m: od M do (1,5;0) i od m do (4,5;0), oznaczone F_m i F_M jako siły działające odpowiednio na M i m. Osie i skala służą wyłącznie geometrii, długości strzałek w osobnej umownej skali siły.
:::

**Przykład rozwiązany**

Dwie małe kule o masach 20 kg i 30 kg mają środki oddalone o 2 m. Wyznacz wartość siły działającej na pierwszą kulę.

1. Odległość mierzymy między środkami kul.
2. F_g = 6,674·10^{−11}·20·30/2² N.
3. F_g = 1,0011·10^{−8} N ≈ 1,00·10^{−8} N. Na drugą kulę działa siła o tej samej wartości, skierowana przeciwnie.

:::dlaczego Siły wzajemnego oddziaływania
Większa masa nie oznacza większej siły działającej na mniejsze ciało w tej samej parze. Siły mają równe wartości zgodnie z III zasadą dynamiki, ale przyspieszenia mogą być różne, ponieważ masy ciał są różne.
:::

**Przykład częściowo rozwiązany**

Dwa punktowe ciała o masach 5 kg i 12 kg oddalono od siebie na 3 m.

:::pytanie
Uzupełnij F_g = G·5·12/(…) N i oblicz wartość siły.
Odpowiedź:
Mianownik wynosi 3² = 9. F_g ≈ 4,45·10^{−10} N.
:::

:::pytanie
Dwa ciała przyciągają się w pustej przestrzeni. Czy siły te mogą się wzajemnie równoważyć na jednym z ciał?
Odpowiedź:
Nie. Działają na dwa różne ciała.
:::

### 1.2 Pole grawitacyjne i przyspieszenie

:::pytanie
Czy ciężki i lekki przedmiot puszczone jednocześnie w próżni w tym samym punkcie pola grawitacyjnego uzyskują różne przyspieszenia?
Odpowiedź:
Nie. Przy pominięciu wpływu przedmiotów na źródło pola ich przyspieszenia grawitacyjne są jednakowe.
:::

Pole grawitacyjne opisuje oddziaływanie źródła na umieszczone w nim ciało próbne. Natężenie pola jest wektorem skierowanym tak jak siła działająca na dodatnią masę próbną; jego wartość γ to siła przypadająca na jednostkę masy. W swobodnym spadku przyspieszenie grawitacyjne g(r) jest równe natężeniu pola.

γ = F_g/m = GM/r² = g(r)

Jednostki N/kg i m/s² są równoważne. Na powierzchni g(R) = GM/R², na wysokości h: g(R+h) = GM/(R+h)². Wartość g zmienia się z miejscem. Ziemskie 9,81 m/s² to przybliżona wartość przy powierzchni, nie stała uniwersalna; pomijamy obrót planety.

:::rysunek g-pole
Dwa panele. Lewy: koło planety o środku (0,0), promieniu 1 jednostki, osie x i y umowne; na promieniach pod kątami 0°, 90°, 180°, 270° zaznaczyć punkty w odległości 1,5 i 3 jednostek. Strzałki do środka o długości odpowiednio 0,8 i 0,2 jednostki (skala wektorów oddzielna). Prawy: wykres γ/g(R) od r/R, x od 1 do 4, y od 0 do 1; krzywa y=1/x² przez (1;1), (2;0,25), (3;1/9), (4;1/16). Nie przedłużać do wnętrza planety.
:::

**Przykład rozwiązany**

Sferyczne ciało ma promień 500 km, a przyspieszenie przy jego powierzchni wynosi 0,40 m/s². Wyznacz masę ciała.

1. R = 5·10^{5} m.
2. Z g(R) = GM/R² wynika M = g(R)R²/G.
3. M ≈ 1,50·10^{21} kg.

:::dlaczego Przyspieszenie i siła
Masa ciała próbnego nie występuje w wyniku na przyspieszenie, ponieważ większa siła działająca na większą masę musi rozpędzić proporcjonalnie większą bezwładność. Natężenie pola charakteryzuje źródło pola oraz miejsce, a nie ciało próbne.
:::

**Analiza błędu**

Dla pola o natężeniu 0,40 N/kg ktoś przypisał ciału o masie 5 kg przyspieszenie 2 m/s². Iloczyn masy i natężenia jest siłą (2 N), nie przyspieszeniem.

:::pytanie
Dwa przyrządy w tym samym punkcie pola wskazują siły grawitacji 6 N i 15 N. Masa pierwszego wynosi 2 kg. Jaką masę ma drugi?
Odpowiedź:
Natężenie pola to 6/2 = 3 N/kg, zatem masa drugiego wynosi 15/3 = 5 kg.
:::

### 1.3 Ruch po orbicie kołowej

:::pytanie
Czy satelita poruszający się po okręgu ze stałą wartością prędkości ma stały wektor prędkości?
Odpowiedź:
Nie. Wektor prędkości zmienia kierunek, choć jego wartość pozostaje stała.
:::

Jeżeli małe ciało obiega znacznie masywniejsze ciało po orbicie kołowej wyłącznie pod wpływem grawitacji, siła grawitacji pełni rolę siły dośrodkowej. Nie jest to dodatkowa siła. Wektor prędkości jest styczny do okręgu, a wektor przyspieszenia skierowany do środka.

GMm/r² = mv²/r

v = √(GM/r), a_d = v²/r, v = 2πr/T

T = 2π√(r³/(GM))

T to okres obiegu, r to promień orbity, M to masa centralna. Pierwsza prędkość kosmiczna v_I = √(GM/R) jest prędkością hipotetycznej orbity kołowej tuż przy powierzchni nieobracającej się planety, z pominięciem atmosfery i przeszkód terenowych.

:::rysunek g-orbita-kolowa
Układ x,y w jednostkach umownych od −5 do 5, planeta o środku O=(0,0), promieniu 1. Orbita o promieniu 3. Satelita S=(3,0); strzałka v od S do (3;2), strzałki F_g i a_d skierowane w lewo ku O (narysować obok siebie z tym samym początkiem schematycznym w S i osobnymi opisami; długości 1,6 i 1,1 w osobnych skalach). Łuk obiegu przeciwnie do wskazówek zegara. Zaznaczyć r od O do S oraz R od O do (0;1).
:::

**Przykład rozwiązany**

Niewielki obiekt porusza się po orbicie kołowej o promieniu 4·10^{6} m z prędkością 2 km/s. Jaką drogę przebywa w ciągu 100 s?

1. Ruch po okręgu jest jednostajny, a droga jest długością łuku, nie cięciwy.
2. s = vt = 2000·100 m = 200 000 m = 200 km.
3. Długość pełnego okręgu jest znacznie większa, więc obiekt pokonał tylko fragment orbity.

:::dlaczego Ruch bez napędu
W próżni nie trzeba dostarczać energii do podtrzymywania idealnej orbity kołowej. Siła grawitacji jest prostopadła do chwilowego przemieszczenia, więc zmienia kierunek prędkości, a nie jej wartość.
:::

:::pytanie
Na orbicie kołowej ciało porusza się przeciwnie do ruchu wskazówek zegara. Gdy znajduje się dokładnie nad środkiem planety na rysunku, w którą stronę skierowana jest jego prędkość?
Odpowiedź:
Poziomo w lewo. Przyspieszenie jest wtedy skierowane pionowo w dół.
:::

### 1.4 Okres obiegu i orbita geostacjonarna

:::pytanie
Czy satelita o okresie obiegu równym okresowi obrotu Ziemi musi pozostawać nad tym samym punktem jej powierzchni?
Odpowiedź:
Nie. Potrzebna jest również kołowa orbita w płaszczyźnie równika i odpowiedni zwrot obiegu.
:::

Dla ruchu po okręgu wokół tej samej masy M obowiązuje III prawo Keplera:

T²/r³ = 4π²/(GM)

Dla orbity eliptycznej w miejsce r wchodzi półoś wielka a. Zależność dotyczy ciał obiegających ten sam dominujący obiekt; przy porównaniu różnych mas centralnych prawa nie wolno stosować z tą samą stałą. Satelita geostacjonarny porusza się po kołowej orbicie nad równikiem, w kierunku obrotu Ziemi, z okresem równym dobie gwiazdowej (około 86 164 s). Jego położenie względem powierzchni Ziemi się nie zmienia.

**Przykład rozwiązany**

Wokół planety o parametrze GM = 4,00·10^{14} m³/s² ma krążyć satelita o okresie równym 80 000 s. Wyznacz wymagany promień orbity.

1. T² = 4π²r³/(GM).
2. r = ∛(GMT²/(4π²)).
3. r ≈ 4,02·10^{7} m. Jeśli orbita ma być stacjonarna, sama zgodność okresu nie wystarcza: potrzebna jest też odpowiednia płaszczyzna i zwrot ruchu.

:::rysunek g-geostacjonarna
Widok w płaszczyźnie równika: osie x,y w jednostkach umownych, planeta o promieniu 1 i środku (0,0), orbita o promieniu 5; punkt powierzchni P=(1,0), satelita S=(5,0), odcinek OS przerywany. W drugim panelu po ćwierci okresu P'=(0,1), S'=(0,5). Strzałki obrotu i obiegu przeciwnie do ruchu wskazówek zegara. Obie ilustracje schematyczne, nie w skali rzeczywistej.
:::

:::dlaczego Okres i wysokość
Dla ustalonej masy centralnej okres jest ściśle związany z promieniem orbity. Satelita o odpowiednim okresie na orbicie nachylonej do równika nie pozostaje jednak nad jednym punktem powierzchni.
:::

:::pytanie
Satelita ma odpowiedni okres, ale obiega Ziemię w kierunku przeciwnym do jej obrotu. Czy antena ustawiona nieruchomo na powierzchni będzie stale skierowana w jego stronę?
Odpowiedź:
Nie. Satelita zmienia położenie względem obracającej się powierzchni.
:::

### 1.5 Nieważkość i przeciążenie

:::pytanie
Czy winda spadająca swobodnie może dawać odczucie nieważkości, choć pozostaje blisko powierzchni planety?
Odpowiedź:
Tak. Nieważkość wynika z braku nacisku podpory, a nie z zaniku grawitacji.
:::

Ważenie polega na pomiarze siły nacisku na podporę. Jeżeli ciało i podpora spadają swobodnie z tym samym lokalnym przyspieszeniem, nacisk jest zerowy. W niewielkim pojeździe orbitalnym zarówno jego konstrukcja, jak i pasażerowie znajdują się w swobodnym spadku. Różnice przyspieszeń w rozległym układzie mogą powodować efekty pływowe. Przeciążenie oznacza zwiększony nacisk w stosunku do wartości mg w spoczynku.

Dla ruchu pionowego w przybliżeniu jednorodnym polu, przy osi y w górę:

N − mg = ma_y

N to reakcja poziomej podłogi, gdy ciało zachowuje z nią kontakt.

**Przykład rozwiązany**

Pasażer o masie 60 kg stoi na wadze w kabinie przyspieszającej pionowo w górę z a_y = 2 m/s². Przyjmij g = 9,81 m/s².

1. N = m(g + a_y).
2. N = 60·11,81 N = 708,6 N.
3. N jest większe od mg = 588,6 N: pasażer doświadcza przeciążenia.

:::dlaczego Wskazanie wagi
Waga reaguje na siłę nacisku, a nie bezpośrednio na siłę grawitacji. Podczas swobodnego spadku N = 0 mimo niezerowego mg.
:::

:::pytanie
Kabina porusza się pionowo w dół ze stałą prędkością. Czy wskazanie wagi jest mniejsze niż w spoczywającej kabinie?
Odpowiedź:
Nie. Przyspieszenie wynosi zero, więc N = mg.
:::

### 1.6 Energia w polu grawitacyjnym

:::pytanie
Czy energia potencjalna może być ujemna, mimo że nie istnieje ujemna masa?
Odpowiedź:
Tak. Znak energii potencjalnej zależy od wyboru poziomu zerowego; dla grawitacji przyjmujemy zero w nieskończoności.
:::

Dla ciała o masie m w polu dominującej sferycznej masy M, poza jej wnętrzem, przy E_p(∞) = 0:

E_p = −GMm/r, E_k = mv²/2, E = E_p + E_k

Podczas oddalania E_p rośnie ku zeru, a podczas zbliżania maleje. Jeśli działa tylko grawitacja, E pozostaje stała. Jeżeli działa dodatkowa siła (np. ciąg w modelu o stałej masie), jej praca netto jest zmianą energii mechanicznej W = E_koncowa − E_poczatkowa. Na orbicie kołowej podstawienie v² = GM/r daje E_k = GMm/(2r), E = −GMm/(2r). Na wyższej orbicie kołowej energia mechaniczna jest większa, choć prędkość orbitalna mniejsza. Wzór mgh jest przybliżeniem zmiany energii przy niewielkiej zmianie wysokości w prawie jednorodnym polu.

:::rysunek g-energia
Wykres w jednostkach względnych: oś x r/R od 1 do 5, oś y E/(GMm/R) od −1 do 0,6. Krzywe E_p: −1/x, E_k dla orbit kołowych: 1/(2x), E: −1/(2x), każda opisana. Pozioma przerywana linia y=0. Punkty na E_p (1;−1), (2;−0,5), (4;−0,25). Krzywe energii kołowej oznaczają zbiór różnych orbit, nie przebieg energii jednego satelity w locie.
:::

**Przykład rozwiązany**

Nieruchomy względem planety próbnik jest podtrzymywany w punkcie, gdzie E_p = −9 kJ. Przemieszczono go bardzo powoli do miejsca, gdzie E_p = −5 kJ, i ponownie zatrzymano. Jaką pracę wykonała sama grawitacja?

1. ΔE_p = −5 − (−9) = 4 kJ.
2. Grawitacja jest siłą zachowawczą, W_g = −ΔE_p.
3. W_g = −4 kJ. Dodatkowa siła musi wykonać pracę netto +4 kJ, ponieważ zmiana energii kinetycznej wynosi zero.

**Analiza błędu**

Wynik +4 kJ dla pracy grawitacji oznacza pomylenie jej z pracą siły podtrzymującej. Podczas oddalania siła grawitacji jest skierowana przeciwnie do radialnego przemieszczenia.

:::pytanie
Jeśli ciało spada bez oporu, a jego energia potencjalna maleje o 12 J, jak zmienia się energia kinetyczna?
Odpowiedź:
Rośnie o 12 J, ponieważ energia mechaniczna jest zachowana.
:::

### 1.7 Prędkość ucieczki

:::pytanie
Czy ciało wyrzucone z powierzchni planety bez dalszego napędu może oddalić się bez ograniczenia, choć siła grawitacji nigdy nie znika w skończonej odległości?
Odpowiedź:
Tak. Jeśli początkowa energia mechaniczna jest nieujemna, grawitacja nie musi zatrzymać jego oddalania.
:::

Prędkość ucieczki w odległości r od środka źródła jest najmniejszą wartością prędkości umożliwiającą oddalenie się do nieskończoności bez dalszego napędu, przy torze nieprzecinającym przeszkód. W granicznym przypadku E = 0 i prędkość w nieskończoności dąży do zera.

mv_esc²/2 − GMm/r = 0

v_esc = √(2GM/r)

Druga prędkość kosmiczna v_II dotyczy powierzchni planety (r = R, bez atmosfery i obrotu). Przy E > 0 ciało może mieć niezerową prędkość graniczną daleko od źródła. Po krótkiej zmianie prędkości przez silnik energia mechaniczna podczas dalszego swobodnego lotu jest stała, ale podczas działania silnika na ogół nie jest zachowana.

**Przykład rozwiązany**

W punkcie startu energia potencjalna próbki o masie 2 kg wynosi −800 J, a jej energia kinetyczna przy wyrzuceniu na zewnątrz wynosi 600 J. Czy oddali się do nieskończoności?

1. E = 600 − 800 = −200 J.
2. W nieskończoności E_p dąży do zera, a E_k nie może być ujemna.
3. Nie. Bez dodatkowej energii próbka pozostanie związana grawitacyjnie z ciałem centralnym.

:::dlaczego Granica ucieczki
Dla E = 0 ciało wciąż może poruszać się w każdym skończonym punkcie toru. Zerowa jest jedynie graniczna wartość jego energii kinetycznej przy odległości dążącej do nieskończoności.
:::

:::pytanie
Dwa ciała mają w tym samym punkcie jednakową prędkość skierowaną od planety, ale jedno ma większą masę. Czy tylko cięższe może przekroczyć próg ucieczki?
Odpowiedź:
Nie. Prędkość ucieczki nie zależy od masy ciała próbnego w przyjętym modelu.
:::

## Temat 2

### 2.1 Geometria elipsy i I prawo Keplera

:::pytanie
Czy środek geometryczny elipsy musi pokrywać się z miejscem, w którym znajduje się gwiazda obiegana przez planetę?
Odpowiedź:
Nie. Gwiazda znajduje się w jednym z ognisk elipsy; tylko dla okręgu ogniska pokrywają się ze środkiem.
:::

W modelu ruchu lekkiego ciała wokół dominującej masy I prawo Keplera opisuje orbitę związaną jako elipsę z masą centralną w jednym ognisku. Elipsę opisują: półoś wielka a, półoś mała b, odległość ogniska od środka c oraz mimośród e.

c = √(a² − b²), e = c/a, 0 ≤ e < 1

r_P = a − c, r_A = a + c, r_P + r_A = 2a

Dla ruchu wokół Słońca skrajne punkty to peryhelium i aphelium; wokół Ziemi perygeum i apogeum. Półoś wielka jest połową długości całej osi wielkiej, a nie odległością od gwiazdy do najdalszego punktu.

:::rysunek g-elipsa
Osie x,y w umownych jednostkach, elipsa x²/25 + y²/16 = 1, środek O=(0,0), ogniska F=(−3,0) i F'=(3,0), gwiazda w F. P=(−5,0), A=(5,0), B=(0,4). Zaznaczyć odcinki PO i OA (a=5), OB (b=4), FO (c=3), PF (r_P=2), FA (r_A=8), każdy na osobnej równoległej linii wymiarowej pod lub nad osią. Ognisko F' bez gwiazdy.
:::

**Przykład rozwiązany**

Projekt modelu orbity ma półosie a = 10 cm i b = 8 cm. Gdzie umieścić lampkę symbolizującą gwiazdę?

1. c = √(10² − 8²) cm = 6 cm.
2. Lampkę umieszczamy na osi wielkiej 6 cm od środka, w jednym z ognisk.
3. Mimośród e = 6/10 = 0,6.

**Przykład częściowo rozwiązany**

Model elipsy ma a = 12 cm i e = 0,25.

:::pytanie
Uzupełnij c = …·12 cm. Oblicz odległość między ogniskami.
Odpowiedź:
c = 3 cm, odległość między ogniskami to 2c = 6 cm.
:::

:::dlaczego Ognisko i środek
Siła grawitacji jest związana z położeniem źródła pola, a nie z geometrycznym środkiem krzywej. Na elipsie odległość od ogniska zmienia się w czasie.
:::

:::pytanie
Co stanie się z położeniem ognisk, gdy mimośród modelu elipsy zmaleje do zera przy stałym a?
Odpowiedź:
Oba ogniska zbiegną się w środku, a elipsa stanie się okręgiem.
:::

### 2.2 Moment pędu i II prawo Keplera

:::pytanie
Czy siła może być niezerowa i jednocześnie nie wywierać momentu względem wybranego punktu?
Odpowiedź:
Tak. Jeśli jej linia działania przechodzi przez ten punkt, ramię siły jest zerowe.
:::

Siła grawitacji w polu centralnym jest zawsze skierowana do centrum pola, dlatego jej moment względem centrum wynosi zero. Moment pędu punktu materialnego względem tego centrum pozostaje stały jako wektor. Dla ruchu w płaszczyźnie jego wartość wynosi:

L = mrv sin φ = mrv_t

φ to kąt między promieniem wodzącym skierowanym od centrum do ciała a wektorem prędkości, v_t to wartość składowej prędkości prostopadłej do promienia. Jednostka L to kg·m²/s. Przy zachowanym zwrocie obiegu prędkość polowa jest stała:

ΔA/Δt = L/(2m)

W równych odstępach czasu promień wodzący zakreśla równe pola (II prawo Keplera). W skrajnych punktach odległości na elipsie prędkość jest prostopadła do promienia wodzącego i L = mrv. Na całej orbicie wartość prędkości nie jest stała; w perycentrum jest największa, w apocentrum najmniejsza.

:::rysunek g-moment-pedu
Elipsa x²/25+y²/16=1, F=(−3,0). Punkt Q=(0,4), promień wodzący od F do Q ma wektor (3,4). Prędkość styczna w Q poziomo w lewo, strzałka od (0,4) do (−2,4). Składowa radialna i prostopadła do FQ tworzą prostokątny rozkład: wektor radialny (−0,72;−0,96), styczny względem promienia (−1,28;0,96). Siła od Q ku F, osobna skala strzałek. W dodatkowym panelu dwa sektory o jednakowym polu, wyznaczone przez równe przyrosty anomalii średniej wokół perycentrum i apocentrum: dla e=0,6 granice M=±0,1 rad oraz M=π±0,1 rad, punkty elipsy x=−5 cos E, y=4 sin E, E−0,6 sin E=M. Zacieniować pola między promieniami wodzącymi i łukami; nie zastępować sektorów trójkątami.
:::

**Przykład rozwiązany**

Ciało o masie 3 kg jest w pewnej chwili odległe od centrum pola o 20 m. Wartość prędkości wynosi 5 m/s, a kąt między prędkością i promieniem wodzącym 30°.

1. Tylko składowa prostopadła do promienia wnosi wkład do momentu pędu: v_t = 5·sin 30° = 2,5 m/s.
2. L = 3·20·2,5 = 150 kg·m²/s.
3. Prędkość polowa wynosi 150/(2·3) = 25 m²/s.

:::dlaczego Ramię siły i składowa prędkości
Siła radialna nie zmienia momentu pędu względem centrum pola, ale może zmieniać wartość i kierunek prędkości. We wzorze L = mrv sin φ uwzględniamy kąt; zapis mrv jest szczególnym przypadkiem, a nie wzorem dla każdej pozycji na elipsie.
:::

**Analiza błędu**

Pominięcie sin 30° w przykładzie dałoby 300 kg·m²/s. Ta wartość odpowiadałaby prędkości prostopadłej do promienia, której tutaj nie ma.

:::pytanie
Ciało porusza się dokładnie wzdłuż prostej przechodzącej przez centrum pola. Jaki jest jego moment pędu względem centrum?
Odpowiedź:
Zero, niezależnie od wartości prędkości i od tego, czy ciało zbliża się, czy oddala.
:::

### 2.3 III prawo Keplera dla różnych orbit

:::pytanie
Czy dwie elipsy o jednakowej półosi wielkiej wokół tej samej gwiazdy mogą mieć różne mimośrody, ale taki sam okres?
Odpowiedź:
Tak. W modelu Keplera okres zależy od półosi wielkiej i masy centralnej, a nie od mimośrodu.
:::

III prawo Keplera dla orbity związanej w polu dominującej masy M:

T²/a³ = 4π²/(GM)

Dla okręgu a = r. Dla orbit wokół tej samej masy iloraz T²/a³ jest jednakowy. Dla dwóch ciał o porównywalnych masach dokładniejszy model dwuciałowy wymaga sumy mas i półosi orbity względnej. Jednostka astronomiczna au to 149 597 870 700 m; rok świetlny to droga przebyta przez światło w próżni w ciągu roku juliańskiego. Dla orbit wokół Słońca w przybliżeniu T²/(1 rok)² = a³/(1 au)³. Nie jest to równanie liczb wymiarowych T² = a³.

**Przykład rozwiązany**

Dookoła dwóch różnych gwiazd krążą lekkie planety o półosiach wielkich a = 1,5·10^{11} m. Masa pierwszej gwiazdy jest cztery razy większa od masy drugiej. Która planeta ma dłuższy okres i ile razy?

1. Przy takim samym a zachodzi T ∼ 1/√M.
2. T_druga/T_pierwsza = √4 = 2.
3. Okres wokół mniej masywnej gwiazdy jest dwukrotnie dłuższy. Nie można przyjąć wspólnej stałej Keplera dla tych gwiazd.

:::dlaczego Stała Keplera
Stała 4π²/(GM) zależy od masy centralnej. Różne rozmiary orbit i różne masy centralne należy rozpatrywać oddzielnie.
:::

:::pytanie
Dwa ciała mają takie same okresy obiegu, ale obiegają gwiazdy o różnych masach. Czy ich półosie wielkie muszą być jednakowe?
Odpowiedź:
Nie. Większej masie centralnej przy tym samym okresie odpowiada większa półoś wielka.
:::

### 2.4 Energia i moment pędu na orbicie eliptycznej

:::pytanie
Czy ciało na elipsie może w pewnej chwili mieć tę samą energię kinetyczną co w innej chwili, ale inny wektor prędkości?
Odpowiedź:
Tak. Energia kinetyczna zależy od wartości prędkości, nie od jej kierunku.
:::

Grawitacja jest siłą centralną i zachowawczą. Podczas ruchu bez napędu i oporów są zachowane jednocześnie energia mechaniczna E i moment pędu L. W każdym punkcie poza masą centralną:

E = mv²/2 − GMm/r, L = mrv sin φ

Wraz ze wzrostem odległości r energia potencjalna rośnie, więc energia kinetyczna maleje. Gdy znana jest energia całkowita, można wyznaczać wartość prędkości w dowolnym dostępnym punkcie toru. Gdy znany jest moment pędu, można dodatkowo określić składową prostopadłą do promienia. W skrajnych punktach elipsy składowa radialna prędkości jest zerowa. Dla orbity eliptycznej E = −GMm/(2a); dla kołowej a = r. Wzoru na energię kinetyczną orbity kołowej nie należy używać w dowolnym punkcie elipsy.

:::rysunek g-energia-elipsy
Elipsa x²/25+y²/16=1 z F=(−3,0), Q=(0,4), Q'=(0,−4). Zaznaczyć r_Q i r_{Q'} o długości 5. Ruch przeciwnie do ruchu wskazówek zegara: prędkość w Q w lewo, w Q' w prawo; obie strzałki o długości 2 w umownej skali. Siły w Q i Q' wzdłuż odcinków do F, długość 1,2. P=(−5,0), A=(5,0) z opisami bez wartości prędkości.
:::

**Przykład rozwiązany**

W pewnym punkcie toru E_p = −120 J, E = −40 J, a masa ciała to 4 kg. Wyznacz wartość prędkości w tym punkcie.

1. E_k = E − E_p = 80 J.
2. v = √(2E_k/m) = √40 m/s ≈ 6,32 m/s.
3. Ujemna energia całkowita oznacza ruch związany, ale energia kinetyczna pozostaje dodatnia.

**Przykład częściowo rozwiązany**

To samo ciało w innym punkcie ma E_p = −72 J.

:::pytanie
Uzupełnij E_k = −40 J − (…); wyznacz wartość prędkości.
Odpowiedź:
E_k = 32 J, v = √(64/4) m/s = 4 m/s.
:::

:::dlaczego Dwie zasady zachowania
Energia określa wartość prędkości przy znanej odległości, ale nie wystarcza do wyznaczenia jej kierunku. Moment pędu pozwala powiązać kierunek i składową styczną względem promienia wodzącego.
:::

:::pytanie
Dwa punkty tej samej elipsy są jednakowo oddalone od ogniska zawierającego masę centralną. Czy wartość prędkości w obu punktach jest jednakowa?
Odpowiedź:
Tak. Energia potencjalna jest taka sama, więc przy zachowanej energii mechanicznej energia kinetyczna i wartość prędkości też są takie same.
:::

## Temat 3

### 3.1 Skale astronomiczne i rozszerzanie przestrzeni

:::pytanie
Czy Układ Słoneczny jest galaktyką?
Odpowiedź:
Nie. Układ Słoneczny to Słońce i związane z nim grawitacyjnie ciała, a galaktyka zawiera ogromną liczbę gwiazd oraz między innymi gaz i pył.
:::

Układ Słoneczny obejmuje Słońce, planety wraz z ich księżycami, planety karłowate, planetoidy, komety i inne małe ciała. Należy do Drogi Mlecznej, jednej z wielu galaktyk. Jednostka astronomiczna służy do opisu skal układów planetarnych, a rok świetlny i parsek do większych odległości. 1 pc ≈ 3,086·10^{16} m ≈ 3,26 lat świetlnych; 1 Mpc = 10^{6} pc.

Wielki Wybuch to nazwa wczesnego, gorącego i gęstego etapu ewolucji obserwowalnego Wszechświata. Nie jest wybuchem materii z wyróżnionego punktu w gotowej przestrzeni. Wiek Wszechświata w standardowym modelu kosmologicznym wynosi około 13,8 mld lat. Na dużych skalach jednorodne rozszerzanie opisujemy zmieniającym się czynnikiem skali s(t). Dla galaktyk uczestniczących wyłącznie w ekspansji odległość jest proporcjonalna do s(t). Układy związane grawitacyjnie nie muszą się rozszerzać wraz z przestrzenią.

:::rysunek g-skala-przestrzeni
Dwa panele na osiach x,y w jednostkach umownych, zakres od −7 do 7. Pierwszy: cztery galaktyki A=(−2,−1), B=(1,−1), C=(−1,2), D=(2,2), druga siatka: A'=(−4,−2), B'=(2,−2), C'=(−2,4), D'=(4,4). Punkty mają jednakowe małe symbole (same galaktyki nie rosną). Na obu panelach identyczna skala osi; oznaczyć przerywane odcinki AB i CD oraz s(t), s(t')=2s(t). Nie zaznaczać początku układu jako centrum ekspansji.
:::

**Przykład rozwiązany**

Przelicz odległość 2,5 Mpc na parseki i metry.

1. 2,5 Mpc = 2,5·10^{6} pc.
2. d = 2,5·10^{6}·3,086·10^{16} m = 7,715·10^{22} m.
3. Ta odległość wielokrotnie przewyższa rozmiary Układu Słonecznego.

:::dlaczego Brak wyróżnionego środka
W modelu jednorodnego rozszerzania obserwator związany z dowolną galaktyką uczestniczącą w ekspansji stwierdzi, że odległości do innych takich galaktyk rosną. Zjawisko nie wyróżnia jego galaktyki jako centrum Wszechświata.
:::

:::pytanie
Czy z faktu rozszerzania się Wszechświata wynika, że odległość Ziemi od Słońca rośnie w tym samym stosunku co odległości dalekich galaktyk?
Odpowiedź:
Nie. Układ Słoneczny jest układem związanym grawitacyjnie, a prawo jednorodnej ekspansji stosuje się na odpowiednio dużych skalach.
:::

### 3.2 Prawo Hubble’a i skala czasu

:::pytanie
Czy prędkość oddalania galaktyki w prawie Hubble’a jest stałą wspólną dla wszystkich galaktyk?
Odpowiedź:
Nie. W tej samej epoce wspólny jest współczynnik proporcjonalności prędkości do odległości.
:::

Dla dalekich galaktyk, gdy pomijamy ruchy lokalne i stosujemy prosty model w danej epoce:

v = Hd

v to wartość prędkości recesji, d odległość, H to parametr Hubble’a. Wartość w obecnej epoce oznaczamy H_0. Jednostka km/(s·Mpc) oznacza przyrost prędkości recesji w km/s na każdy dodatkowy Mpc odległości. W modelu jednorodnym dla dwóch galaktyk wektor prędkości względnej jest równoległy do ich względnego położenia i skierowany na zewnątrz. Zmiana czynnika skali opisuje proporcjonalną zmianę wszystkich odległości współporuszających się obiektów.

:::rysunek g-hubble
Wykres v(d), oś pozioma d [Mpc] od 0 do 150, pionowa v [km/s] od 0 do 10 000. Prosta modelowa H=60 km/(s·Mpc) przez (0,0), (50,3000), (100,6000), (150,9000). Osobno zaznaczyć pomiar przykładowy (100,6100) jako punkt nieleżący na prostej; różnicę 100 km/s opisać jako przykładową składową lokalną. Nie łączyć punktu z początkiem osobną prostą.
:::

**Przykład rozwiązany**

W uproszczonym modelu z H_0 = 75 km/(s·Mpc) oszacuj charakterystyczny czas ekspansji, zakładając w przybliżeniu stałe tempo zmiany odległości przy wstecznej ekstrapolacji.

1. 1 Mpc = 3,086·10^{19} km.
2. H_0 = 75/(3,086·10^{19}) s^{−1} ≈ 2,43·10^{−18} s^{−1}.
3. t_H = 1/H_0 ≈ 4,11·10^{17} s ≈ 13,0 mld lat, przy 1 roku = 31 557 600 s.

:::dlaczego Czas Hubble’a
Czas 1/H_0 jest charakterystyczną skalą czasu, nie dokładnym wiekiem Wszechświata. Tempo ekspansji zmieniało się w historii Wszechświata; obliczenie wieku wymaga modelu tej ewolucji.
:::

**Analiza błędu**

Wpisanie 1/75 s jest błędne, ponieważ 75 ma jednostkę km/(s·Mpc), a nie s^{−1}. Najpierw należy sprowadzić obie jednostki odległości do tej samej jednostki.

:::pytanie
Jeśli w dwóch modelach obecny parametr Hubble’a jest różny, w którym modelu czas Hubble’a będzie krótszy?
Odpowiedź:
W modelu o większym H_0, ponieważ t_H = 1/H_0.
:::

### 3.3 Widmo i przesunięcie ku czerwieni

:::pytanie
Czy przesunięcie widma ku czerwieni oznacza, że wszystkie widoczne linie stają się czerwone?
Odpowiedź:
Nie. Oznacza wzrost długości fali każdej odpowiadającej linii, nawet jeśli nadal leży ona w niebieskiej lub innej części widma.
:::

Atomy emitują i pochłaniają promieniowanie o charakterystycznych częstotliwościach. Zależność dla światła w próżni to c = λf, gdzie c ≈ 3·10^{8} m/s. Przesunięcie ku czerwieni opisuje bezwymiarowa wielkość:

z = (λ_obs − λ_emit)/λ_emit

λ_emit to długość fali w układzie źródła, λ_obs to długość obserwowana. Definicja z obowiązuje także dla dużych przesunięć. Przy małym radialnym przesunięciu dopplerowskim v ≪ c zachodzi z ≈ v/c (dla oddalania v > 0). Dla ruchu radialnego w szczególnej teorii względności, przy oddalaniu:

λ_obs/λ_emit = √((1 + β)/(1 − β)), β = v/c

Dla zbliżania β ma znak ujemny w tej konwencji. Kosmologiczne przesunięcie ku czerwieni jest skutkiem zmiany skali przestrzeni między emisją a obserwacją: 1 + z = s_obs/s_emit. Przy niewielkich odległościach i małym z można łączyć v ≈ cz z prawem Hubble’a. Przy dużych z nie należy utożsamiać kosmologicznej recesji ze szczególnorelatywistycznym ruchem źródła w nierozszerzającej się przestrzeni.

:::rysunek g-widmo
Dwa poziome paski widma z tą samą osią λ [nm], od 380 do 700, podziałka co 20 nm. Górny: trzy pionowe linie przy 400, 480, 560 nm (modelowe widmo). Dolny: linie przy 440, 528, 616 nm. Przerywane odcinki łączą odpowiednie linie między panelami; opisy λ_emit, λ_obs. Nie przypisywać linii konkretnemu pierwiastkowi; wartości ilustracyjne.
:::

**Przykład rozwiązany**

W modelu kosmologicznym skala przestrzeni od chwili emisji wzrosła 1,2 raza. Wyznacz obserwowaną długość fali promieniowania wyemitowanego przy λ_emit = 450 nm.

1. Długość fali rośnie wraz z czynnikiem skali: λ_obs/λ_emit = 1,2.
2. λ_obs = 1,2·450 nm = 540 nm.
3. z = 0,2. Nie przypisujemy temu przesunięciu dokładnej prędkości Dopplera bez określenia modelu.

**Przykład częściowo rozwiązany**

Źródło oddala się radialnie w nierozszerzającej się przestrzeni z β = 0,6. Emituje promieniowanie o długości 300 nm.

:::pytanie
Uzupełnij stosunek długości fal √((1+0,6)/(1−…)) i oblicz długość obserwowaną.
Odpowiedź:
Stosunek wynosi √(1,6/0,4) = 2, a długość obserwowana 600 nm. Przybliżenie dla v ≪ c nie jest tutaj właściwe.
:::

:::dlaczego Wzór i model
Zależność z ≈ v/c jest przybliżeniem dla małych prędkości, a wzór relatywistyczny dotyczy radialnego ruchu źródła i obserwatora w płaskiej czasoprzestrzeni. Kosmologiczne przesunięcie widma wynika z ewolucji czynnika skali; wybór modelu decyduje o interpretacji wyniku.
:::

:::pytanie
Jak zmieni się odstęp między dwiema liniami w jednostkach długości fali, jeśli każda długość fali wzrośnie o 10%?
Odpowiedź:
Odstęp także wzrośnie o 10%, ponieważ obie długości i ich różnica zostaną pomnożone przez 1,1.
:::

# C. Wskazówki do zadań CKE

Kolejność tablicy `cke` odpowiada dokładnie kolejności 30 podzadań w pliku `zadania_CKE_grawitacja.md`. Komentarze identyfikują podzadania; pola odpowiadają wymaganym polom wzoru. Tablicę można rozdzielić według komentarzy na poszczególne wiązki (bez zmiany treści wskazówek).

```javascript
const gravityCoaching = {
  cke:[
    // grudzień 2024 · 4.1
    {
      plain:"Oceń osobno zdania o okresie, przyspieszeniu i prędkości orbitalnej.",
      skill:"Rozróżniam zależności opisujące okres, przyspieszenie i prędkość satelity.",
      hints:["Odczytaj z siatki promienie orbit. Zwróć uwagę, że oba satelity obiegają tę samą planetę.","Okres powiąż z III prawem Keplera, kierunek przyspieszenia z siłą wypadkową, a prędkość z dynamiką ruchu po okręgu.","Zapisz T_B²/T_A² = (r_B/r_A)³. W równaniu GM_{Z}m/r² = mv²/r sprawdź, co dzieje się z masą satelity i w którą stronę działa siła."],
      explain:"Okres i prędkość ruchu po okręgu zależą od promienia orbity i masy centralnej. Siła grawitacji zmienia kierunek wektora prędkości, nadając satelicie przyspieszenie dośrodkowe."
    },
    // grudzień 2024 · 4.2
    {
      plain:"Porównaj wartości sił grawitacji działających na oba satelity i wybierz właściwą zależność.",
      skill:"Porównuję siły grawitacji na podstawie stosunku odległości.",
      hints:["Sprawdź, które masy w obu przypadkach są jednakowe.","Zapisz prawo grawitacji oddzielnie dla A i B.","Podziel F_A przez F_B, skróć wspólne czynniki i podstaw odczytany z rysunku stosunek r_B/r_A do (r_B/r_A)²."],
      explain:"Siła grawitacji maleje z kwadratem odległości od środka Ziemi. Przy jednakowych masach różnica sił wynika wyłącznie z różnych promieni orbit."
    },
    // grudzień 2024 · 4.3
    {
      plain:"Wyraź pracę silników za pomocą podanych czterech wielkości. Wyodrębnij współczynnik liczbowy stojący przed GM_{Z}m/r_A.",
      skill:"Wyznaczam pracę dodatkowej siły z bilansu energii orbitalnej.",
      hints:["Rozpatrz dwa stany: ruch po początkowej i końcowej orbicie kołowej.","W każdym stanie uwzględnij zarówno energię potencjalną, jak i kinetyczną. Prędkość kołową powiąż z siłą grawitacji.","Zapisz W_{AB} = [mv_B²/2 − GM_{Z}m/r_B] − [mv_A²/2 − GM_{Z}m/r_A]. Wyeliminuj v_A i v_B za pomocą warunku ruchu po okręgu, a r_B zastąp odpowiednią wielokrotnością r_A."],
      explain:"Praca silników zmienia energię mechaniczną, ponieważ grawitacja jest zachowawcza. Podczas zmiany orbity zmieniają się oba składniki energii; nie wystarczy policzyć przyrostu energii potencjalnej."
    },
    // czerwiec 2026 · 6.1
    {
      plain:"Oceń zdania o sile grawitacji i warunkach panujących wewnątrz satelity.",
      skill:"Odróżniam osłabienie grawitacji od stanu nieważkości.",
      hints:["Ustal odległość satelity od środka planety w obu położeniach.","Użyj zależności F_g ∼ 1/r² i rozważ, co wskazywałaby waga w pojeździe orbitalnym.","Porównaj (R/r)² z wartością podaną w zdaniu; w drugim zdaniu rozróżnij siłę grawitacji i nacisk podpory podczas wspólnego swobodnego spadku."],
      explain:"Grawitacja działa również na orbicie. Nieważkość wewnątrz małego swobodnie spadającego pojazdu oznacza brak nacisku, a nie brak przyciągania grawitacyjnego."
    },
    // czerwiec 2026 · 6.2
    {
      plain:"Oblicz czas jednego pełnego obiegu satelity. Zapisz zależności i podstaw dane w SI.",
      skill:"Wyznaczam okres ruchu orbitalnego z równania dynamiki.",
      hints:["Określ siłę, która utrzymuje satelitę na orbicie.","Zapisz siłę dośrodkową za pomocą r i T, korzystając z v = 2πr/T.","Przekształć GMm/r² = m·4π²r/T² do postaci na T. Podstaw promień orbity w metrach, a nie promień planety."],
      explain:"Grawitacja jest tutaj siłą dośrodkową, dlatego nie trzeba znać masy satelity. Okres zależy od rozmiaru orbity i masy ciała centralnego."
    },
    // czerwiec 2026 · 6.3
    {
      plain:"Wyznacz przyspieszenie grawitacyjne przy powierzchni planety i zaokrąglij wynik.",
      skill:"Obliczam lokalne przyspieszenie grawitacyjne na powierzchni ciała.",
      hints:["Zdecyduj, która z podanych odległości dotyczy powierzchni planety.","Połącz prawo grawitacji z II zasadą dynamiki dla ciała spadającego swobodnie.","Zapisz mg_P = GMm/R², skróć m i podstaw R w metrach. Zaokrąglij na końcu."],
      explain:"Przy powierzchni odległość od środka planety jest równa jej promieniowi. Przyspieszenie grawitacyjne zależy od masy planety i odległości od środka, a nie od masy ciała próbnego."
    },
    // Informator 5 · 5.1
    {
      plain:"Wyznacz okres obiegu Wenus na podstawie skali rysunku i znanego okresu Ziemi.",
      skill:"Łączę pomiar względnych rozmiarów orbit z III prawem Keplera.",
      hints:["Ustal stosunek długości odpowiadających promieniom orbit.","Średnice mają ten sam stosunek co promienie; zastosuj III prawo Keplera dla obu planet.","Zapisz T_W²/T_Z² = (r_W/r_Z)³. Wyciągnij dodatni pierwiastek i użyj okresu Ziemi w latach."],
      explain:"Pomiar na rysunku w jednej skali wystarcza do wyznaczenia stosunku promieni. Wspólna masa Słońca pozwala powiązać ten stosunek z okresami obiegu."
    },
    // Informator 5 · 5.2
    {
      plain:"Wyznacz prędkość orbitalną Wenus, wykorzystując prędkość Ziemi i rozmiary orbit.",
      skill:"Porównuję prędkości na orbitach kołowych wokół tej samej masy.",
      hints:["Zastanów się, jaką rolę pełni grawitacja na każdej z orbit.","Zapisz mv²/r = GM_{S}m/r² dla obu planet i wyeliminuj wspólne czynniki.","Podziel kwadrat prędkości Wenus przez kwadrat prędkości Ziemi; podstaw stosunek r_Z/r_W i wyciągnij pierwiastek przed pomnożeniem przez v_Z."],
      explain:"Prędkość kołowa wynika z równości wymaganego przyspieszenia dośrodkowego i przyspieszenia grawitacyjnego. Na mniejszej orbicie wokół tej samej masy wartość prędkości jest większa."
    },
    // styczeń 2026 · 5
    {
      plain:"Wyprowadź wzór na przyrost prędkości podczas pracy silników. Oddziel prędkość po włączeniu silników od przyrostu i od prędkości w nieskończoności.",
      skill:"Łączę energię swobodnego lotu z prędkością początkowej orbity kołowej.",
      hints:["Zaznacz trzy prędkości i wybierz dwa stany, między którymi energia mechaniczna jest zachowana.","Porównaj energię tuż po wyłączeniu silników i bardzo daleko od Słońca, gdzie E_p dąży do zera.","W równaniu mv_A²/2 − GM_{S}m/r_A = mv_{∞A}²/2 zastąp GM_S/r_A przez kwadrat prędkości początkowej. Wyznacz dodatnią wartość v_A, a następnie odejmij v_{orA}."],
      explain:"Zachowanie energii dotyczy odcinka lotu bez napędu, nie samego przyspieszania przez silniki. Prędkość na początkowej orbicie dostarcza informacji o parametrze GM_S/r_A, którego nie ma w żądanym wzorze."
    },
    // maj 2025 · 5.1
    {
      plain:"Oceń zdania o przyspieszeniu, położeniu orbit i okresie obiegu Chirona.",
      skill:"Interpretuję geometrię orbity i ruch w polu centralnym.",
      hints:["Zlokalizuj źródło pola i porównaj minimalną odległość Chirona z promieniem orbity Ziemi.","Przyspieszenie ma zwrot siły wypadkowej; okres elipsy jest związany z jej półosią wielką.","Porównaj r_P z r_Z oraz (r_P+r_A)/2 z r_Z. Z III prawa Keplera ustal, jak zmiana półosi wpływa na okres."],
      explain:"W polu Słońca przyspieszenie jest skierowane ku jego środkowi. Geometria elipsy pozwala ocenić możliwość przecięcia orbit, a jej półoś wielka decyduje o okresie obiegu."
    },
    // maj 2025 · 5.2
    {
      plain:"Wybierz zależność między wartościami prędkości i uzasadniającą ją zasadę fizyczną.",
      skill:"Stosuję zasadę zachowania momentu pędu w skrajnych punktach elipsy.",
      hints:["Sprawdź kierunek siły grawitacji względem promienia wodzącego.","Ustal moment tej siły względem Słońca oraz kąt prędkości do promienia w P i A.","Zapisz mv_{P}r_P = mv_{A}r_A i przekształć do postaci v_P jako wielokrotności v_A. Wybierz wielkość, której zachowanie uzasadnia to równanie."],
      explain:"Moment siły centralnej względem źródła pola jest zerowy. W skrajnych punktach elipsy moment pędu ma wartość mvr, lecz wartość pędu i energia kinetyczna mogą się zmieniać."
    },
    // maj 2025 · 5.3
    {
      plain:"Oblicz okres obiegu Chirona w latach ziemskich.",
      skill:"Wyznaczam okres orbity eliptycznej z jej rozmiarów.",
      hints:["Zidentyfikuj odległości od ogniska w dwóch skrajnych punktach.","Suma tych odległości daje całą oś wielką. Potrzebujesz jej połowy.","Podstaw a_C = (r_P+r_A)/2 do T_C²/T_Z² = (a_C/a_Z)³ i rozwiąż równanie względem dodatniego T_C."],
      explain:"III prawo Keplera obejmuje zarówno okręgi, jak i elipsy. Dla elipsy długością występującą w prawie jest półoś wielka, a nie chwilowa odległość od Słońca."
    },
    // czerwiec 2025 · 4.1
    {
      plain:"Wyznacz iloraz energii potencjalnej i kinetycznej satelity na okręgu.",
      skill:"Łączę dynamikę ruchu kołowego z energią w polu grawitacyjnym.",
      hints:["Sprawdź, gdzie przyjęto poziom zerowy energii potencjalnej.","Zapisz E_p i E_k, a kwadrat prędkości powiąż z warunkiem ruchu po okręgu.","W ilorazie (−GMm/r)/(mv²/2) podstaw v² = GM/r i skróć wspólne czynniki, zachowując znak."],
      explain:"Przy przyjętym zerze w nieskończoności energia potencjalna jest ujemna. Na orbicie kołowej wartość energii kinetycznej jest ustalona przez grawitację i promień orbity."
    },
    // czerwiec 2025 · 4.2
    {
      plain:"Ustal, który satelita ma zadaną prędkość w punkcie P, i uzasadnij wybór obliczeniami.",
      skill:"Rozróżniam prędkość kołową i prędkość w perycentrum elipsy.",
      hints:["Tylko jeden satelita porusza się po orbicie kołowej. Zacznij od niego.","Oblicz v_1 = √(GM_Z/r_P) w SI, przelicz na km/s i porównaj z podaną wartością.","Jeśli chcesz dodatkowo zweryfikować prędkość drugiego satelity, zapisz bilans energii między P i A oraz v_{2P}r_P = v_{2A}r_A. Wyeliminuj v_{2A} i podstaw dane."],
      explain:"Na okręgu grawitacja wyznacza jednoznaczną prędkość dla danego promienia. Na elipsie prędkość zależy również od energii orbity, dlatego wspólny punkt nie oznacza równości prędkości."
    },
    // czerwiec 2025 · 4.3
    {
      plain:"Wyznacz iloraz okresu satelity na okręgu i okresu satelity na elipsie.",
      skill:"Porównuję okresy dla różnych kształtów orbit wokół wspólnego centrum.",
      hints:["Określ półoś wielką każdej orbity.","Dla okręgu jest ona promieniem, dla elipsy połową sumy odległości skrajnych.","Zapisz T_1²/T_2² = (r_P/a_2)³. Podstaw a_2 wyrażone przez r_P i wyciągnij dodatni pierwiastek."],
      explain:"Wspólna masa Ziemi oznacza tę samą stałą w III prawie Keplera. Kształt elipsy uwzględnia się przez jej półoś wielką, a nie przez dowolną chwilową odległość."
    },
    // maj 2026 · 5.1
    {
      plain:"Narysuj wektor siły działającej na planetoidę w oznaczonym punkcie i opisz go.",
      skill:"Rysuję wektor siły grawitacyjnej w polu centralnym.",
      hints:["Znajdź ciało, na które działa siła, oraz ciało, które ją wywiera.","Ognisko zawierające Słońce nie jest środkiem geometrycznym elipsy.","Poprowadź prostą przez położenie planetoidy i centrum źródła pola. Na niej umieść strzałkę zaczepioną w ciele, na które działa siła, o zwrocie przyciągania."],
      explain:"Siła grawitacji jest przyciągająca i działa wzdłuż prostej łączącej środki ciał. Jej kierunku nie wyznacza styczna do orbity ani położenie geometrycznego środka elipsy."
    },
    // maj 2026 · 5.2
    {
      plain:"Oblicz okres obiegu planetoidy w latach ziemskich.",
      skill:"Stosuję III prawo Keplera, odróżniając oś wielką od półosi.",
      hints:["Odcinek PA opisuje cały największy wymiar elipsy.","Wyznacz jego połowę i porównaj ją z promieniem orbity Ziemi.","Podstaw a_R = |PA|/2 do T_R²/T_Z² = (a_R/r_Z)³ i wyznacz T_R w latach."],
      explain:"III prawo Keplera wykorzystuje półoś wielką, czyli połowę największego wymiaru elipsy. Dla okrągłej orbity odniesienia odpowiednikiem tej długości jest promień."
    },
    // maj 2026 · 5.3
    {
      plain:"Wybierz wyrażenie opisujące stosunek przyspieszeń w P i A.",
      skill:"Porównuję przyspieszenia w polu centralnym.",
      hints:["Zidentyfikuj źródło przyspieszenia planetoidy.","Zastosuj II zasadę dynamiki i prawo grawitacji w obu punktach.","Zapisz iloraz (GM_S/|SP|²)/(GM_S/|SA|²) i uprość go, kontrolując kolejność licznika i mianownika."],
      explain:"Przyspieszenie grawitacyjne zależy odwrotnie od kwadratu odległości od Słońca. Zmiana prędkości orbitalnej nie wymaga wprowadzania osobnej siły do tego porównania."
    },
    // maj 2026 · 5.4
    {
      plain:"Oblicz prędkość planetoidy w aphelium, korzystając z danych o jej orbicie.",
      skill:"Wyznaczam prędkość w skrajnym punkcie elipsy z zachowania momentu pędu.",
      hints:["Ustal odległość Słońca od A, odróżniając ją od długości osi wielkiej.","W P i A prędkości są prostopadłe do promieni wodzących, a moment pędu jest zachowany.","Oblicz r_A = |PA| − r_P; przekształć mv_{P}r_P = mv_{A}r_A względem v_A. Odległości mogą pozostać w au w ich ilorazie."],
      explain:"Grawitacja nie wywiera momentu względem Słońca. W punktach skrajnych iloczyn masy, odległości i wartości prędkości jest zatem taki sam."
    },
    // Informator 6 · 6
    {
      plain:"Wybierz rysunek przedstawiający rzeczywisty ruch w równych odstępach czasu i uzasadnij wybór.",
      skill:"Interpretuję odstępy położeń na orbicie w świetle II prawa Keplera.",
      hints:["Sprawdź, czy kolejne kropki oznaczają równe czasy czy równe odległości.","Rozważ zmianę energii kinetycznej przy zbliżaniu do masy centralnej lub równość pól zakreślanych w równych czasach.","Wybierz układ, w którym krótkim równym czasom odpowiadają dłuższe łuki tam, gdzie ciało ma większą prędkość. Uzasadnij wybór prawem fizycznym, nie samym wyglądem rysunku."],
      explain:"Równe odstępy czasu nie oznaczają równych długości łuków na elipsie. Energia i moment pędu są zachowane, lecz wartość prędkości zależy od odległości od centrum pola."
    },
    // Informator 7 · 7.1
    {
      plain:"Wyznacz mimośród, korzystając z prędkości w dwóch skrajnych punktach orbity.",
      skill:"Łączę geometrię elipsy z zasadą zachowania momentu pędu.",
      hints:["Zapisz e = c/a i wyraź c oraz a przez odległości skrajne.","Wykorzystaj zachowanie momentu pędu do zastąpienia stosunku odległości stosunkiem prędkości.","Podziel licznik i mianownik (r_A−r_P)/(r_A+r_P) przez r_A. Wstaw r_P/r_A = v_A/v_P i zaokrąglij dopiero wynik końcowy."],
      explain:"Mimośród opisuje geometrię orbity, a moment pędu wiąże tę geometrię z prędkościami w punktach skrajnych. Dla elipsy mimośród jest nieujemny i mniejszy od jedności."
    },
    // Informator 7 · 7.2
    {
      plain:"Wyznacz półoś wielką orbity Eris w jednostkach astronomicznych.",
      skill:"Przekształcam III prawo Keplera względem półosi wielkiej.",
      hints:["Wybierz orbitę odniesienia wokół Słońca o znanym okresie i półosi wielkiej.","Zapisz a_E³/a_Z³ = T_E²/T_Z².","Wyciągnij pierwiastek sześcienny z kwadratu stosunku okresów, pomnóż przez a_Z i zaokrąglij do trzech cyfr znaczących."],
      explain:"III prawo Keplera ustala zależność okresu i półosi dla orbit wokół tej samej masy. Użycie orbity Ziemi pozwala uniknąć przeliczania lat na sekundy i au na metry."
    },
    // Informator 7 · 7.3
    {
      plain:"Wyprowadź oba podane wzory na prędkości w skrajnych punktach elipsy. Pokaż przekształcenia, a nie tylko wzór końcowy.",
      skill:"Eliminuję niewiadomą z równań zachowania energii i momentu pędu.",
      hints:["Wybierz dwie wielkości zachowane w polu centralnym podczas lotu bez napędu.","Zapisz energię mechaniczną i moment pędu oddzielnie w P i A. W skrajnych punktach prędkość jest prostopadła do promienia.","Z równania momentu pędu wyznacz jedną prędkość przez drugą. Wstaw ją do bilansu energii, rozłóż różnicę kwadratów na iloczyn i zastąp r_A+r_P przez 2a przed wyciągnięciem pierwiastka."],
      explain:"Obie zasady zachowania są potrzebne, ponieważ początkowo występują dwie niewiadome prędkości. Geometria elipsy pozwala następnie zastąpić sumę odległości skrajnych półosią wielką."
    },
    // grudzień 2024 · 8.1
    {
      plain:"Wyznacz długość wektora prędkości β i narysuj go w odpowiednim miejscu i kierunku.",
      skill:"Stosuję prawo Hubble’a do skalowania i rysowania wektorów recesji.",
      hints:["Rozdziel skalę odległości od skali prędkości.","Porównaj odległości Oα i Oβ; obie prędkości opisuje ten sam współczynnik H.","Pomnóż długość wektora α przez d_β/d_α. Wektor β zaczep w β, wzdłuż prostej Oβ, ze zwrotem oddalania."],
      explain:"W przyjętym modelu prędkość recesji jest proporcjonalna do odległości. Wektor względny wyznacza kierunek łączący obserwatora i rozpatrywaną galaktykę."
    },
    // grudzień 2024 · 8.2
    {
      plain:"Zrekonstruuj położenie galaktyki β w wcześniejszej epoce i podaj odległość od O.",
      skill:"Odtwarzam położenia galaktyk przy jednorodnej zmianie skali.",
      hints:["Porównaj położenia α w obu epokach na tej samej siatce.","Ustal czynnik zmiany odległości między wcześniejszą a obecną epoką.","Pomnóż dzisiejszy odcinek Oβ przez d_α(t_p)/d_α(dzisiaj). Zachowaj kierunek od O do β i zaznacz otrzymany punkt."],
      explain:"Jednorodne rozszerzanie skaluje względne odległości wszystkich współporuszających się galaktyk tym samym czynnikiem. W tym modelu kierunki odcinków między galaktykami pozostają niezmienione."
    },
    // Informator 8 · 8.1
    {
      plain:"Oblicz iloraz prędkości względnych dla dwóch wskazanych par galaktyk.",
      skill:"Stosuję prawo Hubble’a niezależnie od wyboru galaktyki odniesienia.",
      hints:["Odczytaj odległości dla obu par, zwracając uwagę na kolejność symboli.","Dla każdej pary zapisz v = Hd w tej samej epoce.","Podziel H·d_{αβ} przez H·d_{βγ}. Po skróceniu H podstaw odległości odczytane w tych samych jednostkach."],
      explain:"Przy jednorodnej ekspansji prawo Hubble’a opisuje prędkość względną dowolnej pary współporuszających się galaktyk. Nie potrzeba znać liczbowej wartości H do obliczenia stosunku prędkości."
    },
    // Informator 8 · 8.2
    {
      plain:"Wybierz rysunek przedstawiający możliwy układ galaktyk po długim czasie.",
      skill:"Rozpoznaję skutki jednorodnej ekspansji na diagramach położeń.",
      hints:["Porównaj kształt i względne rozmiary trójkąta galaktyk w każdym wariancie.","Sprawdź, czy wszystkie odległości wzrosły i czy stosunki długości oraz kąty pozostały takie same.","Dla każdego wariantu porównaj czynnik wzrostu αβ i βγ oraz kierunek względnego położenia. Odrzuć te, w których czynniki są różne lub zmienił się kształt."],
      explain:"W tym modelu jednorodna ekspansja zachowuje proporcje i kąty między względnymi położeniami galaktyk. Zmienia skalę odległości, a nie kształt układu."
    },
    // Informator 9 · 9.1
    {
      plain:"Porównaj odpowiadające sobie linie widmowe i uzasadnij kierunek ruchu źródła.",
      skill:"Interpretuję zmianę długości fali i częstotliwości w efekcie Dopplera.",
      hints:["Dobierz tę samą linię w widmie źródła i widmie odebranym.","Ustal, czy długość fali wzrosła czy zmalała; użyj zależności c = λf.","Porównaj otrzymaną relację f względem f_Z z dwoma podanymi wzorami Dopplera i wybierz odpowiadający jej kierunek ruchu."],
      explain:"Prędkość światła w próżni pozostaje stała, więc dłuższej fali odpowiada mniejsza częstotliwość. Podane wzory Dopplera pozwalają rozpoznać, czy źródło radialnie oddala się, czy zbliża."
    },
    // Informator 9 · 9.2
    {
      plain:"Oblicz prędkość źródła z jednej pary odpowiadających sobie linii, używając dokładnej zależności podanej w zadaniu.",
      skill:"Przekształcam relatywistyczny wzór Dopplera do postaci umożliwiającej obliczenie prędkości.",
      hints:["Wybierz wzór dla oddalania i zastąp częstotliwości długościami fal.","Wprowadź β = v/c. Podnieś do kwadratu równanie λ/λ_Z = √((1+β)/(1−β)).", "Pomnóż obie strony przez λ_Z²(1−β), zbierz wyrazy zawierające β po jednej stronie, a następnie pomnóż wyznaczone β przez c w m/s."],
      explain:"Stosunek długości fal jest odwrotnością stosunku częstotliwości. Dokładna zależność jest nieliniowa; przybliżenie dla v znacznie mniejszej od c nie jest tu żądanym modelem."
    },
    // Informator 9 · 9.3
    {
      plain:"Wyznacz odległość innego źródła z podanej prędkości oddalania i stałej Hubble’a.",
      skill:"Przekształcam prawo Hubble’a z zachowaniem zgodności jednostek.",
      hints:["Użyj prędkości drugiego źródła podanej w tym podzadaniu.","W prawie Hubble’a v = Hd szukaną wielkością jest odległość.","Podziel prędkość w km/s przez H w km/(s·Mpc). Sprawdź, jaka jednostka pozostaje, i zaokrąglij do dwóch cyfr znaczących."],
      explain:"Prawo Hubble’a wiąże prędkość recesji z odległością w uproszczonym modelu ekspansji. Jeżeli jednostki prędkości i H są zgodne, wynik dzielenia ma jednostkę Mpc."
    }
  ]
};
```

## Audyt treści i kodów PP

Podstawa odniesienia: [ZPE, Fizyka, liceum i technikum, zakres rozszerzony, rok szkolny 2025/2026](https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/fizyka) (brzmienie wymagań po zmianie z 2024 r., Dz.U. 2024 poz. 1019). Kody poniżej są oceną merytoryczną przypisania, nie deklaracją odtworzenia oficjalnego mapowania CKE. Audyt dotyczy przepisanej treści i opisów rysunków, nie oryginalnych grafik ani kluczy CKE, których nie załączono.

### Poprawki do treści i pól

- **grudzień 2024 · 4.3:** „0.333” → zachować jako wyświetlany wynik, w kodzie najlepiej `1/3`; pole jest bezwymiarowe i sprawdza współczynnik, nie dowód. Kryterium „Wyznaczyłem prędkość orbitalną z warunku: siła grawitacji jest siłą dośrodkową.” → „Wyznaczyłem kwadrat prędkości lub energię kinetyczną z warunku ruchu po okręgu.” Nie trzeba osobno obliczać prędkości. Dodać kryterium: „Wyraziłem wynik wyłącznie przez r_A, m, M_Z i G.”
- **czerwiec 2026 · 6.1:** „Stan nieważkości wynika z tego, że wszystkie poruszają się z tym samym przyspieszeniem.” → „W niewielkim satelicie ciała i jego konstrukcja spadają swobodnie z praktycznie tym samym przyspieszeniem, więc nie wywierają nacisku na podporę; pomijamy efekty pływowe.” Samo wspólne przyspieszenie nie wystarcza, jeśli działa podpora.
- **czerwiec 2026 · 6.2:** „10880 s” → poprawne przy zaokrągleniu do dziesiątek sekund; wynik dokładniejszy 10 876,82 s. W polu należy akceptować także 10 900 s (rozwiązanie zaokrągla do 1,09·10^{4} s) i 11 000 s, jeżeli przyjmuje się dwie cyfry znaczące zgodnie z danymi. Zalecana tolerancja bezwzględna 150 s, jeśli silnik stosuje tolerancję bezwzględną.
- **czerwiec 2026 · 6.3:** „Przyrównałem ciężar do siły grawitacji przy powierzchni.” → „Z II zasady dynamiki zapisałem mg_P = GMm/R² dla ciała swobodnie spadającego przy powierzchni.” Unika to utożsamiania siły nacisku i siły grawitacji.
- **Informator 5 · 5.1:** „8,7/12,0 ≈ 0,725” → „8,7/12,0 = 0,725 (dla podanych pomiarów)”. Wynik 0,62 roku poprawny. Jeżeli uczeń mierzy rzeczywisty rysunek, tolerancję trzeba dobrać do dokładności jego skali; przy wpisanych średnicach wystarcza 0,005 roku.
- **Informator 5 · 5.2:** „typowy błąd 21.8: Prędkość orbitalna rośnie, gdy promień orbity maleje.” → „typowy błąd 21.75: Pomnożono prędkość Ziemi przez r_W/r_Z, czyli przyjęto błędną proporcjonalność prostą do promienia; prawidłowo v ∼ 1/√r.”
- **styczeń 2026 · 5:** „Δv_A dla v_{orA} = v_{∞A} = 10 km/s” → zalecane niezależne dane: „Δv_A dla v_{orA} = 8 km/s i v_{∞A} = 14 km/s”; nowy wynik 10 km/s, ponieważ √(2·8²+14²)−8 = √324−8. Stare dane są fizycznie poprawne, ale równe prędkości nie wykrywają niektórych zamian symboli (np. √(2v_{∞A}²+v_{orA}²)−v_{orA}). Nowe dystraktory: 14 (Δv błędnie utożsamione z v_∞A), 3,31 (pominięte v_∞A: √128−8), 18 (podana prędkość po impulsie zamiast przyrostu), 13,35 (zamienione współczynniki: √456−8 ≈ 13,35). Tolerancja proponowana 0,05 km/s. Wymagać wyprowadzenia symbolicznego niezależnie od pola kontrolnego.
- **maj 2025 · 5.3:** „13.7: To półoś wielka w au. Okres to a^{3/2} lat.” → „13.7: To liczbowo półoś wielka wyrażona w au. Okres w latach oblicz z T_C/T_Z = (a_C/a_Z)^{3/2}.”
- **czerwiec 2025 · 4.2:** „typowy błąd 1.72: To prędkość S2 w apogeum A. W punkcie P satelita jest najbliżej Ziemi.” → „typowy błąd 2.10: To prędkość S2 w apogeum A, obliczona jako v_{2P}/3; w P prędkość jest większa.” Jeżeli wartość 1,72 ma zostać zachowana, informacja musi brzmieć: „Użyto prędkości kołowej S1 i podzielono ją przez stosunek r_A/r_P, błędnie stosując zachowanie momentu pędu między różnymi satelitami.”
- **czerwiec 2025 · 4.2:** „S2: z zasad zachowania energii i momentu pędu v_{2P} = √(2GM_{Z}r_A/((r_A + r_P)r_P))” → „Dodatkowa kontrola: v_{2A} = v_{2P}r_P/r_A. Z bilansu v_{2P}²/2 − GM_Z/r_P = v_{2A}²/2 − GM_Z/r_A wynika v_{2P}²(1−r_P²/r_A²) = 2GM_Z(1/r_P−1/r_A), stąd v_{2P} = √(2GM_{Z}r_A/((r_A+r_P)r_P)).” W CKE wystarcza obliczenie v_1 i wskazanie S2 przez wykluczenie. Pole v_{2P} oznaczyć jako dodatkową kontrolę, nie warunek zaliczenia podstawowego rozwiązania, jeśli to technicznie możliwe; inaczej portal wymaga więcej niż polecenie.
- **czerwiec 2025 · 4.3:** „Pole „T_1/T_2”: 0.354” oraz „≈ 0,35.” → zachować wartość dokładną `Math.pow(0.5,1.5)` w kodzie i akceptować zarówno 0,354, jak i 0,35, np. z tolerancją 0,005.
- **maj 2026 · 5.2:** „Okres zależy tylko od półosi wielkiej orbity, a nie od jej spłaszczenia.” → „Dla ustalonej dominującej masy centralnej okres zależy od półosi wielkiej, a nie od mimośrodu.”
- **Informator 6 · 6:** „Blisko M ciało porusza się najszybciej, więc w równych odstępach czasu przebywa długie łuki – kropki są rzadkie.” → „W pobliżu perycentrum ciało ma największą prędkość, więc w krótkich równych odstępach czasu przebywa dłuższe łuki; w pobliżu apocentrum – krótsze.” Wybór rysunku nr 1 jest spójny z opisem, ale bez rysunku nie da się potwierdzić dokładnego rozmieszczenia kropek.
- **Informator 7 · 7.2:** „W jednostkach rok i au III prawo Keplera dla ciał krążących wokół Słońca ma postać T² = a³.” → „Dla ciał o pomijalnej masie krążących wokół Słońca zachodzi w przybliżeniu T²/(1 rok)² = a³/(1 au)³.”
- **Informator 7 · 7.3:** „Analogicznie v_P² = GM·r_A/(a·r_P).” → „Z zachowania momentu pędu v_P² = v_A²·r_A²/r_P² = [GM·r_P/(a·r_A)]·r_A²/r_P² = GM·r_A/(a·r_P); obie prędkości są dodatnimi pierwiastkami.”
- **grudzień 2024 · 8.1:** „Pole „v_β”: 6 jedn.” → „Długość wektora v_β: 6 kratek w skali prędkości diagramu 2”. Poprawne wpisanie długości nie sprawdza punktu zaczepienia ani zwrotu; zachować kryteria rysunku.
- **Informator 8 · 8.2:** „Na rysunku B odległości α–β i β–γ wzrosły w tym samym stosunku, a kąt prosty przy β został zachowany.” → bez zmiany merytorycznej; uzupełnić opis rysunku o współrzędne wszystkich wariantów A–D przed wdrożeniem lub kontrolą odpowiedzi. Sam opis „Cztery siatki A–D z różnymi możliwymi położeniami galaktyk α, β, γ.” nie pozwala niezależnie zweryfikować wyboru B. Nie rekonstruować współrzędnych z pamięci.
- **Informator 9 · 9.1 i 9.2:** „Długości fal na rysunku 1 są wprost proporcjonalne do tych na rysunku 2” → w objaśnieniu portalowym doprecyzować: „Długości odpowiadających sobie linii są proporcjonalne w modelu, z dokładnością odczytu z rysunku.” „Każda para linii daje ten sam wynik, bo przesunięcie jest proporcjonalne.” → „Każda para daje zbliżony wynik w granicach dokładności odczytu; użyj jednej pary i zachowaj jednostki.” Obliczenia dla trzech par w tabeli poniżej. Pole 25 900 000 m/s przy tolerancji co najmniej 200 000 m/s obejmuje wyniki z podanych trzech par oraz 26 000 000 m/s, ale nie przybliżenie nierelatywistyczne 27 160 000 m/s. Jeżeli pole nie ma takiej tolerancji, zmienić ją.
- **Informator 9 · 9.3:** „Inne źródło oddala się od obserwatora z prędkością około 26 000 km/s” → bez zmian; tej prędkości nie należy zastępować własnym wynikiem z 9.2, ponieważ polecenie dotyczy innego źródła.

### Kody PP

Zachowuję tagi z załącznika z poniższymi uzupełnieniami. Tagi przekrojowe mogą być używane wybiórczo; I.17 oznacza pracę z tekstem popularnonaukowym, a nie każde przekształcenie wzoru, I.19 – modelowanie, a nie dowolne obliczenie. II.13, III.6–7, IV.1–8 i X.12 odpowiadają właściwym grupom umiejętności. Dla zadań z dokładnym efektem Dopplera X.12 jest powiązaniem tematycznym, nie wymaganiem pamięciowego opanowania dokładnego wzoru (PP dotyczy małych prędkości); wzór podano w treści.

| Podzadanie | Stare → nowe / ocena |
| --- | --- |
| grudzień 2024 · 4.1 | I.7, IV.4, IV.5 → bez zmian |
| grudzień 2024 · 4.2 | I.7, IV.1 → bez zmian |
| grudzień 2024 · 4.3 | II.20, IV.4, IV.7 → bez zmian |
| czerwiec 2026 · 6.1 | I.7, IV.1, IV.4 → I.7, IV.1, IV.4, IV.8 (nieważkość) |
| czerwiec 2026 · 6.2 | I.2, I.7, II.8, IV.4 → I.2, I.7, II.8, II.9, IV.4, IV.5 (okres) |
| czerwiec 2026 · 6.3 | I.7, I.15, II.13, IV.1, IV.2 → bez zmian |
| Informator 5 · 5.1 | I.7, I.15, IV.5 → bez zmian |
| Informator 5 · 5.2 | I.7, I.15, IV.4 → I.7, IV.4; I.15 opcjonalnie, polecenie nie wskazuje liczby cyfr znaczących |
| styczeń 2026 · 5 | IV.4, IV.7 → bez zmian |
| maj 2025 · 5.1 | I.7, II.13, IV.1, IV.3, IV.5 → bez zmian |
| maj 2025 · 5.2 | I.7, III.6, III.7, IV.6 → bez zmian |
| maj 2025 · 5.3 | I.2, I.7, IV.5 → bez zmian |
| czerwiec 2025 · 4.1 | IV.4, IV.7 → bez zmian |
| czerwiec 2025 · 4.2 | IV.3, IV.4 → IV.3, IV.4; dla dodatkowego pola S2 także III.7, IV.6, IV.7 |
| czerwiec 2025 · 4.3 | I.2, I.7, IV.5 → bez zmian |
| maj 2026 · 5.1 | I.6, IV.1, IV.3 → bez zmian |
| maj 2026 · 5.2 | I.2, I.7, IV.5 → bez zmian |
| maj 2026 · 5.3 | I.6, II.13, IV.1 → I.7, II.13, IV.1 (odczyt danych, nie tworzenie rysunku) |
| maj 2026 · 5.4 | I.7, III.6, III.7, IV.6 → bez zmian |
| Informator 6 · 6 | I.7, I.19, IV.3 → I.7, I.19, IV.3, IV.6, IV.7 (alternatywne uzasadnienia) |
| Informator 7 · 7.1 | I.15, I.17, I.19, III.6, III.7, IV.6 → I.15, I.7, I.19, III.6, III.7, IV.6 (I.17 tylko jeśli występuje zadanie dotyczące tez tekstu) |
| Informator 7 · 7.2 | I.15, I.17, I.19, IV.5 → I.15, I.7, I.19, IV.5 |
| Informator 7 · 7.3 | I.17, I.19, III.7, IV.7 → I.7, I.19, III.7, IV.6, IV.7 |
| grudzień 2024 · 8.1 | I.6, IV.10 → bez zmian |
| grudzień 2024 · 8.2 | I.6, IV.10 → bez zmian |
| Informator 8 · 8.1 | IV.9, IV.10 → I.7, IV.10 (brak sprawdzania budowy Układu Słonecznego lub jednostek astronomicznych) |
| Informator 8 · 8.2 | IV.10 → bez zmian |
| Informator 9 · 9.1 | I.7, X.12 → bez zmian; XI.3 pomocniczo (widma liniowe) |
| Informator 9 · 9.2 | I.7, I.15, X.12 → I.7, X.12; I.15 opcjonalnie, nie zażądano określonego zaokrąglenia |
| Informator 9 · 9.3 | I.2, I.15, IV.10 → bez zmian |

### Kontrola dystraktorów liczbowych CKE

Poniżej każdy istniejący liczbowy dystraktor wraz z rachunkiem odpowiadającym konkretnej pomyłce. Wartości zaokrąglone jak w źródle; znak i jednostka zgodne z polem. Brak wiersza dla zamkniętego P/F, wyboru odpowiedzi, rysunku bez pola liczbowego lub dowodu bez kontrolnego pola.

| Podzadanie / pole | Wynik poprawny | Dystraktory i rachunki |
| --- | --- | --- |
| grudzień 2024 · 4.3 | 1/2−1/6 = 1/3 | 0,667 = 1−1/3 (tylko ΔE_p); −0,333 = 1/6−1/2 (odwrócona różnica energii) |
| czerwiec 2026 · 6.2 | 2π√((2·10^{6})³/(6,674·10^{−11}·4·10^{22})) = 10876,82 s | 1731 = √(r³/(GM)) (brak 2π); 3850 ≈ 2π√((10^{6})³/(GM)) = 3845,54 (promień planety) |
| czerwiec 2026 · 6.3 | 2,6696 ≈ 2,7 m/s² | 0,67 ≈ GM/(2·10^{6})² = 0,6674 (promień orbity) |
| Informator 5 · 5.1 | 0,725^{3/2} ≈ 0,6173 ≈ 0,62 roku | 0,73 ≈ 0,725 (liniowa zależność); 0,53 ≈ 0,725² (zły wykładnik); 0,85 ≈ √0,725 (zły wykładnik) |
| Informator 5 · 5.2 | 30/√0,725 ≈ 35,23 km/s | 41,4 ≈ 30/0,725 (odwrotność bez pierwiastka); 25,5 ≈ 30√0,725 (odwrócenie stosunku); 21,8 ≈ 30·0,725 (proporcjonalność prosta do promienia) |
| styczeń 2026 · 5, stare dane | √300−10 ≈ 7,32 km/s | 10 = v_{∞A} (utożsamienie z przyrostem); 4,14 ≈ √200−10 (pominięcie prędkości granicznej); 17,32 ≈ √300 (podanie v_A zamiast Δv_A) |
| maj 2025 · 5.3 | 13,7^{3/2} ≈ 50,71 ≈ 51 lat | 82,2 ≈ 18,9^{3/2} (aphelium); 24,8 ≈ 8,5^{3/2} (peryhelium); 13,7 = (8,5+18,9)/2 (półoś zamiast okresu) |
| czerwiec 2025 · 4.2, S1 | √(6,674·10^{−11}·5,97·10^{24}/(1,5·10^{7}))/1000 ≈ 5,154 km/s | 26,6 ≈ 5,154² (kwadrat prędkości zamiast prędkości) |
| czerwiec 2025 · 4.2, S2 | 5,15388√1,5 ≈ 6,312 km/s | 5,15 ≈ v_1 (użycie wzoru na okrąg); 1,72 ≈ v_1/3 (nie jest to apogeum S2); prawdziwe apogeum 6,312/3 ≈ 2,10 km/s |
| czerwiec 2025 · 4.3 | (1/2)^{3/2} ≈ 0,353553 | 2,83 ≈ 2^{3/2} (odwrócony iloraz); 0,5 = 1/2 (brak potęgi); 0,192 ≈ (1/3)^{3/2} (apogeum zamiast półosi) |
| maj 2026 · 5.2 | (5,62/2)^{3/2} ≈ 4,710 roku | 13,3 ≈ 5,62^{3/2} (cała oś); 2,81 = 5,62/2 (półoś); 10,5 ≈ (5,62−0,81)^{3/2} (aphelium) |
| maj 2026 · 5.4 | 43,29·0,81/4,81 = 7,29 km/s | 257 ≈ 43,29·4,81/0,81 (odwrócenie ilorazu); 6,24 ≈ 43,29·0,81/5,62 (oś wielka w mianowniku); 43,29 (założenie stałej wartości prędkości) |
| Informator 7 · 7.1 | (5,81−2,25)/(5,81+2,25) ≈ 0,4417 | 0,39 ≈ 2,25/5,81 (sam stosunek); 2,58 ≈ 5,81/2,25 (odwrócony stosunek) |
| Informator 7 · 7.2 | 557^{2/3} ≈ 67,697 au | 23,6 ≈ √557 (zły wykładnik); 8,23 ≈ ∛557 (brak kwadratu) |
| grudzień 2024 · 8.1 | 4·9/6 = 6 kratek | 4 (kopiowanie długości α); 9 (odległość zamiast długości wektora); 2,67 ≈ 4·6/9 (odwrócenie proporcji) |
| grudzień 2024 · 8.2 | 9·4/6 = 6 kratek | 4 (skopiowanie wcześniejszej odległości α); 9 (brak zmiany skali) |
| Informator 8 · 8.1 | 4/3 ≈ 1,333 | 0,75 = 3/4 (odwrócenie); 1,78 ≈ (4/3)² (zależność kwadratowa) |
| Informator 9 · 9.2 | dla L_1: 3·10^{8}·(530²−486²)/(530²+486²) = 25 935 610 m/s; dla L_2: 25 751 726 m/s; dla L_3: 25 856 122 m/s | 25900 ≈ 25 935,6 (km/s zamiast m/s); 27160000 ≈ 3·10^{8}·44/486 = 27 160 494 (przybliżenie v ≈ cz); 0,0863 ≈ 0,08645 (iloraz v/c; dla L_1 dokładniejsze 0,08645, dla L_3 ≈ 0,08619). Zalecana wartość dystraktora 0,08645 lub 0,0864. |
| Informator 9 · 9.3 | 26000/70 ≈ 371,43 ≈ 370 Mpc | 1820000 = 26000·70 (mnożenie); 0,0027 ≈ 70/26000 (odwrócenie ilorazu) |

Dla dystraktorów opartych na niewłaściwym wymiarze wartość jest liczbą, którą uczeń może wpisać w pole, nie wielkością o poprawnej jednostce. Tolerancje dopasować tak, aby rozłącznie rozpoznawały wynik i błędy. Bez kodu walidatora nie można potwierdzić, czy portal stosuje tolerancje względne, bezwzględne czy dodatkowe reguły dopasowania dystraktorów.

# D. Wiązki fizLOGOS

Dane ciał planetarnych i układów galaktyk poniżej są modelowe, nie dotyczą konkretnych obiektów z CKE. Tolerancje w wywołaniach `num` przyjmuję jako bezwzględne, zgodnie z konwencją liczbową wzorca B01; w E sprawdzam odstępy od dystraktorów.

## G01 Parametry orbity planety

```javascript
Object.assign(bundles.find(b=>b.code==="G1"),{
  transfer:"W CKE oblicza się parametry orbit na podstawie mas i odległości oraz pracę zmiany orbity, a w wiązce fizLOGOS wyznacza się pole z pomiaru ruchu i wykorzystuje je do obliczeń energii oraz ucieczki.",
  own:{
    name:"Parametry orbity planety",source:"fizLOGOS · wiązka G01",img:"g01",
    alt:"Modelowa planeta o promieniu 2000 km; współśrodkowe orbity A i B o promieniach 4000 i 8000 km. Próbnik na A ma prędkość 4 km/s, skierowaną stycznie, i przyspieszenie skierowane ku planecie.",
    intro:"Próbnik o masie 50 kg obiega nieobracającą się, sferycznie symetryczną planetę o promieniu R = 2000 km. Na kołowej orbicie A o promieniu r_A = 4000 km zmierzono prędkość próbnika v_A = 4 km/s. Druga kołowa orbita B ma promień r_B = 8000 km. Poza krótkimi manewrami na próbnik działa wyłącznie grawitacja planety. Pomijamy zmiany masy próbnika.",
    tasks:[
      openTask("1.1","Przyspieszenia grawitacyjne","Oblicz przyspieszenie grawitacyjne na orbicie A oraz przy powierzchni planety.",[
        num("g_A",4,"m/s²",{"8":"W mianowniku użyto promienia planety zamiast promienia orbity przy obliczaniu v_A²/r_A.","1":"Obliczono pole na orbicie B zamiast na orbicie A."},0.02),
        num("g(R)",16,"m/s²",{"4":"To przyspieszenie na orbicie A, a nie na powierzchni.","8":"Przyjęto odwrotną proporcjonalność do promienia zamiast jego kwadratu."},0.05)],2,
        "g_A = v_A²/r_A = 4000²/(4·10^{6}) = 4 m/s². GM = g_{A}r_A². Zatem g(R) = g_A·(r_A/R)² = 4·(4000/2000)² = 16 m/s².",
        [],"Połącz przyspieszenie dośrodkowe z polem grawitacyjnym. Następnie porównaj odległości od środka planety.","II.9, IV.1, IV.2, IV.4"),
      openTask("1.2","Okres obiegu próbnika","Oblicz okres obiegu próbnika po orbicie A. Wynik podaj w sekundach, zaokrąglony do całych sekund.",[
        num("T_A",6283,"s",{"1000":"Podzielono promień przez prędkość; droga w pełnym obiegu to 2πr.","3142":"Użyto promienia planety zamiast promienia orbity.","12566":"Użyto średnicy zamiast promienia we wzorze 2πr."},1)],1,
        "T_A = 2πr_A/v_A = 2π·4·10^{6}/4000 s = 2000π s ≈ 6283 s.",
        [],"Przy pełnym obiegu próbnik przebywa obwód okręgu.","II.8, II.9, IV.4, I.15"),
      openTask("1.3","Energia zmiany orbity i prędkość ucieczki","Próbnik przeniesiono z orbity A na B. Oblicz pracę netto siły ciągu w MJ. Następnie oblicz prędkość ucieczki z odległości r_B w km/s (prędkość całkowitą, nie jej przyrost).",[
        num("W",200,"MJ",{"400":"Obliczono wyłącznie wzrost energii potencjalnej, bez zmiany energii kinetycznej.","-200":"Odwrócono kolejność energii końcowej i początkowej."},0.5),
        num("v_esc",4,"km/s",{"2.828":"To prędkość kołowa na orbicie B, nie prędkość ucieczki.","5.657":"Prędkość ucieczki obliczono dla promienia orbity A, a nie B."},0.02)],2,
        "GM = v_A²·r_A = 6,4·10^{13} m³/s². E_A = −GMm/(2r_A) = −400 MJ, E_B = −GMm/(2r_B) = −200 MJ. W = E_B−E_A = 200 MJ. Dla ucieczki z B energia graniczna wynosi zero, więc v_esc = √(2GM/r_B) = 4000 m/s = 4 km/s.",
        [],"Oblicz energię mechaniczną obu orbit kołowych, a warunek ucieczki zapisz dla zerowej energii całkowitej.","II.20, IV.4, IV.7")
    ]
  }
});
```

:::rysunek g01
Układ x,y w tysiącach km; zakres obu osi od −10 do 10; jednakowa skala. Planeta o środku O=(0,0), promieniu 2. Orbita A: okrąg r=4, orbita B: okrąg r=8, opisy przy górnym lewym fragmencie okręgów. Próbnik na A w S=(4,0). Strzałka v_A od S do (4,2) (osobna skala wektorów), etykieta 4 km/s. Strzałka a_d od S w lewo do (2,7;0) w umownej skali, bez wartości liczbowej. R, r_A, r_B oznaczone trzema liniami wymiarowymi wychodzącymi od O pod różnymi kątami (np. 225°, 270°, 315°); nie rysować toru transferowego, ponieważ nie jest określony.
:::

## G02 Orbita eliptyczna próbnika

```javascript
Object.assign(bundles.find(b=>b.code==="G2"),{
  transfer:"W zadaniach CKE porównuje się prędkości i okresy na różnych orbitach oraz wyprowadza wzory z zasad zachowania, a w wiązce fizLOGOS odtwarza się geometrię i parametry elipsy na podstawie mimośrodu, orbity odniesienia i pomiaru prędkości.",
  own:{
    name:"Orbita eliptyczna próbnika",source:"fizLOGOS · wiązka G02",img:"g02",
    alt:"Elipsa o półosi wielkiej 10 000 km i mimośrodzie 0,6; planeta w lewym ognisku. Kołowa orbita odniesienia ma promień 2500 km. W perycentrum próbnik porusza się z prędkością 4 km/s.",
    intro:"Dwa automatyczne próbniki obiegają tę samą modelową planetę o promieniu 1500 km. Pierwszy porusza się po orbicie kołowej o promieniu 2500 km, drugi po elipsie o półosi wielkiej a = 10 000 km i mimośrodzie e = 0,60. W najbliższym planecie punkcie P prędkość drugiego próbnika wynosi v_P = 4,0 km/s. Punkt A jest najdalszym punktem elipsy. Planeta znajduje się w jednym z ognisk, a jedyną siłą działającą na każdy próbnik jest grawitacja planety.",
    tasks:[
      openTask("2.1","Odległości skrajne","Oblicz odległości r_P i r_A od środka planety w punktach P i A. Wyniki podaj w kilometrach.",[
        num("r_P",4000,"km",{"6000":"To odległość ogniska od środka elipsy, c = ae, a nie odległość perycentrum od planety.","10000":"Półoś wielka jest mierzona od środka elipsy, a nie od ogniska."},1),
        num("r_A",16000,"km",{"20000":"Podano całą długość osi wielkiej; planeta nie leży na jej końcu.","10000":"Nie uwzględniono przesunięcia ogniska względem środka elipsy."},1)],2,
        "c = ae = 6000 km. r_P = a−c = 4000 km, r_A = a+c = 16000 km.",
        [],"Najpierw oblicz odległość ogniska od środka elipsy.","I.7, IV.3, I.19"),
      openTask("2.2","Prędkość w apocentrum","Oblicz prędkość drugiego próbnika w punkcie A w km/s.",[
        num("v_A",1,"km/s",{"16":"Odwrócono stosunek odległości; próbnik zwalnia podczas oddalania.","4":"Założono stałą wartość prędkości na elipsie.","1.6":"W mianowniku użyto półosi wielkiej zamiast odległości r_A."},0.02)],1,
        "Moment siły grawitacji względem planety jest zerowy. W P i A prędkość jest prostopadła do promienia, więc v_{P}r_P = v_{A}r_A. v_A = 4·4000/16000 = 1 km/s.",
        [],"Porównaj moment pędu tego samego próbnika w dwóch skrajnych punktach.","III.6, III.7, IV.6"),
      openTask("2.3","Stosunek okresów obiegu","Oblicz, ile razy okres obiegu próbnika na elipsie jest większy od okresu obiegu próbnika na okręgu.",[
        num("T_el/T_kol",8,"",{"4":"Podano sam stosunek półosi, bez potęgi wynikającej z III prawa Keplera.","16":"Stosunek półosi podniesiono do kwadratu zamiast do potęgi 3/2.","0.125":"Odwrócono iloraz okresów."},0.02)],1,
        "Półoś wielka elipsy to 10000 km, półosią okręgu jest 2500 km. Dla tej samej masy centralnej T_el/T_kol = (10000/2500)^{3/2} = 4^{3/2} = 8.",
        [],"Ustal odpowiednik półosi wielkiej dla orbity kołowej i zastosuj III prawo Keplera.","IV.4, IV.5")
    ]
  }
});
```

:::rysunek g02
Osie x,y w tysiącach km, jednakowa skala; x od −12 do 12, y od −10 do 10. Środek elipsy O=(0,0); elipsa x²/100 + y²/64 = 1 (a=10, b=8). Planeta F=(−6,0) jako koło o promieniu 1,5; drugie ognisko (6,0) jako mały punkt. P=(−10,0), A=(10,0). Próbnik w P, strzałka v_P od (−10,0) do (−10,−2) w umownej skali, podpis 4 km/s; w A strzałki prędkości nie rysować, ponieważ jest niewiadomą. Orbita odniesienia to okrąg o środku F i promieniu 2,5; narysować linią przerywaną, punkt pierwszego próbnika (−6;2,5). Pod osią wielką linia wymiarowa od O do A, a=10 000 km; nad osią od F do O z oznaczeniem c, bez wartości. Podpis e=0,60. Odcinki FP i FA oznaczyć r_P i r_A bez wartości liczbowych.
:::

## G03 Ekspansja i widmo galaktyk

```javascript
Object.assign(bundles.find(b=>b.code==="G3"),{
  transfer:"W CKE odczytuje się proporcje na siatkach i wykorzystuje przesunięcie widma do obliczeń recesji, a w wiązce fizLOGOS wyznacza się stałą ekspansji z pomiaru, odtwarza skalę układu i porównuje dwa modele przesunięcia Dopplera.",
  own:{
    name:"Ekspansja i widmo galaktyk",source:"fizLOGOS · wiązka G03",img:"g03",
    alt:"Diagram trzech galaktyk K, L, M w modelowej przestrzeni; K=(0,0), L=(30,40), M=(90,40) w Mpc. Wektor recesji L względem K skierowany wzdłuż KL. Osobny diagram modelowej linii widmowej przy 500 i 505 nm.",
    intro:"Trzy modelowe galaktyki K, L i M mają obecnie współrzędne K=(0,0), L=(30,40) i M=(90,40) w Mpc. Pomiar prędkości oddalania L względem K dał 3000 km/s. Przyjmujemy jednorodną ekspansję i pomijamy ruchy lokalne. Niezależne źródło światła N oddala się radialnie od detektora w modelu Dopplera; jego linia widmowa w spoczynku ma długość λ_emit = 500 nm, a obserwowana λ_obs = 505 nm. Przyjmij c = 300 000 km/s.",
    tasks:[
      openTask("3.1","Parametr Hubble’a i prędkość względna","Wyznacz H w km/(s·Mpc) z pomiaru dla K i L, a następnie oblicz prędkość oddalania M względem L w km/s.",[
        num("H",60,"km/(s·Mpc)",{"100":"Wzięto jedynie poziomą współrzędną L zamiast długości KL.","75":"Wzięto jedynie pionową współrzędną L zamiast długości KL."},0.1),
        num("v_LM",3600,"km/s",{"3000":"Skopiowano zmierzoną prędkość innej pary galaktyk.","5400":"Użyto współrzędnej x galaktyki M, zamiast odległości między L a M."},1)],2,
        "d_KL = √(30²+40²) = 50 Mpc. H = 3000/50 = 60 km/(s·Mpc). d_LM = 90−30 = 60 Mpc; v_LM = 60·60 = 3600 km/s.",
        [],"Odległość to długość odcinka między galaktykami, a nie dowolna współrzędna.","I.7, IV.10"),
      openTask("3.2","Zmiana skali odległości","W późniejszej epoce czynnik skali przestrzeni jest 1,2 raza większy niż obecnie. Oblicz wtedy odległości KL i LM w Mpc.",[
        num("d_KL",60,"Mpc",{"50":"Nie uwzględniono ekspansji.","41.667":"Podzielono przez czynnik skali zamiast przez niego pomnożyć."},0.1),
        num("d_LM",72,"Mpc",{"60":"To obecna odległość.","50":"Podzielono obecną odległość przez czynnik skali."},0.1)],2,
        "Każda względna odległość wzrasta w tym samym stosunku. d_KL = 1,2·50 = 60 Mpc, d_LM = 1,2·60 = 72 Mpc.",
        [],"W późniejszej epoce skala wszystkich odległości jest większa o ten sam czynnik.","I.19, IV.10"),
      openTask("3.3","Przesunięcie widma i prędkość źródła","Dla źródła N oblicz z oraz dokładną radialną prędkość oddalania w km/s. Użyj zależności λ_obs/λ_emit = √((1+β)/(1−β)), gdzie β = v/c. Prędkość zaokrąglij do całych km/s.",[
        num("z",0.01,"",{"1.01":"Podano stosunek długości fal, czyli 1+z, zamiast z.","0.009901":"Różnicę długości fal podzielono przez długość obserwowaną, zamiast emitowanej."},0.00002),
        num("v",2985,"km/s",{"3000":"Zastosowano przybliżenie v ≈ cz; zadanie wymaga dokładnego wzoru.","1492.5":"W dokładnym wzorze błędnie wprowadzono dodatkowy czynnik 1/2.","-2985":"Odwrócono znak: źródło oddala się od detektora."},1)],2,
        "z = (505−500)/500 = 0,01. Po podniesieniu równania Dopplera do kwadratu i wyznaczeniu β: v = c·(λ_obs²−λ_emit²)/(λ_obs²+λ_emit²) = 300000·(505²−500²)/(505²+500²) km/s ≈ 2985 km/s. Przybliżenie daje 3000 km/s, czyli około 0,5% więcej.",
        [],"Po obliczeniu z przekształć dokładny wzór Dopplera; pamiętaj, że β jest bezwymiarowe.","I.15, X.12, XII.1")
    ]
  }
});
```

:::rysunek g03
Dwa panele. Lewy: osie x [Mpc], y [Mpc] o tej samej skali, x od −10 do 110, y od −10 do 60, podziałki co 10 Mpc. Punkty K=(0,0), L=(30,40), M=(90,40). Połączyć K z L i L z M cienkimi liniami przerywanymi, oznaczyć d_KL oraz d_LM bez liczbowych długości. Wektor v_L względem K zaczepiony w L, skierowany równolegle do KL, np. od L do (39,52) w umownej skali wektorów, podpis 3000 km/s; wektora względnego M–L nie rysować. Prawy panel: dwa poziome osie długości fali λ [nm] od 490 do 515, podziałka co 5 nm; na górnym pasku pionowa linia przy 500 nm (w spoczynku), na dolnym przy 505 nm (obserwowana). Strzałka między liniami w prawo; nie podpisywać z ani prędkości wynikiem.
:::

# E. Kontrola

<!--
Rachunki kontrolne B i D. Rozmiary i stałe ciał modelowych przyjęto zgodnie z treścią. Obliczenia dotyczą wyłącznie materiałów B i D; dystraktory CKE policzono osobno w C.

B – Temat 1
1.1: G·20·30/2² = 1,0011·10^{−8} N; G·5·12/3² = 4,449333·10^{−10} N.
1.2: 0,40·(500000)²/(6,674·10^{−11}) = 1,49835·10^{21} kg. Błąd: 0,40·5 = 2 N (nie m/s²). Pytanie: 6/2 = 3 N/kg; 15/3 = 5 kg. Wykres: 1/2²=0,25; 1/3²=1/9; 1/4²=1/16. Wektory w odległościach 1,5 i 3 mają stosunek długości 4:1 = 0,8:0,2.
1.3: 2 km/s=2000 m/s; 2000·100=200000 m=200 km. Obwód 2π·4·10^{6} ≈ 25 133 km, a więc 200 km to tylko fragment.
1.4: ∛(4·10^{14}·80000²/(4π²)) = 4,0175·10^{7} m (zaokr. 4,02·10^{7} m). Ćwierć okresu odpowiada obrotowi o 90°.
1.5: 60·(9,81+2)=708,6 N; 60·9,81=588,6 N. Stała prędkość: a_y=0, N=mg.
1.6: −5−(−9)=4 kJ; W_g=−4 kJ, praca zewnętrzna +4 kJ. Przy spadku ΔE_p=−12 J, ΔE_k=+12 J. Wykres E_p/(GMm/R)=−1/(r/R): −1, −0,5, −0,25 dla 1, 2, 4.
1.7: E=600−800=−200 J. Nieujemna energia kinetyczna w nieskończoności wyklucza ucieczkę w tym przypadku.

B – Temat 2
2.1: √(10²−8²)=6 cm; 6/10=0,6. Dla a=12 i e=0,25: c=3 cm, 2c=6 cm. Rysunek: √(5²−4²)=3, r_P=5−3=2, r_A=5+3=8.
2.2: 5·sin30°=2,5 m/s; L=3·20·2,5=150 kg·m²/s; L/(2m)=150/6=25 m²/s; bez sinusa 300 kg·m²/s. Rozkład wektora (−2,0): projekcja na (3/5,4/5) wynosi −1,2; wektor radialny (−0,72;−0,96), pozostały (−1,28;0,96). Dla równych ΔM=0,2 rad pola równe, bo A_sektora=abΔM/2.
2.3: T_druga/T_pierwsza = √(M_pierwsza/M_druga)=√4=2. W tym samym T zachodzi a³ ∼ M.
2.4: E_k=−40−(−120)=80 J; √(2·80/4)=√40≈6,3246 m/s. Drugi punkt: E_k=−40−(−72)=32 J; √(2·32/4)=4 m/s. Na rysunku √(3²+4²)=5 dla obu punktów.

B – Temat 3
3.1: 2,5·10^{6}·3,086·10^{16}=7,715·10^{22} m. 1 pc ≈ 3,086·10^{16} m, 1 ly ≈ 9,46·10^{15} m, iloraz ≈ 3,26. Współrzędne drugiego panelu są dwukrotnością pierwszego. Wiek 13,8 mld lat jest przybliżeniem z modelu kosmologicznego, nie wynikiem rachunku 1/H_0.
3.2: H_0 = 75/(3,086·10^{19}) ≈ 2,43033·10^{−18} s^{−1}; 1/H_0 = 4,11467·10^{17} s; /31557600 ≈ 1,3039·10^{10} lat. Prosta ilustracyjna: 60·50=3000, 60·100=6000, 60·150=9000 km/s; 6100−6000=100 km/s.
3.3: 1,2·450=540 nm, z=1,2−1=0,2. √((1+0,6)/(1−0,6))=2; 300·2=600 nm. Wykres: 400·1,1=440, 480·1,1=528, 560·1,1=616 nm. Odstęp linii: Δλ_obs=1,1Δλ_emit, wzrost o 10%.

D – G01
1.1: 4000²/(4·10^{6})=4; GM=4·(4·10^{6})²=6,4·10^{13}; g(R)=6,4·10^{13}/(2·10^{6})²=16 m/s². Błędy g_A: 4000²/(2·10^{6})=8; GM/(8·10^{6})²=1 (obliczenie pola na B). Błędy g(R): skopiowane 4; 4·(4000/2000)=8. Najbliższe odstępy od poprawnych wyników: 3 i 8, większe niż 0,02 i 0,05.
1.2: 2π·4·10^{6}/4000=6283,1853 s ≈ 6283. Błędy: 4·10^{6}/4000=1000; 2π·2·10^{6}/4000=3141,593≈3142; 2π·8·10^{6}/4000=12566,371≈12566. Najmniejszy odstęp 3141 s > 1 s.
1.3: E_A=−6,4·10^{13}·50/(2·4·10^{6})=−4·10^{8} J; E_B=−2·10^{8} J. W=2·10^{8} J=200 MJ. Błędy: ΔE_p=GMm(1/r_A−1/r_B)=400 MJ; E_A−E_B=−200 MJ. Ucieczka z B: √(2·6,4·10^{13}/(8·10^{6}))=4000 m/s=4 km/s. Błędy: √(6,4·10^{13}/(8·10^{6}))/1000=2,828427; √(2·6,4·10^{13}/(4·10^{6}))/1000=5,656854. Odstępy co najmniej 200 MJ oraz 1,172 km/s > 0,5 i 0,02.

D – G02
2.1: c=10000·0,6=6000 km; r_P=10000−6000=4000 km, r_A=10000+6000=16000 km. Błędy r_P: c=6000; a=10000. Błędy r_A: 2a=20000; a=10000. Odstępy co najmniej 2000 i 4000 km > 1 km. b=√(10000²−6000²)=8000 km; najmniejsza odległość obu próbników od środka >1500 km. Rysunek zachowuje skalę.
2.2: 4·4000/16000=1 km/s. Błędy: 4·16000/4000=16; skopiowane 4; 4·4000/10000=1,6. Najbliższy odstęp 0,6 > 0,02. Spójność fizyczna danych elipsy: z v_P²=GM·r_A/(a·r_P) wynika GM=4·10^{13} m³/s². Przy takim GM: v_A²=GM·r_P/(a·r_A)=10^{6} m²/s², więc v_A=1 km/s. Ruch kołowy przy r=2,5·10^{6} m jest możliwy poza powierzchnią planety.
2.3: (10000/2500)^{3/2}=4^{3/2}=8. Błędy: 4, 4²=16, 1/8=0,125. Najmniejszy odstęp 4 > 0,02. Niezależna kontrola: T_kol=2π√((2,5·10^{6})³/(4·10^{13}))=1250π s; T_el=2π√((10^{7})³/(4·10^{13}))=10000π s; stosunek 8.

D – G03
3.1: √(30²+40²)=50 Mpc; 3000/50=60 km/(s·Mpc); 90−30=60 Mpc; 60·60=3600 km/s. Błędy H: 3000/30=100; 3000/40=75. Błędy v_LM: skopiowane 3000; 60·90=5400. Najmniejsze odstępy 15 i 600 > 0,1 i 1.
3.2: 1,2·50=60 Mpc, 1,2·60=72 Mpc. Błędy: skopiowane 50 i 60; 50/1,2≈41,667 i 60/1,2=50. Najmniejsze odstępy 10 i 12 > 0,1.
3.3: (505−500)/500=0,01. Błędy z: 505/500=1,01; 5/505≈0,0099009901. Najbliższy odstęp ≈0,00009901 > 0,00002. v=300000·(505²−500²)/(505²+500²)=300000·5025/505025≈2985,00074 km/s; zaokrąglenie 2985. Błędy: 300000·0,01=3000; 2985,00074/2≈1492,50037; −2985. Najmniejszy odstęp 15 > 1. Różnica przybliżenia (3000−2985)/2985≈0,005025=0,50%.

Kontrola zakresu: B obejmuje 7+4+3=14 jednostek pojęciowych; C zawiera 30 rekordów dla 12 wiązek; D zawiera 3 wiązki po 3 podzadania (łącznie 9). R01–R12 zrealizowano przez pytania początkowe, mechanizm przed formalizmem, spójną notację, rysunki, rozwiązania stopniowane, analizę błędów, samowyjaśnianie, pytania końcowe i powrót do dynamiki, energii i momentu pędu. R11 wymaga także rozłożenia powtórek w czasie w harmonogramie portalu; sam plik nie może tego wymusić. B nie zawiera rozwiązanych kopii zadań CKE: przykłady zmieniają cel operacji (np. masa z pola zamiast pola z masy, promień z okresu zamiast okresu z promienia, nieskrajny moment pędu, porównanie różnych mas centralnych, prognozowanie długości fali zamiast wyznaczania prędkości). Wzory ogólne wspólne z CKE są konieczne do wprowadzenia teorii. Testy techniczne: node --check na czterech wyodrębnionych blokach JavaScript – bez błędów składni. Test z zastępczymi funkcjami openTask i num oraz tablicą bundles – 30 rekordów coachingu z trzema wskazówkami w każdym, 3 wiązki, 9 podzadań, 15 pól num; wszystkie dystraktory poza bezwzględną tolerancją odpowiedniego pola. Porównanie 30 identyfikatorów z nagłówkami pliku źródłowego – zgodność 30/30, ta sama kolejność. Bloki ::: – 59 otwarć i 59 zamknięć; brak znaków indeksów dolnych Unicode. Nie uruchomiono kodu w portalu, ponieważ dostępne są tylko jego wzorce, a nie implementacja openTask, num ani mechanizm oceniania.
-->
