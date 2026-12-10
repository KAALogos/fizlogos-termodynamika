# Bryła sztywna – fizLOGOS

# A. Układ tematów

| Nr | Temat | Wiązki CKE |
| --- | --- | --- |
| 1 | Moment siły i równowaga | styczeń 2026 · 3 |
| 2 | Dynamika ruchu obrotowego | maj 2026 · 3; Informator · 4 |
| 3 | Toczenie bez poślizgu | czerwiec 2025 · 3; czerwiec 2026 · 4; grudzień 2024 · 3; maj 2025 · 2 |

- Kolejność: dotychczasowe 2 → 3 → 1; moment siły i równowaga przygotowują do dynamiki obrotowej, a toczenie wymaga jednoczesnego stosowania kinematyki, dynamiki i energii.
- Grudzień 2024 · 3 oraz maj 2025 · 2 przenoszę do toczenia, ponieważ oba zadania łączą ruch środka masy z obrotem poprzez warunek braku poślizgu.
- Maj 2026 · 3 i Informator · 4 pozostają w dynamice, gdyż dotyczą obrotu wokół nieruchomej osi i więzów nałożonych przez sznurki; ich podzadania statyczne stanowią powtórkę tematu 1.
- Czerwiec 2026 · 4 pozostaje w całości w toczeniu, mimo że podzadanie 4.4 ćwiczy sumowanie momentów bezwładności.

Zakres odniesienia: [podstawa programowa fizyki, ZR, ZPE](https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/fizyka), w brzmieniu po zmianie z 2024 r. (Dz.U. 2024 poz. 1019). Wymagania III.1–III.7 pokrywa teoria; III.8a–b dotyczy rzeczywistych doświadczeń, dla których podano propozycje, nie zaś deklarację ich przeprowadzenia.

# B. Wstępy do tematów

## Temat 1

### 1.1 Bryła sztywna i środek masy

:::pytanie
Czy środek masy metalowej obręczy musi leżeć w metalu?
Odpowiedź:
Nie. Przy symetrycznym rozkładzie masy leży w środku obręczy, gdzie może nie być materiału.
:::

Bryła sztywna to model ciała, w którym odległości między dowolnymi punktami nie zmieniają się. Ciało może się przesuwać, obracać lub wykonywać oba rodzaje ruchu naraz. Środek masy S jest punktem wyznaczonym przez rozkład masy. W jednorodnym polu grawitacyjnym wypadkową siłę ciężkości można przyłożyć w S.

Dla punktów o masach m_i i współrzędnych x_i, y_i:

x_S = Σ(m_{i}x_i)/Σm_i

y_S = Σ(m_{i}y_i)/Σm_i

Σ oznacza sumowanie po wszystkich częściach. W przypadku jednorodnych elementów o regularnych kształtach można użyć ich środków geometrycznych.

:::rysunek b-srodek-masy
Osie x i y w metrach, początek O=(0,0), x w prawo, y w górę. Trzy punkty połączone nieważkim sztywnym szkieletem: A=(0,0), m_A=2 kg; B=(3,0), m_B=1 kg; C=(0,3), m_C=3 kg. Zaznaczyć S=(0,5; 1,5), przerywane rzuty S na obie osie. Wektory ciężaru pionowo w dół od A, B, C w proporcjach 2:1:3. Osobno zaznaczyć wypadkowy ciężar w S, nie jako dodatkową siłę.
:::

**Przykład rozwiązany**

Trzy małe elementy o masach i położeniach jak na rysunku są połączone lekkim szkieletem.

1. Masa układu to 2 + 1 + 3 = 6 kg.
2. x_S = (2·0 + 1·3 + 3·0)/6 m = 0,5 m.
3. y_S = (2·0 + 1·0 + 3·3)/6 m = 1,5 m.

:::dlaczego Średnia ważona
Każda współrzędna jest ważona masą. Gdyby wszystkie części miały jednakowe masy, wystarczyłaby średnia arytmetyczna ich współrzędnych. Tutaj większa masa przy C przesuwa S w jego stronę.
:::

**Przykład częściowo rozwiązany**

Do punktu B dołączono dodatkowe 2 kg. W liczniku wzoru na x_S pojawia się teraz składnik 3·3.

:::pytanie
Uzupełnij mianownik i wyznacz x_S.
Odpowiedź:
Masa całkowita to 8 kg, x_S = 9/8 m = 1,125 m.
:::

:::pytanie
Czy środek masy jednorodnej kuli przesunie się względem kuli po jej obróceniu wokół środka?
Odpowiedź:
Nie. Rozkład masy względem środka pozostaje symetryczny.
:::

### 1.2 Moment siły i ramię

:::pytanie
Czy siła przyłożona do końca klucza płasko wzdłuż jego rękojeści może obrócić śrubę wokół jej osi?
Odpowiedź:
Nie, jeśli prosta działania siły przechodzi przez oś śruby. Siła ma wtedy zerowe ramię.
:::

Moment siły opisuje zdolność siły do zmiany ruchu obrotowego. W ruchu płaskim względem punktu O jego wartość zależy od siły F i ramienia d, czyli odległości O od prostej działania siły, mierzonej prostopadle.

|M| = Fd = Fr·sin α

r oznacza odległość punktu przyłożenia od O, α – kąt między wektorem od O do punktu przyłożenia i siłą. Jednostka momentu to N·m; nie zapisujemy jej jako J, mimo jednakowego wymiaru. Przyjmujemy dodatni moment przeciwny do ruchu wskazówek zegara w płaszczyźnie rysunku, ujemny – zgodny.

:::rysunek b-klucz
Osie x,y w m; O=(0,0), klucz od O do A=(0,4;0). W A siła F=25 N skierowana pod kątem 30° do dodatniej osi x ku górze; skala wektorów 1 cm=10 N. Przedłużyć prostą działania F w obie strony. Z O poprowadzić prostopadłą do tej prostej, stopa H=(0,1;−0,1732), odcinek OH=0,2 m. Zaznaczyć kąt 30° i dodatni łuk obrotu wokół O.
:::

**Przykład rozwiązany**

Siła działa na klucz jak na rysunku.

1. Ramię d = 0,4·sin 30° m = 0,2 m.
2. M = +25·0,2 N·m = +5 N·m, ponieważ siła dąży do obrotu przeciwnie do wskazówek zegara.

:::dlaczego Ramię siły
Odległość od osi do punktu przyłożenia jest ramieniem tylko wtedy, gdy siła działa prostopadle do tego odcinka. Składowa siły równoległa do rękojeści nie daje momentu względem O.
:::

**Analiza błędu**

Wynik 10 N·m otrzymany z iloczynu 25·0,4 zakłada prostopadłość siły i rękojeści, której w tym przykładzie nie ma.

:::pytanie
Jeśli kierunek siły zmieni się na prostopadły do rękojeści i skierowany w górę, jaki będzie moment?
Odpowiedź:
+25·0,4 = +10 N·m.
:::

:::pytanie
Siła 12 N działa pionowo w dół na punkt położony 0,5 m na lewo od osi. Określ znak i wartość momentu.
Odpowiedź:
+6 N·m. Siła działająca w dół po lewej stronie wywołuje obrót przeciwny do ruchu wskazówek zegara.
:::

### 1.3 Warunki równowagi i punkt odniesienia

:::pytanie
Dwie jednakowe siły o przeciwnych zwrotach działają na przeciwne końce kierownicy. Czy zerowa wypadkowa siła gwarantuje brak obrotu?
Odpowiedź:
Nie. Siły mogą tworzyć parę o niezerowym łącznym momencie.
:::

Bryła pozostająca w spoczynku spełnia dwa niezależne warunki:

ΣF_x = 0, ΣF_y = 0

ΣM_O = 0

Pierwszy warunek wyklucza przyspieszenie środka masy, drugi – przyspieszenie kątowe w rozpatrywanym ruchu płaskim. Same warunki nie oznaczają spoczynku bez informacji o prędkościach początkowych. W równowadze momenty można liczyć względem dowolnego punktu O; wygodny bywa punkt leżący na prostej działania nieznanej siły.

:::rysunek b-para
Widok z góry; osie x,y w m. Pręt od A=(−0,3;0) do B=(0,3;0), O=(0,0). F_A=10 N w dół rysunku od A, F_B=10 N w górę od B; jednakowa długość strzałek. Zaznaczyć ramiona 0,3 m, oba łuki momentów przeciwnie do zegara. W drugim panelu ta sama para sił i punkt O'=(−0,3;0), ramiona 0 i 0,6 m.
:::

**Przykład rozwiązany**

Na pręt działają siły z rysunku. Wypadkowa siła jest zerowa. Względem O oba momenty są dodatnie: M = 10·0,3 + 10·0,3 = 6 N·m. Względem O' pierwsza siła nie daje momentu, druga daje +10·0,6 = +6 N·m. Pręt nie jest w równowadze obrotowej.

:::dlaczego Wybór punktu odniesienia
Przesunięcie punktu odniesienia zmienia momenty pojedynczych sił. Jeśli wypadkowa siła jest zerowa, ich suma nie zależy od wyboru tego punktu. Nie wolno zmieniać punktu odniesienia w połowie jednego równania momentów.
:::

**Przykład częściowo rozwiązany**

W układzie pary sił z rysunku silnik wywiera dodatkowy moment M_s. Aby nie było przyspieszenia kątowego, 6 N·m + M_s = 0.

:::pytanie
Wyznacz M_s i określ jego zwrot.
Odpowiedź:
−6 N·m, zgodnie z ruchem wskazówek zegara.
:::

:::pytanie
Bryła spoczywa. Suma momentów jest zerowa, ale wypadkowa siła ma wartość 4 N. Czy pozostanie w spoczynku?
Odpowiedź:
Nie. Jej środek masy zacznie przyspieszać; warunek równowagi sił nie jest spełniony.
:::

## Temat 2

### 2.1 Kinematyka obrotu wokół stałej osi

:::pytanie
Dwa punkty sztywnej tarczy leżą w różnych odległościach od osi. Czy podczas obrotu zakreślają różne kąty w tym samym czasie?
Odpowiedź:
Nie. Kąt obrotu jest wspólny dla całej bryły, ale długości łuków są różne.
:::

Kąt obrotu φ wyrażamy w radianach: pełen obrót to 2π rad. Punkt oddalony od osi o r przebywa po okręgu łuk s = r·|Δφ|. Współrzędna prędkości kątowej ω ma znak zgodny z konwencją momentu. Średnia ω = Δφ/Δt, a w ruchu jednostajnym jest także chwilową prędkością kątową. Wartość prędkości stycznej punktu to v = |ω|r, a przyspieszenia dośrodkowego a_d = ω²r.

Przyspieszenie kątowe ε opisuje zmianę ω; średnio ε = Δω/Δt. Przy stałym ε: ω = ω_p + ε·Δt, Δφ = ω_p·Δt + ε·(Δt)²/2. Składowa styczna przyspieszenia ma wartość a_t = |ε|r; nie jest to całe przyspieszenie punktu. Jednostki: ω w rad/s, ε w rad/s².

:::rysunek b-tarcza
Osie x,y w m. O=(0,0), tarcza R=0,5 m; A=(0,2;0), B=(0,5;0). Łuk dodatniego obrotu przeciwnie do zegara. Przy obu punktach prędkości pionowo w górę, długości strzałek w proporcji 2:5. Przyspieszenia dośrodkowe w lewo do O; dla dodatniego ε przyspieszenia styczne w górę (w osobnym panelu). Trzeci panel: wykres ω(t), oś t [s] od 0 do 3, oś ω [rad/s] od 0 do 8; prosta od (0,2) do (3,8).
:::

**Przykład rozwiązany**

Silnik zwiększa ω tarczy z 2 do 8 rad/s w ciągu 3 s, ze stałym ε.

1. ε = (8 − 2)/3 rad/s² = 2 rad/s².
2. Δφ = 2·3 + 2·3²/2 = 15 rad, co odpowiada polu pod wykresem ω(t).
3. Na końcu dla punktu A: a_t = 2·0,2 = 0,4 m/s², a_d = 8²·0,2 = 12,8 m/s².

:::dlaczego Zmiana kierunku prędkości
Nawet przy ε = 0 punkt poza osią ma przyspieszenie dośrodkowe. Przyspieszenie kątowe opisuje zmianę prędkości kątowej, a nie zmianę kierunku wektora prędkości liniowej punktu.
:::

:::pytanie
Gdy tarcza obraca się dodatnio i hamuje ze stałym ε = −3 rad/s² przez 2 s od ω_p = 9 rad/s, jaka jest końcowa ω?
Odpowiedź:
ω = 9 − 3·2 = 3 rad/s. Obrót zachowuje dodatni zwrot.
:::

:::pytanie
Która wielkość jest wspólna dla wszystkich punktów sztywnego wentylatora: przyspieszenie kątowe czy przyspieszenie dośrodkowe?
Odpowiedź:
Przyspieszenie kątowe. Przyspieszenie dośrodkowe zależy od odległości od osi.
:::

### 2.2 Moment bezwładności

:::pytanie
Czy dwie bryły o tej samej masie mogą różnie reagować na taki sam moment siły?
Odpowiedź:
Tak. Reakcja zależy od rozkładu masy względem osi.
:::

Moment bezwładności I opisuje bezwładność obrotową względem określonej osi. Dla punktów materialnych I = Σm_{i}r_i², gdzie r_i to prostopadła odległość od osi. Jednostką jest kg·m². Dla brył rozciągłych stosuje się odpowiednie wzory geometryczne lub dane zadania. Momenty części można sumować wyłącznie względem tej samej osi. Wartość I nie zależy od aktualnej prędkości kątowej.

| Bryła jednorodna | Oś | Moment bezwładności |
| --- | --- | --- |
| Cienka obręcz | przez środek, prostopadła do płaszczyzny | mR² |
| Pełny walec | oś symetrii | mR²/2 |
| Cienki pręt | przez środek, prostopadła do pręta | ml²/12 |
| Pełna kula | przez środek | 2mR²/5 |

**Przykład rozwiązany**

Punktowy czujnik o masie 0,5 kg zamocowano na lekkim ramieniu 0,4 m od osi. I = 0,5·0,4² = 0,08 kg·m². Gdy odległość wzrasta trzykrotnie, I wzrasta dziewięciokrotnie, nie trzykrotnie: I = 0,72 kg·m².

**Przykład rozwiązany**

Moment bezwładności wirnika z zamocowaną osłoną względem wspólnej osi wynosi 0,48 kg·m², a po zdjęciu osłony 0,31 kg·m². Wkład osłony jest różnicą momentów mierzonych względem tej samej osi: 0,48 − 0,31 = 0,17 kg·m².

:::dlaczego Rozkład masy
Masa odległa od osi ma większy udział w momencie bezwładności, ponieważ jej wkład jest proporcjonalny do kwadratu odległości. Nie wystarczy znać masy całkowitej bryły.
:::

:::pytanie
Czujnik przesunięto z 0,4 m na 0,2 m. Uzupełnij I = 0,5·… kg·m².
Odpowiedź:
I = 0,5·0,2² = 0,02 kg·m².
:::

:::pytanie
Czy podany moment bezwładności pręta względem osi przez środek wolno bez przeliczenia użyć dla osi przez jego koniec?
Odpowiedź:
Nie. To inna oś, a więc inne odległości elementów masy od osi.
:::

### 2.3 Druga zasada dynamiki ruchu obrotowego

:::pytanie
Czy dodatnia prędkość kątowa oznacza, że wypadkowy moment sił jest dodatni?
Odpowiedź:
Nie. Obracająca się bryła może przyspieszać, hamować albo zachowywać stałą prędkość kątową.
:::

Dla bryły o stałym I, obracającej się wokół nieruchomej osi, zachodzi:

ΣM = Iε

Momenty liczymy względem tej osi, ze znakami. Równanie dotyczy składowych wzdłuż osi obrotu. Przy zerowym momencie ω jest stała. Jeżeli ε i ω mają przeciwne znaki, wartość prędkości kątowej maleje, dopóki nie zmieni się zwrot ruchu.

**Przykład rozwiązany**

Koło zamachowe o I = 0,6 kg·m² obraca się z ω = +12 rad/s. Hamulec wywiera stały moment −1,8 N·m, a inne momenty są pomijalne.

1. ε = −1,8/0,6 = −3 rad/s².
2. Czas zatrzymania: z 0 = 12 − 3·Δt otrzymujemy Δt = 4 s.

:::dlaczego Moment wypadkowy
Wypadkowy moment opisuje zmianę ruchu obrotowego, nie sam obrót. Tak samo jak w ruchu postępowym siła wypadkowa opisuje przyspieszenie, a nie prędkość.
:::

:::pytanie
Przy tym samym momencie hamującym i dwukrotnie większym I, ale tej samej początkowej ω, uzupełnij ε = −1,8/… i wyznacz czas hamowania.
Odpowiedź:
ε = −1,8/1,2 = −1,5 rad/s²; Δt = 8 s.
:::

:::pytanie
Wirnik obraca się ze stałą prędkością, a silnik wywiera niezerowy moment. Co wynika z tego o pozostałych momentach?
Odpowiedź:
Ich suma równoważy moment silnika.
:::

### 2.4 Nierozciągliwa nić i kołowroty

:::pytanie
Czy dwa sznurki nawinięte na współosiowe bębny o różnych promieniach muszą przesuwać się z taką samą szybkością?
Odpowiedź:
Nie. Wspólna jest prędkość kątowa bębnów, a szybkość sznurka zależy od promienia nawinięcia.
:::

Nieważka nierozciągliwa nić bez poślizgu względem bębna przesuwa się o tyle, ile wynosi odwinięty łuk. Dla każdego promienia R:

s = R·|Δφ|, v = R·|ω|, a = R·|ε|

Ostatnia zależność dotyczy wartości przyspieszenia wzdłuż nieruchomego prostego odcinka nici. Dla nici nawiniętych przeciwnie trzeba osobno ustalić zwrot ruchu każdej z nich. Siła naciągu działa wzdłuż nici, stycznie do bębna, a jej moment ma wartość TR. W przypadku masywnego obracającego się bloczka napięcia po obu stronach mogą się różnić, gdy obrót przyspiesza. To, że nić jest nieważka, nie oznacza równości napięć na jej odcinkach rozdzielonych masywnym bloczkiem.

Przy analizie układu rysuje się oddzielne schematy sił dla każdego ciała. Zasada dynamiki ruchu postępowego dotyczy ciał poruszających się liniowo, a zasada dynamiki obrotowej – bębna. Więzy kinematyczne łączą oba opisy. Siły reakcji idealnej osi nie dają momentu względem tej osi (pomijamy tarcie łożysk).

:::rysunek b-nawiniecie
Widok czołowy bębna O=(0,0), R=0,15 m, osie x,y w m. Nić opuszcza bęben w punkcie A=(0,15;0), dalej pionowo do B=(0,15;−0,5), bez ciężarka. Łuk dodatniego obrotu przeciwnie do zegara, dodatnia oś q nici w górę. Pokazać osobno położenie znacznika na nici przed i po przesunięciu q=0,3 m, bez zmiany kierunku nici. Zaznaczyć styk i promień OA prostopadły do nici.
:::

**Przykład rozwiązany**

Silnik laboratoryjny obraca bęben z rysunku o 2 rad w kierunku dodatnim. Znacznik na pionowym odcinku nici przesuwa się w górę o s = 0,15·2 = 0,3 m. Przy ustalonej ω = 4 rad/s szybkość nici wynosi 0,6 m/s.

:::dlaczego Więzy ruchu
Brak poślizgu wymusza jednakowe przesunięcie nici i odpowiadającego jej łuku. Nie wymusza natomiast równych szybkości nici na różnych promieniach.
:::

:::pytanie
Na bębnie o promieniu 0,25 m nawinięto nić. Bęben obrócono o 1,2 rad. Ile nici zostało nawinięte?
Odpowiedź:
0,25·1,2 = 0,3 m.
:::

:::pytanie
Czy przy nawijaniu nici na nieruchomy osiowo bęben bez poślizgu jej prosty odcinek może pozostać nieruchomy, gdy bęben obraca się i nić jest napięta?
Odpowiedź:
Nie. Prędkość nici musi odpowiadać prędkości powierzchni bębna w punkcie styku.
:::

### 2.5 Energia obrotowa i moment pędu

:::pytanie
Czy wirujące koło o nieruchomym środku masy ma energię kinetyczną?
Odpowiedź:
Tak. Jego elementy poruszają się względem osi.
:::

Energia kinetyczna obrotu bryły wokół stałej osi wynosi E_obr = Iω²/2. Moment pędu punktu materialnego względem O jest wektorem prostopadłym do płaszczyzny wektorów położenia i pędu; jego wartość L = rp·sin α, gdzie p = mv, a α jest kątem między r i p. Dla ruchu płaskiego składowa momentu pędu bryły względem osi obrotu L = Iω. Znak L jest zgodny ze znakiem ω, jednostka to kg·m²/s. Przy stałym momencie zewnętrznym ΔL = ΣM_zewn·Δt. Jeśli łączny zewnętrzny moment względem nieruchomej osi jest zerowy, L jest zachowany. W układzie, którego rozkład masy się zmienia, nie musi to oznaczać stałej ω.

**Przykład rozwiązany**

Koło o I = 0,5 kg·m² ma ω = −4 rad/s. E_obr = 0,5·16/2 = 4 J, L = −2 kg·m²/s. Stały zewnętrzny moment +1 N·m działający przez 1 s daje ΔL = +1 kg·m²/s i L_k = −1 kg·m²/s. Znak energii nie zależy od zwrotu obrotu, znak momentu pędu – tak.

:::dlaczego Zachowanie momentu pędu
Łyżwiarz przyciągający ręce do tułowia zmniejsza moment bezwładności. Jeśli zewnętrzny moment względem pionowej osi jest pomijalny, wzrasta szybkość obrotu, aby iloczyn Iω pozostał stały. Energia obrotowa może wzrosnąć wskutek pracy wewnętrznej.
:::

**Przykład częściowo rozwiązany**

Na obrotowym stołku osoba zmienia moment bezwładności układu z 3 na 2 kg·m². Początkowa ω = 2 rad/s, zewnętrzny moment zaniedbywalny.

:::pytanie
Uzupełnij 3·2 = 2·… . Wyznacz końcową ω.
Odpowiedź:
ω = 3 rad/s.
:::

:::pytanie
Punkt materialny porusza się po prostej przechodzącej przez O. Czy jego moment pędu względem O jest niezerowy, skoro ma pęd?
Odpowiedź:
Nie. Wektory położenia i pędu są równoległe lub przeciwnie zwrócone; ich iloczyn wektorowy jest zerowy.
:::

**Doświadczenie – III.8a**

Na stabilnym obrotowym stołku z asekuracją porównać liczbę obrotów w tym samym przedziale czasu przed przyciągnięciem i po przyciągnięciu rąk do tułowia. Hipoteza: zmniejszenie I zwiększa |ω|. Nie odpychać się od podłoża w trakcie obserwacji; uwzględnić tarcie łożyska. Alternatywa: obrotowa platforma z symetrycznie przesuwanymi ciężarkami i osłoną.

## Temat 3

### 3.1 Kinematyka toczenia bez poślizgu

:::pytanie
Czy obrót koła na podnośniku i toczenie koła po drodze to ten sam ruch względem podłoża?
Odpowiedź:
Nie. W drugim przypadku oprócz obrotu przemieszcza się także środek masy.
:::

W toczeniu po nieruchomym podłożu bez poślizgu punkt styku koła z podłożem ma chwilowo zerową prędkość względem podłoża. Dla okrągłej bryły o promieniu R, której środek geometryczny pokrywa się ze środkiem masy S, na prostej drodze:

s_S = R·|Δφ|, v_S = R·|ω|, |a_S| = R·|ε|

Pierwsza zależność dotyczy ruchu bez zmiany zwrotu; ostatnia – wartości przyspieszenia wzdłuż prostej. Przy zwrocie osi x w prawo i dodatnim obrocie przeciwnie do zegara mamy v_x = −Rω i a_x = −Rε. Prędkość dowolnego punktu P bryły względem podłoża jest sumą wektorową prędkości środka masy i prędkości punktu względem środka masy. Druga ma wartość |ω|r i kierunek styczny do okręgu o promieniu r = |SP|.

Przemieszczenie jest wektorem łączącym położenie początkowe z końcowym. Nie jest długością toru punktu. Przy toczeniu tor punktu na obwodzie nie jest okręgiem względem podłoża.

:::rysunek b-punkt-wewnetrzny
Pozioma droga y=0, osie x,y w m. Koło R=0,4 m, S=(0;0,4), P=(0;0,6), punkt styku C=(0;0). Zaznaczyć łuk obrotu zgodny z zegarem. W S strzałka v_S=2 m/s w prawo. W P dwie równoległe strzałki w prawo: v_S=2 m/s oraz v względem S=1 m/s; w oddzielnym panelu wypadkowa 3 m/s, skala 1 cm=1 m/s. W C przeciwne strzałki tej samej długości, bez wypadkowej.
:::

**Przykład rozwiązany**

Czujnik rejestruje szybkość środka toczącego się koła o R = 0,4 m równą 2 m/s oraz szybkość znacznika leżącego pionowo nad S równą 3 m/s. Oba wektory są skierowane w prawo. Wyznacz odległość znacznika od S. Różnica szybkości 3 − 2 = 1 m/s jest szybkością znacznika względem środka. Wartość ω wynosi 2/0,4 = 5 rad/s, więc szukana odległość r = 1/5 = 0,2 m. Czujnik znajduje się wewnątrz koła.

:::dlaczego Warunek braku poślizgu
W punkcie styku prędkość wynikająca z obrotu znosi prędkość środka. Nie oznacza to, że punkt styku nie ma przyspieszenia ani że pozostaje stale tym samym punktem bryły.
:::

**Analiza błędu**

Przypisanie wszystkim punktom bryły prędkości o wartości v_S pomija ruch względny wokół S. Z kolei przypisanie wszystkim punktom wartości |ω|R pomija różne odległości od osi i ruch postępowy.

:::pytanie
W innym pomiarze szybkość znacznika nad S wynosi 2,5 m/s, a szybkość S i R są takie same. Uzupełnij r = (2,5 − 2)/… m.
Odpowiedź:
r = 0,5/5 = 0,1 m.
:::

:::pytanie
Czy dwa punkty toczącego się koła o jednakowej odległości od S muszą mieć jednakowe szybkości względem podłoża?
Odpowiedź:
Nie. Ich prędkości względem S mają jednakowe wartości, ale mogą mieć różne kierunki i zwroty, więc ich sumy z prędkością S mogą mieć różne wartości.
:::

### 3.2 Siły i tarcie przy toczeniu

:::pytanie
Czy tarcie statyczne zawsze działa przeciwnie do prędkości środka masy koła?
Odpowiedź:
Nie. Przeciwdziała względnemu poślizgowi powierzchni styku, a nie samemu ruchowi środka masy.
:::

Tarcie statyczne dostosowuje wartość i zwrot do warunku braku poślizgu. Jego wartość spełnia 0 ≤ T ≤ μ_s N, gdzie μ_s jest współczynnikiem tarcia statycznego, N – wartością reakcji normalnej. Równość T = μ_s N dotyczy granicy poślizgu, nie każdego toczenia. Tarcie może być zerowe lub mieć niezerową wartość. Aby wyznaczyć jego zwrot, można rozważyć, w którą stronę powierzchnie próbowałyby się przesuwać względem siebie po usunięciu tarcia, albo przyjąć znak niewiadomej i sprawdzić wynik z równań dynamiki.

W ruchu płaskim bryły symetrycznej stosujemy jednocześnie ΣF_x = ma_x oraz ΣM_S = I_S ε względem osi przechodzącej przez S. Współrzędne a_x i ε łączy warunek toczenia. Na równi należy rozłożyć ciężar na składowe mg·sin β wzdłuż równi i mg·cos β prostopadłą do niej; na prostej równi bez innych sił normalnych N = mg·cos β. Siła tarcia może wytwarzać moment, choć nie wykonuje pracy w modelu idealnie sztywnego koła toczącego się bez poślizgu po nieruchomym podłożu: chwilowa prędkość punktu przyłożenia jest zerowa. Rzeczywiste opory toczenia i odkształcenia to inne zjawiska.

:::rysunek b-naped
Oś x poziomo w prawo, y w górę, podłoże y=0. Koło napędowe R=0,25 m, S=(0;0,25), C=(0;0). W S zaznaczyć łuk momentu napędowego zgodny z zegarem; bez strzałki siły napędowej. W C wektor tarcia w prawo i N do góry. W S ciężar w dół. W osobnym panelu bez tarcia, pokazać tendencję powierzchni koła w C do ruchu w lewo względem podłoża.
:::

**Przykład rozwiązany**

Silnik idealnego pojazdu napędza koło momentem zgodnym z ruchem wskazówek zegara. Koło bez tarcia obracałoby się w miejscu, a jego dolna powierzchnia przesuwałaby się w lewo względem drogi. Podłoże wywiera więc na koło tarcie w prawo. Siła ta rozpędza pojazd; jej moment względem S przeciwdziała momentowi napędowemu.

Dla N = 120 N i μ_s = 0,25 graniczne tarcie wynosi 0,25·120 = 30 N. Gdy wymagane tarcie wynosi 18 N, poślizg nie występuje. Gdy potrzebne byłoby 40 N, warunek braku poślizgu nie może być spełniony.

:::dlaczego Praca siły a moment
Moment siły może zmieniać energię obrotową względem S, a jednocześnie ta sama siła może zmieniać energię postępową. Przy idealnym toczeniu wkłady pracy tarcia do obu składowych bilansu znoszą się. Nie oznacza to, że moment tarcia jest zerowy.
:::

:::pytanie
Jeśli współczynnik tarcia statycznego w przykładzie spadnie do 0,1, uzupełnij T_max = …·120 N. Czy wymagane 18 N jest możliwe?
Odpowiedź:
T_max = 12 N. Nie, 18 N przekracza granicę tarcia statycznego.
:::

:::pytanie
Koło napędowe utraciło kontakt z drogą. Czy niezerowy moment silnika może zmienić jego ω, mimo że tarcie od drogi już nie działa?
Odpowiedź:
Tak. Moment silnika nadal działa na koło; brak tarcia nie wyklucza przyspieszenia kątowego.
:::

### 3.3 Energia ruchu bryły

:::pytanie
Dwa ciała mają jednakową masę i szybkość środka masy, ale jedno się obraca, a drugie nie. Czy mają jednakową energię kinetyczną?
Odpowiedź:
Nie. Obrót stanowi dodatkowy składnik energii kinetycznej.
:::

Energia kinetyczna bryły w ruchu płaskim jest sumą energii postępowej środka masy i energii obrotowej względem osi przez S:

E_k = mv_S²/2 + I_{S}ω²/2

Dla toczenia bez poślizgu wartości v_S i |ω| wiąże promień R. Energia potencjalna w jednorodnym polu grawitacyjnym zależy od wysokości środka masy: E_p = mgh, względem wybranego poziomu zerowego. Jeśli siły zewnętrzne inne niż ciężar nie wykonują pracy i brak strat mechanicznych, E_k + E_p jest stała. Jeżeli występuje napęd, trzeba uwzględnić przekazaną energię. Sama obecność tarcia statycznego nie jest dowodem strat energii.

**Przykład rozwiązany**

Wirujący element maszyny o masie 4 kg i I_S = 0,2 kg·m² jest przewożony na platformie. Środek masy ma szybkość 3 m/s, a element obraca się względem platformy z szybkością kątową 10 rad/s. Element nie toczy się po podłożu.

1. E_post = 4·3²/2 = 18 J.
2. E_obr = 0,2·10²/2 = 10 J.
3. E_k = 18 + 10 = 28 J.

:::dlaczego Niezależność składników energii
W ogólnym ruchu bryły szybkość postępowa nie wyznacza szybkości kątowej. Dopiero dodatkowy warunek, taki jak toczenie bez poślizgu, wiąże je ze sobą.
:::

**Przykład częściowo rozwiązany**

Ten sam element przemieszcza się z niezmienioną szybkością środka masy, ale jego szybkość kątowa maleje do 5 rad/s. Energia postępowa wciąż wynosi 18 J.

:::pytanie
Uzupełnij E_obr = 0,2·…/2 i wyznacz nową energię kinetyczną.
Odpowiedź:
E_obr = 0,2·5²/2 = 2,5 J, E_k = 20,5 J.
:::

:::pytanie
Pojazd z obracającymi się kołami jedzie po poziomej drodze. Czy z samego braku poślizgu wynika, że jego energia kinetyczna nie może rosnąć?
Odpowiedź:
Nie. Napęd może dostarczać energię mechaniczną, nawet gdy podłoże nie wykonuje pracy przez tarcie statyczne.
:::

### 3.4 Moment pędu toczącej się bryły

:::pytanie
Czy zmiana punktu odniesienia może zmienić moment pędu tego samego ciała?
Odpowiedź:
Tak. Moment pędu zależy od położenia względem wybranego punktu lub osi.
:::

Dla bryły w ruchu płaskim składowa momentu pędu względem osi przez S wynosi L_S = I_{S}ω. Względem nieruchomego punktu O należy dodatkowo uwzględnić moment pędu ruchu postępowego środka masy. Zasadę zachowania momentu pędu stosujemy względem określonej osi, gdy wypadkowy moment sił zewnętrznych względem tej osi jest zerowy. Dla osi przez środek masy analogiczny bilans obowiązuje w ruchu płaskim, także gdy S przyspiesza. Moment ciężaru względem S w jednorodnym polu jest zerowy. Moment innej siły należy ustalić na podstawie jej ramienia, nie na podstawie samego kierunku ruchu.

**Przykład rozwiązany**

Wózek przewozi swobodnie wirujące koło zamachowe o I_S = 0,4 kg·m² i ω = +6 rad/s. Łożysko idealne; pozioma siła rozpędzająca wózek działa na koło poprzez jego oś, nie dając momentu wokół osi koła. L_S = 0,4·6 = 2,4 kg·m²/s i pozostaje stałe, mimo przyspieszania wózka.

:::dlaczego Pęd i moment pędu
Wypadkowa siła może zmieniać pęd środka masy bez zmiany momentu pędu obrotu względem S. Warunki zachowania pędu i momentu pędu są różne.
:::

:::pytanie
Co zmieniłoby się w przykładzie, gdyby łożysko zaczęło wywierać niezerowy moment hamujący na koło?
Odpowiedź:
Moment pędu obrotu względem S przestałby być zachowany; jego zmiana zależałaby od momentu hamującego i czasu działania.
:::

**Powtórka przekrojowa**

:::pytanie
Czy można ocenić równowagę obrotową przedmiotu jedynie na podstawie wartości jego całkowitej energii kinetycznej?
Odpowiedź:
Nie. Równowaga obrotowa zależy od sumy momentów sił. Ta sama energia kinetyczna może występować przy różnych momentach i różnych przyspieszeniach.
:::

**Doświadczenie – III.8b**

Na poziomym stanowisku z nieruchomymi osiami porównać dwa wirniki o znanych różnych momentach bezwładności, napędzane tym samym stałym momentem. Zmierzyć zmianę ω w takim samym czasie (np. z nagrania znacznika). Hipoteza: wirnik o większym I ma mniejsze |ε|. Kontrolować moment napędowy, tarcie łożysk i początkową ω; użyć niewielkich prędkości i osłon. To badanie ruchu brył o różnych momentach bezwładności bez kopiowania doświadczenia egzaminacyjnego.

# C. Wskazówki do zadań CKE

Kolejność poniżej jest dokładnie kolejnością źródłowego pliku, a nie nową kolejnością tematów. Identyfikator `id` służy do jednoznacznego powiązania z istniejącymi podzadaniami. Cztery wymagane pola mają nazwy z wzoru; nie wymyślam indeksów `link` ani pól `probes`, których użytkownik nie zlecił i które mogłyby ujawniać odpowiedź.

```javascript
const brylaCoaching = {
  cke: [
    {
      id: "czerwiec 2025 · 3.1",
      plain: "Wyznacz wartość prędkości kątowej walca z informacji o jego obrocie w podanym czasie.",
      skill: "Przeliczam część obrotu na radiany i wyznaczam prędkość kątową.",
      hints: ["Ustal, o jaką część pełnego obrotu obrócił się walec.", "Pełny obrót odpowiada 2π rad. Przelicz podaną część obrotu na radiany.", "Podziel otrzymaną wartość kąta przez czas trwania obrotu w sekundach i porównaj z odpowiedziami."],
      explain: "Prędkość kątowa określa zmianę kąta w jednostce czasu. Przy stałej prędkości kątowej iloraz kąta i czasu daje jej wartość."
    },
    {
      id: "czerwiec 2025 · 3.2",
      plain: "Wyznacz odległość między początkowym i końcowym położeniem punktu A. Podziel ją przez promień walca i zapisz również wynik dokładny.",
      skill: "Wyznaczam wartość przemieszczenia punktu bryły z jego składowych.",
      hints: ["Porównaj położenia punktu A na obu rysunkach względem podłoża, a nie względem walca.", "Przy braku poślizgu przesunięcie środka jest równe długości przetoczonego łuku. Osobno wyznacz pionową zmianę położenia A.", "Składowe pozioma i pionowa są prostopadłe. Użyj twierdzenia Pitagorasa i podziel otrzymane wyrażenie przez R przed zaokrągleniem."],
      explain: "Przemieszczenie łączy początkowe i końcowe położenie punktu, niezależnie od kształtu toru. Toczenie bez poślizgu wiąże przesunięcie walca z kątem obrotu."
    },
    {
      id: "czerwiec 2025 · 3.3",
      plain: "Zapisz całkowitą energię kinetyczną walca w postaci wymaganej w poleceniu i odczytaj współczynnik k.",
      skill: "Łączę energię postępową i obrotową oraz upraszczam wyrażenie symboliczne.",
      hints: ["Walec jednocześnie się przemieszcza i obraca.", "Zapisz oba składniki energii. W składniku obrotowym podstaw podany moment bezwładności i zależność ω = v/R.", "Wyłącz mv² przed nawias. Współczynnik stojący przy tym iloczynie jest szukanym k."],
      explain: "Energia ruchu bryły jest sumą energii środka masy i obrotu względem niego. Przy braku poślizgu obie można wyrazić przez szybkość środka masy."
    },
    {
      id: "czerwiec 2026 · 4.1",
      plain: "Ustal, czy na poziomej drodze występuje tarcie statyczne i jaki mogłoby mieć zwrot.",
      skill: "Wnioskuję o sile tarcia z przyspieszenia i pozostałych sił.",
      hints: ["Sprawdź, czy szybkość środka masy na XY się zmienia.", "Rozpatrz siły działające wzdłuż poziomej drogi. Które mogą mieć składową poziomą?", "Zastosuj ΣF_x = ma_x dla odcinka XY i porównaj wniosek z odpowiedziami."],
      explain: "Tarcie statyczne nie ma z góry ustalonej wartości. Jego występowanie wynika z warunków ruchu i działania pozostałych sił."
    },
    {
      id: "czerwiec 2026 · 4.2",
      plain: "Ustal zwrot tarcia podczas wtaczania bryły na równię.",
      skill: "Wyznaczam zwrot tarcia na podstawie momentu potrzebnego do zmiany obrotu.",
      hints: ["Ustal zwrot obrotu i sprawdź, czy wartość prędkości kątowej rośnie, czy maleje.", "Rozważ momenty ciężaru, reakcji normalnej i tarcia względem środka O.", "Narysuj dwa możliwe zwroty tarcia w P_2. Wybierz ten, którego moment ma zwrot przeciwny do aktualnego obrotu."],
      explain: "Warunek toczenia wiąże zmiany szybkości postępowej ze zmianami szybkości kątowej. Zwrot wypadkowego momentu musi odpowiadać przyspieszeniu kątowemu, nie prędkości środka masy."
    },
    {
      id: "czerwiec 2026 · 4.3",
      plain: "Oceń oddzielnie moment ciężaru względem punktu styku i zachowanie momentu pędu względem środka masy.",
      skill: "Rozróżniam momenty względem różnych punktów i sprawdzam warunek zachowania momentu pędu.",
      hints: ["W każdym stwierdzeniu zaznacz osobno punkt odniesienia.", "Dla ciężaru wyznacz prostopadłą odległość P_2 od pionu przez O. Dla momentu pędu sprawdź, czy I i ω są stałe.", "Porównaj ramię ciężaru z zerem, a następnie użyj L_S = I_{S}ω i warunku ΣM_S = 0 dla zachowania momentu pędu."],
      explain: "Moment siły zależy od punktu odniesienia. Moment pędu obrotu jest zachowany tylko przy zerowym wypadkowym momencie zewnętrznym względem rozpatrywanej osi."
    },
    {
      id: "czerwiec 2026 · 4.4",
      plain: "Wyprowadź podany wzór na moment bezwładności całej bryły z danych dla jej części.",
      skill: "Sumuję momenty bezwładności części względem wspólnej osi.",
      hints: ["Policz, ile elementów każdego rodzaju tworzy bryłę.", "Sprawdź, czy oś przechodzi przez środki wszystkich elementów. Zastosuj odpowiednie podane wzory.", "Zapisz sumę wkładu obręczy i dwóch identycznych wkładów prętów. Podstaw masy i długości, a następnie wyłącz MR²."],
      explain: "Każdy element masy wnosi wkład do momentu bezwładności względem danej osi. Ponieważ wszystkie podane wzory dotyczą tej samej osi, ich wartości można dodawać."
    },
    {
      id: "czerwiec 2026 · 4.5",
      plain: "Wyznacz maksymalny przyrost wysokości środka masy bryły.",
      skill: "Stosuję zasadę zachowania energii do toczenia z uwzględnieniem całej masy i obrotu.",
      hints: ["Porównaj stan początkowy i chwilę osiągnięcia najwyższego położenia.", "Wyznacz masę całej bryły i uwzględnij oba składniki jej początkowej energii kinetycznej. Przy braku poślizgu ω = v_B/R co do wartości.", "Przyrównaj sumę energii początkowych do przyrostu energii potencjalnej całej bryły i wyznacz Δh_max. Użyj g z treści zadania."],
      explain: "W idealnym toczeniu po nieruchomej drodze tarcie statyczne nie wykonuje pracy. Przy zatrzymaniu znika zarówno energia ruchu postępowego, jak i obrotowego, a ich początkowa suma odpowiada przyrostowi energii potencjalnej."
    },
    {
      id: "styczeń 2026 · 3.1",
      plain: "Porównaj reakcje obu osi i wybierz poprawny związek między reakcjami a ciężarem płyty.",
      skill: "Stosuję oba warunki równowagi do porównania sił reakcji.",
      hints: ["Zaznacz środek masy płyty i zwroty wszystkich trzech sił.", "Porównaj odległości osi od środka masy; ciężar względem tego punktu nie daje momentu.", "Przyrównaj wartości przeciwnych momentów reakcji względem S i osobno zapisz sumę sił pionowych równą zeru."],
      explain: "Równowaga wymaga zerowej sumy sił i zerowej sumy momentów. Przy równych co do wartości przeciwnych momentach reakcja o mniejszym ramieniu ma większą wartość."
    },
    {
      id: "styczeń 2026 · 3.2",
      plain: "Wyznacz odległość klocka od środka masy samej płyty przy jednakowych reakcjach osi.",
      skill: "Rozwiązuję układ równań równowagi dla bryły z dodatkowym obciążeniem.",
      hints: ["Rozróżnij środek płyty S i środek odcinka między osiami.", "Z równowagi pionowych sił wyznacz wspólną wartość reakcji, uwzględniając oba ciężary.", "Oblicz odległości obu osi od S i zapisz sumę momentów względem S. Uwzględnij moment ciężaru klocka o ramieniu x i wyznacz x."],
      explain: "Jednakowe reakcje nie oznaczają jednakowych ramion względem środka samej płyty. Moment dodatkowego ciężaru równoważy różnicę momentów reakcji."
    },
    {
      id: "grudzień 2024 · 3.1",
      plain: "Oblicz wartości prędkości dwóch wskazanych punktów walca względem podłoża.",
      skill: "Składam wektor prędkości środka masy z prędkością punktu względem środka.",
      hints: ["Zaznacz prędkość środka masy oraz zwrot obrotu walca.", "W każdym punkcie narysuj prędkość względem środka, styczną do okręgu. Jej wartość wynika z warunku braku poślizgu.", "Dodaj wektory w A i w B osobno. Dla zgodnych zwrotów dodaj wartości, dla prostopadłych wektorów zastosuj twierdzenie Pitagorasa."],
      explain: "Prędkość punktu względem podłoża jest sumą wektorową dwóch ruchów. Jednakowe wartości prędkości składowych nie oznaczają jednakowej wartości wypadkowej w różnych punktach."
    },
    {
      id: "grudzień 2024 · 3.2",
      plain: "Wyprowadź zależność współrzędnej tarcia od F. Ustal jej znak, narysuj wektor i wpisz iloraz kontrolny.",
      skill: "Łączę równania dynamiki postępowej i obrotowej, wyznaczając znak siły tarcia.",
      hints: ["Przyjmij dodatnią współrzędną tarcia w prawo. Oddziel ruch środka masy od obrotu wokół S.", "Zapisz ma = F + T_x. Dla dodatniego zwrotu obrotu zgodnego z zegarem momenty F i T_x mają przeciwne znaki.", "Zapisz I_{S}ε = R(F − T_x) dla tej konwencji, podstaw I_S i ε = a/R. Wyeliminuj ma, rozwiąż równanie względem T_x i odczytaj zwrot ze znaku."],
      explain: "Siły przyłożone u góry i u dołu walca mogą mieć zgodne zwroty, lecz przeciwne momenty. Warunek toczenia łączy obie zasady dynamiki i pozwala ustalić zwrot tarcia bez zgadywania."
    },
    {
      id: "maj 2025 · 2.1",
      plain: "Porównaj rozkład masy, całkowitą energię kinetyczną i szybkości końcowe obu walców.",
      skill: "Rozróżniam całkowitą energię kinetyczną od jej podziału na ruch postępowy i obrotowy.",
      hints: ["Porównaj, w którym walcu więcej masy jest rozmieszczone dalej od osi.", "Sprawdź, czy oba walce tracą tę samą energię potencjalną oraz czy występują straty mechaniczne.", "Wyraź całkowitą energię kinetyczną przez m, v i współczynnik k. Przy tej samej energii porównaj wpływ k na v."],
      explain: "Równa utrata energii potencjalnej oznacza równy przyrost całkowitej energii kinetycznej w tych warunkach. Rozkład masy wpływa jednak na to, jaka część energii przypada na ruch postępowy."
    },
    {
      id: "maj 2025 · 2.2",
      plain: "Wyprowadź wzór na przyspieszenie wydrążonego walca i sprawdź go na danych kontrolnych.",
      skill: "Wyznaczam przyspieszenie toczącej się bryły na równi z równań dynamiki.",
      hints: ["Rozłóż ciężar wzdłuż równi i prostopadle do niej. Ustal zwrot tarcia potrzebny do rozpędzania obrotu.", "Zapisz ma = mg·sin β − T oraz I_{S}ε = TR, przyjmując dodatnie zwroty w dół równi i zgodnie z obrotem.", "Podstaw I_S = k_{2}mR² oraz ε = a/R. Wyeliminuj T i m, a potem wyznacz a i oblicz iloraz kontrolny."],
      explain: "Składowa ciężaru rozpędza środek masy, a moment tarcia rozpędza obrót. Przyspieszenia nie są niezależne, ponieważ walec nie ślizga się po równi."
    },
    {
      id: "maj 2026 · 3.1",
      plain: "Wyznacz zależność wartości siły ciągnącej linę od danych w stanie spoczynku.",
      skill: "Stosuję równowagę ciężarka i bloczka przy stycznym działaniu liny.",
      hints: ["Zapisz równowagę sił działających na wiszący ciężarek.", "Porównaj ramiona sił naciągu po obu stronach bloczka. Lina jest styczna.", "Zapisz równość wartości przeciwnych momentów względem osi bloczka i połącz ją z równowagą ciężarka."],
      explain: "Kąt liny względem poziomu nie zmienia ramienia siły stycznej do bloczka. W spoczynku oba przeciwne momenty się równoważą."
    },
    {
      id: "maj 2026 · 3.2",
      plain: "Wyprowadź wzór na zewnętrzną siłę F przy zadanym przyspieszeniu ciężarka. Następnie sprawdź wzór na podanych masach.",
      skill: "Rozróżniam siły naciągu i łączę ruch ciężarka z dynamiką masywnego bloczka.",
      hints: ["Rozpatrz osobno ciężarek i bloczek. Nie zakładaj jednakowego napięcia po obu stronach.", "Zapisz równanie m_{c}a = m_{c}g − F_n oraz I_{S}ε = R(F_n − F), wybierając zwrot obrotu odpowiadający opadaniu ciężarka.", "Podstaw a = g/2, ε = a/R i podany moment bezwładności. Wyznacz najpierw F_n, potem F; sprawdź znak i jednostkę."],
      explain: "Nierozciągliwa lina bez poślizgu wiąże przyspieszenie ciężarka z przyspieszeniem kątowym bloczka. Różnica napięć dostarcza wypadkowego momentu potrzebnego do jego rozpędzania."
    },
    {
      id: "Informator 4 · 4.1",
      plain: "Ustal kierunek ruchu ciężarka m_1 po odblokowaniu kołowrotu. Uzasadnij wybór, porównując tendencje do obrotu.",
      skill: "Wyznaczam kierunek ruszania układu z przeciwnych momentów napędzających.",
      hints: ["Zaznacz, że ciężarki usiłują obracać kołowrót w przeciwnych kierunkach.", "Rozważ hipotetyczny stan równowagi przed zwolnieniem: siły naciągu w tym stanie mają wartości ciężarów.", "Porównaj iloczyny m_{1}gR_1 i m_{2}gR_2 jako miary przeciwnych tendencji napędzających układ. Większy wskazuje kierunek ruszania; po ruszeniu napięcia nie są równe ciężarom."],
      explain: "O kierunku ruszania decyduje znak różnicy momentów napędzających cały układ, a nie sama różnica mas. Bezwładność kołowrotu i ciężarków wpływa na wartość przyspieszenia, lecz nie zmienia znaku tej różnicy."
    },
    {
      id: "Informator 4 · 4.2",
      plain: "Wyznacz przyspieszenie ciężarka m_1, uwzględniając oba walce i oba ciężarki.",
      skill: "Rozwiązuję układ równań ruchu dla kołowrotu o dwóch promieniach.",
      hints: ["Przyjmij dodatni zwrot obrotu zgodny z opadaniem ciężarka wskazanego w poprzednim podzadaniu.", "Zapisz osobno równania obu ciężarków i równanie momentów kołowrotu. Wyznacz jego I jako sumę momentów obu walców.", "Zastąp przyspieszenia liniowe przez εR_1 i εR_2, wyeliminuj oba napięcia, a po wyznaczeniu ε pomnóż je przez promień właściwy dla m_1."],
      explain: "Sztywno połączone walce mają jedno przyspieszenie kątowe, ale różne promienie przekładają je na różne przyspieszenia ciężarków. Energia i bezwładność poruszających się ciężarków wpływają na dynamikę całego układu."
    }
  ]
};
```

## Audyt treści źródłowej

Zakres: wszystkie 18 podzadań z `zadania_CKE_bryla.md`. Kody PP porównano z treścią wymagań szczegółowych ZR na ZPE (link w A); poniższe propozycje są klasyfikacją dydaktyczną portalu, a nie odtworzeniem oficjalnych przypisań CKE. Nie zmieniam treści poleceń CKE; poprawki dotyczą objaśnień, diagnostyki, pól kontrolnych i kryteriów. Nie sprawdzałem oryginalnych arkuszy ani kluczy, ponieważ podstawą audytu jest dostarczona transkrypcja z wynikami i opisami rysunków.

| Podzadanie | Audyt rozwiązania i objaśnień | PP – zmiany względem pliku |
| --- | --- | --- |
| czerwiec 2025 · 3.1 | Bez zmian; wartość 5π rad/s | Bez zmian |
| czerwiec 2025 · 3.2 | Wynik dokładny poprawny; pole 3.724 prawidłowe; zob. niżej | II.3, II.8, II.9, III.2 → I.5, II.2, II.3, II.8, II.9, III.2 |
| czerwiec 2025 · 3.3 | Bez zmian; k = 0,9 i wszystkie trzy wartości błędów uzasadnione | III.4, III.5 → III.2, III.4, III.5 |
| czerwiec 2026 · 4.1 | A; doprecyzowanie założeń poniżej | I.7, III.2, III.4 → I.7, II.13, II.17, III.2, III.4 |
| czerwiec 2026 · 4.2 | D, jeśli równia wznosi się w prawo jak w opisie; poprawne rozumowanie | I.7, III.2, III.4 → I.7, II.17, III.2, III.3, III.4 |
| czerwiec 2026 · 4.3 | F, F; poprawne, doprecyzować wartość momentu pędu | Bez zmian |
| czerwiec 2026 · 4.4 | Poprawny wzór i kryteria | Bez zmian |
| czerwiec 2026 · 4.5 | Wynik 0,167 m poprawny; błędna diagnostyka 0,133 m; zob. niżej | I.7, II.20, III.5 → I.7, II.20, III.2, III.5 |
| styczeń 2026 · 3.1 | A, 1 poprawne | Bez zmian (III.1 można dodać, jeżeli ocenia się wyznaczanie środka masy) |
| styczeń 2026 · 3.2 | Wynik 1,75 m poprawny; błąd zapisu ramienia | Bez zmian (analogicznie III.1 fakultatywnie) |
| grudzień 2024 · 3.1 | 5 i 3,54 m/s poprawne; doprecyzowanie wektora i zaokrąglenia | I.5, I.7, II.1, III.2 → I.5, I.7, II.1, II.7, II.9, III.2 |
| grudzień 2024 · 3.2 | T_x/F = 1/3 poprawne; zob. diagnostyka | II.13, II.17, III.2, III.4 → I.6, II.13, II.17, III.2, III.3, III.4 |
| maj 2025 · 2.1 | P, P, F poprawne | Bez zmian |
| maj 2025 · 2.2 | Wzór i pole kontrolne poprawne; doprecyzować wskazówkę | II.12, II.13, II.23, III.2, III.4, II.20, III.5 → I.5, II.13, II.17, II.23, III.2, III.3, III.4 (II.20, III.5 dodatkowo dla rozwiązania energetycznego) |
| maj 2026 · 3.1 | A poprawne; doprecyzowanie równowagi ciężarka | Bez zmian |
| maj 2026 · 3.2 | Wzór i pole 4,905 N poprawne; warunek fizyczny poniżej | II.12, II.13, III.2, III.4, II.20, III.5 → II.13, III.2, III.3, III.4 (II.20, III.5 dodatkowo dla rozwiązania energetycznego) |
| Informator 4 · 4.1 | B poprawne, uzasadnienie niepoprawne dla chwili po zwolnieniu | III.2, III.3 → III.2, III.3, III.4 (oraz II.13 przy uzasadnieniu dynamicznym) |
| Informator 4 · 4.2 | 0,12 m/s² poprawne; poprawić wartość błędu i uzasadnienie | II.9, II.11, III.3, III.4 → II.9, II.11, II.13, III.2, III.3, III.4 |

### Poprawki stare → nowe

**Czerwiec 2025 · 3.2**

- Błąd 2: „Dodaj przesunięcie poziome πR” → „Uwzględnij poziomą składową πR; obie prostopadłe składowe złóż wektorowo”. Stary tekst może sugerować dodawanie długości, które jest osobnym błędem 5,142.
- Rozwiązanie: „Punkt A przeszedł z góry na dół” → „Punkt A zmienił położenie pionowe z +2R na 0 względem podłoża, a jego współrzędna pozioma zmieniła się o πR. Długość wektora przemieszczenia wynosi R·√(4 + π²)”. Pole kontrolne akceptuje przybliżenie, ale kryterium odpowiedzi CKE pozostaje dokładny wynik niewymierny.

**Czerwiec 2026 · 4.1–4.3**

- 4.1: „żadna siła pozioma, także tarcie, nie działa” → „W tym modelu bez napędu i innych oporów jedyną możliwą siłą poziomą jest tarcie; zerowe przyspieszenie oznacza, że jego wartość jest zerowa”. Zerowa wypadkowa w ogólności nie oznacza braku wszystkich sił.
- 4.2: „w prawo” → „w górę równi (w prawo na rysunku opisanym w pliku)”; jawnie założyć, że reakcja normalna przechodzi przez O.
- 4.3: „moment pędu Iω względem O też maleje” → „wartość momentu pędu |Iω| względem osi przez O maleje”; przy ujemnym ω współrzędna momentu pędu rośnie ku zeru.

**Czerwiec 2026 · 4.5**

- Błąd 0,133 m z objaśnieniem „Przyjęto masę bryły M” → 0,233 m: „Użyto M zamiast 2M zarówno w energii postępowej, jak i potencjalnej, pozostawiając podany I. Masa całej bryły wynosi 2M”. Rachunek błędnego modelu: (1/2 + 2/3)·v²/g = 0,23333 m. Wartość 0,133 m nie wynika z opisanej pojedynczej pomyłki. Można zachować 0,133 jedynie z innym, wyraźnie zdefiniowanym modelem błędu (np. dwukrotnie zaniżona energia obrotowa: 0,1 + 0,0333).
- Błąd 0,2 m: ogólne „Sprawdź energię obrotową” → „Taki wynik otrzymuje się m.in. dla I = m_{B}R², czyli momentu bezwładności cienkiej obręczy o masie całej bryły. Tutaj I = 4MR²/3, a m_B = 2M”.
- Kryteria samooceny: dopisać „Przyrównałem początkową energię kinetyczną do m_{B}gΔh_max, ponieważ w najwyższym położeniu bryła chwilowo nie porusza się ani nie obraca”.

**Styczeń 2026 · 3.2**

- „|SO_2| = 4,5 m − 3 m = 1,5 m” → „|SO_2| = (2 + 4) m − 4,5 m = 1,5 m”. Dotychczasowy zapis przypadkiem daje prawidłową liczbę, lecz odejmuje długość odcinka O_2B od współrzędnej S, zamiast odjąć współrzędne punktów względem A.
- Błąd 3,25 m: „Sprawdź ramiona sił” → **7 m**: „Dodano wartości ramion obu reakcji zamiast uwzględnić przeciwne znaki momentów”. Rachunek tego błędu: 0,7·(2,5 + 1,5)/0,4 = 7 m. Dotychczasowa wartość 3,25 m nie odpowiada jasno zdefiniowanemu błędowi.

**Grudzień 2024 · 3.1–3.2**

- 3.1: „prędkość obrotowa jest pionowa” → „w punkcie B po prawej stronie prędkość względem S jest pionowo w dół; v_B = √(2,5² + 2,5²) m/s = 2,5√2 m/s ≈ 3,54 m/s”.
- 3.2 błąd 0,5: „Sprawdź moment siły F względem osi: siła działa na górze walca, jej ramię to R” → „Sprawdź moment bezwładności i oba momenty. Wynik 1/2 otrzymuje się np. przy błędnym I = mR²/3 zamiast mR²/2”.
- Błąd −1/3: zachować, ale doprecyzować, że pole wymaga współrzędnej względem osi x, a nie wartości ze znakiem odnoszącym się do dowolnej przyjętej konwencji.

**Maj 2025 · 2.2**

- „siła ciężkości i reakcja przechodzą przez oś lub punkt styku prostopadle do równi” → „Prosta działania ciężaru przechodzi przez środek masy, a prosta działania reakcji normalnej przez punkt styku i środek walca. Obie mają zerowy moment względem osi symetrii; niezerowy moment daje tarcie”.
- Błąd 0,444: „czyli udział tarcia” → „To stosunek T/(mg·sin β), nie a/(g·sin β)”.

**Maj 2026 · 3.1–3.2**

- 3.1: dopisać „Napięcie po stronie nieruchomego ciężarka ma wartość m_{c}g, z jego równowagi sił; napięcie po drugiej stronie to F”.
- 3.2: „F = g(m_c − m_w/2)/2” → pozostawić wzór i dodać warunek napiętej liny F > 0, czyli m_w < 2m_c (przy równości graniczny model F = 0, bez gwarancji napięcia). Większe m_w wymagałoby ujemnej wartości siły ciągnącej, co jest niezgodne z przyjętym modelem. Dla podanych mas warunek jest spełniony.

**Informator 4 · 4.1–4.2**

- 4.1: „W chwili startu momenty sił naciągu są równe m_{1}gR_1 i m_{2}gR_2” → „W stanie zablokowanym napięcia są równe ciężarom. Po zwolnieniu porównujemy uogólnione momenty napędzające m_{1}gR_1 i m_{2}gR_2 dla całego układu, nie rzeczywiste momenty napięć na rozpędzającym się kołowrocie. Ich różnica ma znak taki sam jak ε, bo mianownik I + m_{1}R_1² + m_{2}R_2² jest dodatni. Większy moment napędzający pochodzi od ciężarka m_2, więc m_1 się wznosi”. Można też rozumować przez sprzeczność: gdyby ciężarek m_1 opadał z przyspieszeniem, jego napięcie byłoby mniejsze od m_{1}g, a napięcie po stronie wznoszącego się m_2 większe od m_{2}g, co dawałoby moment w kierunku przeciwnym do założonego przyspieszenia.
- 4.2: błąd 0,065 → 0,069 m/s², gdy błędnie przyjęto oba momenty walców jako MR² zamiast MR²/2; rachunek w E.
- 4.2: „do I dodaj m_{1}R_1² i m_{2}R_2²” → „Do mianownika równania ε (efektywnej bezwładności całego układu) dodaj wkłady m_{1}R_1² i m_{2}R_2². Sam moment bezwładności kołowrotu I nie obejmuje ciężarków poruszających się postępowo”.

### Pola kontrolne dla zadań symbolicznych

| Podzadanie | Dane kontrolne | Werdykt | Wartość i warunek zaliczenia |
| --- | --- | --- | --- |
| grudzień 2024 · 3.2 | T_x/F przy F > 0 | Bardzo dobre; bez dodatkowej arbitralnej wartości F, sprawdza też znak | 1/3 ≈ 0,333333; wymagane również wyprowadzenie i rysunek wektora w C w prawo |
| maj 2025 · 2.2 | k_2 = 0,8; a/(g·sin β), 0° < β < 90° | Dobre; k_2 mieści się między 1/2 dla pełnego walca a 1 dla granicznej cienkiej obręczy; odpowiednie tarcie musi być dostępne | 5/9 ≈ 0,555556; konieczny także wzór a = g·sin β/(1 + k_2) |
| maj 2026 · 3.2 | m_c = m_w = 2 kg, g = 9,81 m/s² | Dobre fizycznie; równe masy mogą jednak maskować ich zamianę w błędnym wzorze | 4,905 N; konieczny wzór F = g(2m_c − m_w)/4. Opcjonalny dodatkowy test: m_c = 3 kg, m_w = 2 kg → 9,81 N |

Dla ilorazów kontrolnych proponuję tolerancję bezwzględną 0,001, dla siły 0,01 N, z akceptacją przecinka i kropki dziesiętnej. Dla 3.2 z czerwca 2025, jeżeli pole wymaga zaokrąglenia do trzech miejsc, stosować tolerancję 0,001; jeżeli dopuszcza dwa miejsca, akceptować także 3,72. Dla Informatora 4.2 akceptować 0,12 m/s² i dokładniejsze przybliżenia (tolerancja 0,005 m/s²). Pola liczbowe sprawdzają wynik podstawienia, nie równoważność symboliczną ani poprawność rozumowania. Kryteria samooceny i rozwiązanie pisemne pozostają konieczne.

# D. Wiązki fizLOGOS

Obiekty mają jawne identyfikatory, `fields` z jednostkami i wartościami oczekiwanymi oraz `alternatives` odpowiadające mapie błędnych wartości z funkcji `probe` we wzorze. Liczby w JavaScript zapisano z kropką. W pliku źródłowym nie ma rzeczywistego schematu obiektu wiązki, więc nazwy kluczy `intro`, `tasks`, `fields`, `solution`, `hint`, `pp` i `figure` są proponowanym kontraktem do mapowania przez integratora, nie deklaracją zgodności z istniejącym kodem portalu. Rysunki są w łańcuchach wielowierszowych w formacie bloków Markdown.

```javascript
const brylaOwn = [
  {
    id: "B01",
    theme: 1,
    title: "Równowaga wysięgnika",
    intro: "Poziomy jednorodny wysięgnik AB o długości 4 m i ciężarze 200 N jest przegubowo zamocowany do ściany w A. Pionowa lina przy końcu B podtrzymuje wysięgnik. Na wysięgniku zawieszono punktowe obciążenie o ciężarze 300 N w odległości 1 m od A. Układ jest nieruchomy, przegub idealny, a wszystkie siły działają w jednej płaszczyźnie. Przyjmij oś x w prawo, y w górę.",
    transfer: "W zadaniu CKE wyznacza się reakcje osi i położenie dodatkowego ciężaru, a w tej wiązce napięcie liny i reakcję przegubu przy zadanych położeniach ciężarów.",
    figure: `:::rysunek b01-wysiegnik
Osie x,y w m. Ściana x=0, przegub A=(0,0), poziomy pręt do B=(4,0). Środek S=(2,0), obciążenie K=(1,0). W S pionowo w dół Q=200 N; w K pionowo w dół Q_K=300 N; w B pionowo w górę T. W A wektory nieznanych składowych reakcji H_x i H_y, przyjęte w prawo i w górę. Podać odcinki 1 m, 2 m, 4 m od A. Strzałki nieznanych sił schematyczne. Wariant do B01.3: zaznaczyć nowe K'=(3,0) linią przerywaną.
:::`,
    tasks: [
      {
        id: "B01.1", title: "Moment ciężarów",
        prompt: "Oblicz wartość sumy momentów obu sił ciężkości względem A.",
        fields: [{label:"Wartość momentu",unit:"N·m",expected:700,alternatives:{400:"Uwzględniono tylko ciężar wysięgnika.",300:"Uwzględniono tylko ciężar obciążenia.",100:"Momenty obu ciężarów mają ten sam zwrot; nie odejmuj ich wartości."}}],
        solution: "Ciężar pręta działa w jego środku, 2 m od A. Oba ciężary dają momenty zgodne z zegarem. M = −200·2 − 300·1 = −700 N·m; wartość 700 N·m.",
        hint: "Środek jednorodnego pręta leży w połowie długości. Ustal ramiona i zwroty momentów.",
        pp: ["III.1","III.3"]
      },
      {
        id: "B01.2", title: "Napięcie liny i reakcja przegubu",
        prompt: "Oblicz napięcie pionowej liny T i pionową współrzędną reakcji przegubu H_y.",
        fields: [
          {label:"T",unit:"N",expected:175,alternatives:{350:"Ramię napięcia względem A wynosi 4 m, a nie 2 m.",100:"W równaniu momentów pominięto dodatkowy ciężar.",500:"500 N to suma ciężarów, a nie napięcie liny."}},
          {label:"H_y",unit:"N",expected:325,alternatives:{500:"Lina także podtrzymuje wysięgnik.",175:"Reakcja przegubu nie musi być równa napięciu liny."}}
        ],
        solution: "Momenty względem A: 4T − 700 = 0, więc T = 175 N. Równowaga pionowa: H_y + T − 200 − 300 = 0, więc H_y = 325 N. Równowaga pozioma daje H_x = 0.",
        hint: "Najpierw wybierz A jako punkt odniesienia, potem wykorzystaj równowagę sił pionowych.",
        pp: ["II.13","III.3"]
      },
      {
        id: "B01.3", title: "Zmiana położenia obciążenia",
        prompt: "Obciążenie przesunięto do punktu położonego 3 m od A. Oblicz nowe napięcie liny i pionową reakcję przegubu.",
        fields: [
          {label:"T",unit:"N",expected:325,alternatives:{175:"To napięcie przed przesunięciem ciężaru.",225:"Pominięto moment ciężaru samego wysięgnika."}},
          {label:"H_y",unit:"N",expected:175,alternatives:{325:"To poprzednia reakcja; przelicz równowagę sił.",500:"Od sumy ciężarów odejmij nowe napięcie liny."}}
        ],
        solution: "4T = 200·2 + 300·3 = 1300 N·m, więc T = 325 N. H_y = 500 − 325 = 175 N. Reakcja w A maleje, ponieważ większą część obciążenia przejmuje lina.",
        hint: "Które ramię uległo zmianie? Ponownie zapisz oba warunki równowagi.",
        pp: ["II.13","III.3"]
      }
    ]
  },
  {
    id: "B02",
    theme: 2,
    title: "Bęben podnośnika",
    intro: "Silnik podnośnika działa na bęben o promieniu R = 0,2 m i momencie bezwładności I = 0,16 kg·m². Na bębnie nawinięta jest nieważka nierozciągliwa lina bez poślizgu, podnosząca ładunek o masie 4 kg. Oś bębna jest nieruchoma, opory ruchu pomijamy. Przyjmij g = 9,81 m/s². Dodatni zwrot obrotu odpowiada nawijaniu liny i podnoszeniu ładunku.",
    transfer: "Podobnie jak w zadaniach CKE z bloczkiem i kołowrotem, ruch liniowy ładunku jest związany z obrotem bębna, lecz moment napędzający pochodzi od silnika i jest zadany niezależnie od napięcia liny.",
    figure: `:::rysunek b02-podnosnik
Widok w płaszczyźnie xy, x w prawo, y w górę, skala geometryczna w m. Bęben ze środkiem O=(0,0), promień 0,2 m; lina wychodzi stycznie z prawej strony w A=(0,2;0) i biegnie pionowo do K=(0,2;−0,6). Ładunek jako prostokąt o środku K, szerokość 0,16 m, wysokość 0,12 m. W ładunku T do góry, mg w dół; na bębnie od A siła T pionowo w dół, łuk M_s przeciwnie do zegara; obok ładunku dodatnia oś q w górę. Strzałki sił schematyczne.
:::`,
    tasks: [
      {
        id:"B02.1",title:"Moment utrzymujący ładunek",
        prompt:"Oblicz moment silnika potrzebny do utrzymania nieruchomego ładunku.",
        fields:[{label:"M_s",unit:"N·m",expected:7.848,alternatives:{39.24:"To wartość ciężaru w niutonach. Pomnóż ją przez ramię.",15.696:"Użyto średnicy zamiast promienia.",0:"Ładunek wywiera moment na bęben również w spoczynku."}}],
        solution:"Ładunek nie przyspiesza, więc T = 4·9,81 = 39,24 N. Równowaga momentów: M_s = TR = 39,24·0,2 = 7,848 N·m.",
        hint:"Oddziel równowagę ładunku od równowagi momentów bębna.",
        pp:["II.13","III.3"]
      },
      {
        id:"B02.2",title:"Przyspieszenie ładunku",
        prompt:"Silnik zwiększa moment do 11,048 N·m. Oblicz przyspieszenie ładunku i wartość przyspieszenia kątowego bębna.",
        fields:[
          {label:"a",unit:"m/s²",expected:2,alternatives:{4:"Pominięto bezwładność obrotową bębna lub zmianę napięcia liny.",10:"To przyspieszenie kątowe, a nie liniowe.",0:"Moment silnika przekracza moment utrzymujący ładunek."}},
          {label:"ε",unit:"rad/s²",expected:10,alternatives:{2:"To przyspieszenie liniowe ładunku.",20:"Pominięto bezwładność postępową ładunku."}}
        ],
        solution:"Ładunek: T − mg = ma. Bęben: M_s − TR = Iε; a = εR. Po podstawieniu: M_s − mgR = (I + mR²)ε. ε = (11,048 − 7,848)/(0,16 + 4·0,2²) = 3,2/0,32 = 10 rad/s². a = 0,2·10 = 2 m/s² w górę.",
        hint:"Zapisz dwa równania dynamiki i połącz przyspieszenia warunkiem braku poślizgu liny.",
        pp:["II.13","III.2","III.3","III.4"]
      },
      {
        id:"B02.3",title:"Napięcie liny podczas podnoszenia",
        prompt:"Oblicz napięcie liny podczas ruchu opisanego w B02.2.",
        fields:[{label:"T",unit:"N",expected:47.24,alternatives:{39.24:"To napięcie w spoczynku. Ładunek przyspiesza w górę.",31.24:"Przyspieszenie skierowano w dół zamiast w górę.",55.24:"To iloraz momentu silnika i promienia; pomija moment potrzebny do rozpędzania bębna."}}],
        solution:"T = m(g + a) = 4·(9,81 + 2) = 47,24 N. Kontrola: M_s − TR = 11,048 − 47,24·0,2 = 1,6 N·m = Iε.",
        hint:"Wróć do równania ruchu ładunku i sprawdź zwrot jego przyspieszenia.",
        pp:["II.13","III.4"]
      }
    ]
  },
  {
    id:"B03",
    theme:3,
    title:"Toczenie kuli po pochylni",
    intro:"Na stanowisku transportowym pełna jednorodna kula modelowa o masie 5 kg i promieniu 0,2 m toczy się bez poślizgu w dół prostej pochylni. Moment bezwładności względem osi przez środek wynosi I_S = 2mR²/5. Kula startuje ze spoczynku, a sin β = 2,8/9,81, gdzie β oznacza kąt nachylenia pochylni. Przyjmij g = 9,81 m/s². Podłoże jest nieruchome, opory poza tarciem statycznym pomijamy. Tarcie jest wystarczające do zachowania warunku braku poślizgu.",
    transfer:"Wiązki CKE obejmują kinematykę punktów, energię i dynamikę toczenia walców oraz bryły złożonej; tu te zależności łączą się dla pełnej kuli i pozwalają wyznaczyć tarcie, przyspieszenie oraz energię w kolejnych stanach.",
    figure:`:::rysunek b03-pochylnia
Współrzędne lokalne (x,y) w m: x w dół pochylni w prawo, y prostopadle od pochylni; linia drogi y=0 od x=0 do x=4. Kula R=0,2 m: S=(1;0,2), P=(1;0). Poziom globalny zaznaczyć linią tworzącą z osią x kąt β=arcsin(2,8/9,81)≈16,6°. W S wektor mg skierowany pionowo w dół w układzie globalnym, składowe mg·sin β wzdłuż +x oraz mg·cos β wzdłuż −y. W P reakcja N wzdłuż +y i nieznany T z przyjętym zwrotem −x; łuk dodatniego obrotu zgodny z zegarem. Do B03.2 w osobnym panelu zaznaczyć znacznik U=(1;0,3) na odcinku od S prostopadle od pochylni; |SU|=0,1 m. Do B03.3 zaznaczyć start x=0 oraz drugie położenie S=(4;0,2), odległość 4 m po pochylni. Strzałki schematyczne, nie zdradzające wartości.
:::`,
    tasks:[
      {
        id:"B03.1",title:"Przyspieszenie i tarcie",
        prompt:"Oblicz wartość przyspieszenia środka masy i wartość tarcia statycznego. Podaj zwrot tarcia w uzasadnieniu.",
        fields:[
          {label:"a",unit:"m/s²",expected:2,alternatives:{2.8:"To przyspieszenie bez uwzględnienia tarcia i obrotu.",0.8:"To wartość T/m, nie przyspieszenia środka masy.",3.92:"Sprawdź, czy przez 1 + 2/5 należy mnożyć, czy dzielić."}},
          {label:"T",unit:"N",expected:4,alternatives:{14:"To składowa ciężaru wzdłuż pochylni.",10:"To wartość wypadkowej siły ma, a nie tarcia."}}
        ],
        solution:"Dodatni zwrot postępowy w dół, obrotowy zgodnie z zegarem. ma = mg·sin β − T; I_{S}ε = TR; ε = a/R. Zatem T = 2ma/5, a = g·sin β/(1 + 2/5) = 2,8/1,4 = 2 m/s². T = 2·5·2/5 = 4 N w górę pochylni.",
        hint:"Zapisz osobno równanie sił wzdłuż pochylni i równanie momentów względem środka.",
        pp:["II.13","II.17","II.23","III.2","III.3","III.4"]
      },
      {
        id:"B03.2",title:"Prędkość kątowa i prędkość punktu",
        prompt:"Po upływie 1 s od startu wyznacz wartość prędkości kątowej kuli oraz szybkość punktu U znajdującego się chwilowo 0,1 m od środka, na promieniu skierowanym prostopadle od pochylni. Szybkość punktu podaj względem pochylni.",
        fields:[
          {label:"|ω|",unit:"rad/s",expected:10,alternatives:{2:"To szybkość środka masy w m/s, nie prędkość kątowa.",0.4:"Szybkość środka należy podzielić przez promień, nie mnożyć."}},
          {label:"v_U",unit:"m/s",expected:3,alternatives:{4:"Punkt leży wewnątrz kuli, nie na powierzchni.",1:"To szybkość punktu względem środka kuli.",2:"Pominięto obrót."}}
        ],
        solution:"v_S = at = 2·1 = 2 m/s; |ω| = 2/0,2 = 10 rad/s. Względem S szybkość punktu wynosi 10·0,1 = 1 m/s, w dół pochylni, zgodnie z v_S. Względem podłoża v_U = 2 + 1 = 3 m/s.",
        hint:"Wyznacz najpierw szybkość środka, następnie szybkość względną punktu na jego własnym promieniu.",
        pp:["I.5","II.4","II.7","II.9","III.2"]
      },
      {
        id:"B03.3",title:"Energia i moment pędu",
        prompt:"Po przebyciu przez środek masy 4 m w dół pochylni oblicz całkowitą energię kinetyczną kuli i wartość jej momentu pędu względem osi przechodzącej przez środek, prostopadłej do płaszczyzny ruchu.",
        fields:[
          {label:"E_k",unit:"J",expected:56,alternatives:{40:"To tylko energia postępowa.",16:"To tylko energia obrotowa.",72:"Energia obrotowa wymaga czynnika 1/2."}},
          {label:"|L_S|",unit:"kg·m²/s",expected:1.6,alternatives:{0:"W chwili startu moment pędu był zerowy, ale tarcie wywiera moment względem S.",0.8:"Sprawdź, czy nie dodano czynnika 1/2 ze wzoru na energię.",8:"Użyj I_S·|ω|, a nie I_S·|ω|/R."}}
        ],
        solution:"Zmiana wysokości środka wynosi 4·sin β. Z zasady zachowania energii E_k = mg·4·sin β = 5·4·2,8 = 56 J. Z v_S² = 2as = 16 otrzymujemy v_S = 4 m/s i |ω| = 4/0,2 = 20 rad/s. I_S = 2·5·0,2²/5 = 0,08 kg·m². |L_S| = 0,08·20 = 1,6 kg·m²/s. Moment pędu względem S nie jest zachowany, bo działa moment tarcia.",
        hint:"Połącz zmianę wysokości z całkowitą energią; prędkość kątową wyznacz z kinematyki, a moment pędu z I_S.",
        pp:["II.4","II.20","III.2","III.5","III.6","III.7"]
      }
    ]
  }
];
```

# E. Kontrola

<!--
Test techniczny: 18 identyfikatorów w kolejności pliku źródłowego; każdy ma 3 wskazówki. Kod obu bloków JavaScript uruchomiony w Node.js: 3 wiązki, 9 podzadań autorskich, 15 pól liczbowych. Brak indeksów dolnych Unicode; sprawdzono parowanie bloków :::.

KONTROLA RACHUNKOWA (dla autora i integratora, nie do wyświetlania uczniowi)

B – przykłady i pytania:
1.1: masa 2+1+3=6; x=(1·3)/6=0,5; y=(3·3)/6=1,5. Po dodaniu 2 kg: x=(3·3)/8=1,125 m.
1.2: sin 30°=0,5; d=0,4·0,5=0,2; M=25·0,2=+5 N·m; błędne 25·0,4=10 N·m; dla kąta 90° +10 N·m; 12·0,5=+6 N·m. Stopa prostopadłej H=(0,1;−0,173205), |OH|=0,2 m.
1.3: ΣF_y=10−10=0; ΣM=10·0,3+10·0,3=6 N·m; względem A: 10·0,6=6 N·m; kompensacja −6 N·m. Wypadkowa 4 N nie jest zerowa.
2.1: (8−2)/3=2 rad/s²; (2+8)·3/2=15 rad; 2·0,2=0,4 m/s²; 8²·0,2=12,8 m/s²; 9−3·2=3 rad/s.
2.2: 0,48−0,31=0,17; 0,5·0,4²=0,08; 0,5·1,2²=0,72; 0,5·0,2²=0,02 kg·m².
2.3: −1,8/0,6=−3 rad/s²; 12/3=4 s; −1,8/1,2=−1,5 rad/s²; 12/1,5=8 s.
2.4: 0,15·2=0,3 m; 0,15·4=0,6 m/s; 0,25·1,2=0,3 m.
2.5: 0,5·(−4)²/2=4 J; 0,5·(−4)=−2 kg·m²/s; 1·1=1 kg·m²/s; −2+1=−1 kg·m²/s; 3·2/2=3 rad/s.
3.1: 2/0,4=5 rad/s; (3−2)/5=0,2 m; (2,5−2)/5=0,1 m; prędkość punktu styku 2−5·0,4=0.
3.2: 0,25·120=30 N; 18<30, 40>30; 0,1·120=12 N, 18>12.
3.3: 4·3²/2=18 J; 0,2·10²/2=10 J; 18+10=28 J; 0,2·5²/2=2,5 J; 18+2,5=20,5 J.
3.4: 0,4·6=2,4 kg·m²/s, stały przy zerowym momencie względem osi.

C – dodatkowa kontrola wartości i diagnostyki z transkrypcji:
Czerwiec 2025 3.1: π/0,2=5π rad/s. 3.2: √(π²+4)=3,724191778; błędne 2, π=3,141592654, π+2=5,141592654. 3.3: 1/2+4/10=0,9; błędy: 0,5; 0,4; 0,5+0,8=1,3.
Czerwiec 2026 4.4: 2·(M/2)·(2R)²/12+MR²=4MR²/3. 4.5: 5·1,4²/(6·9,8)=1/6 m≈0,1666667; postępowa sama 1,96/19,6=0,1; połowa wkładu obrotowego: 0,1+0,0333333=0,1333333; błędna masa M w obu składnikach: (0,5+2/3)·1,96/9,8=0,2333333; I=2MR²: 1,96/9,8=0,2.
Styczeń 2026 3.1: położenia 2; 4,5; 6, ramiona 2,5 oraz 1,5; F_2/F_1=5/3; 3.2: 0,7·(2,5−1,5)/0,4=1,75; położenie klocka 4,5−1,75=2,75; odległość od środka podpór 4−2,75=1,25; odległość S od środka podpór 4,5−4=0,5; błędne dodanie momentów: 0,7·(2,5+1,5)/0,4=7.
Grudzień 2024 3.1: 2·2,5=5, 2,5√2=3,535533906; 3.2: (1−0,5)/(1+0,5)=1/3; błędne I=mR²/3 daje (1−1/3)/(1+1/3)=1/2.
Maj 2025 2.2: 1/(1+0,8)=0,555555556; 0,8/1,8=0,444444444; odwrócony iloraz 1,8.
Maj 2026 3.2: 9,81·(2−2/2)/2=4,905 N; napięcie ciężarka 2·9,81/2=9,81; ciężar 19,62; z odwróconym znakiem 9,81+4,905=14,715. Dodatkowy test: 9,81·(3−2/2)/2=9,81 N.
Informator 4.1: momenty napędzające 2·9,81·0,05=0,981 i 1·9,81·0,12=1,1772 N·m; różnica 0,1962 N·m. 4.2: I=3·0,05²/2+8·0,12²/2=0,06135 kg·m²; mianownik 0,06135+2·0,05²+1·0,12²=0,08075; ε=0,1962/0,08075=2,42972136 rad/s²; a_1=0,121486068 m/s²; a_2=0,291566563 m/s². Bez wkładu ciężarków 0,1962·0,05/0,06135=0,1599022 m/s². Podwojenie I walców: 0,1962·0,05/(0,1227+0,0194)=0,069035890 m/s². Napięcia podczas ruchu: F_1=2·(9,81+0,121486)=19,862972 N; F_2=9,81−0,291567=9,518433 N; rzeczywisty moment na kołowrocie =0,12·9,518433−0,05·19,862972≈0,149064 N·m=Iε.

D – wyniki i diagnostyka wiązek autorskich:
B01.1: 200·2+300·1=700; poszczególne momenty 400 i 300; ich błędna różnica 100 N·m.
B01.2: 700/4=175 N; 500−175=325 N. Błędy 700/2=350, 400/4=100, 500=200+300.
B01.3: (200·2+300·3)/4=325 N; 500−325=175 N; pominięcie ciężaru pręta 900/4=225 N.
B02.1: 4·9,81=39,24 N; 39,24·0,2=7,848 N·m; błędna średnica 39,24·0,4=15,696 N·m.
B02.2: 11,048−7,848=3,2 N·m; 0,16+4·0,2²=0,32 kg·m²; ε=3,2/0,32=10; a=10·0,2=2. Pominięcie jednego z dwóch równych wkładów bezwładności: ε=20; a=4.
B02.3: 4·(9,81+2)=47,24; 4·(9,81−2)=31,24; 11,048/0,2=55,24; 11,048−47,24·0,2=1,6=0,16·10.
B03: sin β=2,8/9,81≈0,285423; β≈16,58°; cos β≈0,9584; N≈47,01 N, wymagane μ_s≥4/N≈0,0851. Dane fizycznie spójne dla odpowiednio szorstkiego podłoża. Kula modelowa ma średnią gęstość 5/(4π·0,2³/3)≈149,2 kg/m³, co jest zgodne z założeniem jednorodnej kuli z lekkiego materiału.
B03.1: 2,8/1,4=2; T=0,4·5·2=4; T/m=0,8; błędne 2,8·1,4=3,92; mg·sin β=14; ma=10 N.
B03.2: 2·1=2 m/s; 2/0,2=10 rad/s; 10·0,1=1 m/s; 2+1=3 m/s; błędne 2+2=4, 2·0,2=0,4.
B03.3: 5·9,81·4·(2,8/9,81)=56 J; v²=2·2·4=16; v=4; ω=20; I=0,4·5·0,2²=0,08; E_post=5·16/2=40; E_obr=0,08·400/2=16; E_k=40+16=56 J; bez czynnika 1/2 w E_obr: 40+32=72. |L|=0,08·20=1,6; błędny czynnik 1/2: 0,8; błędne dzielenie przez R: 1,6/0,2=8 kg·m²/s. Wszystkie pola autorskie mają skończone rozwinięcia dziesiętne.

Uwagi integracyjne:
- R01–R12: pytania wstępne, mechanizm przed formalizmem, rysunki powiązane z przykładami, jawna konwencja znaków, kontrprzykłady, przykłady rozwiązane i częściowe, pytania o uzasadnienie oraz końcowe zadania transferowe. R08 wymaga faktycznego stopniowania dostępu do pomocy przez portal; R11 powrotów do wcześniejszych treści w kolejnych sesjach (np. moment siły po temacie 2 oraz siły, energia i moment pędu po temacie 3, ponownie po tygodniu). Sam Markdown nie realizuje adaptacji ani odstępów czasowych.
- Przykłady B nie powtarzają danych ani kompletnych toków rozwiązań podzadań CKE. Ogólne prawa fizyczne są wspólne z CKE; ich bezpośrednie zastosowanie do danych egzaminacyjnych jest zarezerwowane dla C, nie dla B.
- Warianty D są autorskie i mają ćwiczyć transfer. Ze względu na limit trzech podzadań w B03 nie każda pojedyncza operacja ze wszystkich czterech wiązek CKE ma osobny odpowiednik liczbowy (np. wyprowadzenie wzoru I dla bryły złożonej i przemieszczenie punktu po obrocie). Są ujęte w teorii i wskazówkach; można rozbudować bank w przyszłości.
- Pole |L_S| ma wartość bezwzględną; zwrot i uzasadnienie ocenia się osobno. W B03.1 zwrot tarcia również jest elementem odpowiedzi pisemnej.
- Sugerowane tolerancje nowych pól: 0,001 dla momentu 7,848 N·m przy wymaganiu trzech miejsc po przecinku (alternatywnie 0,01, jeśli dopuszcza się dwa miejsca); 0,01 dla pozostałych pól. Nie utożsamiać odpowiedzi liczbowej z pełnym zaliczeniem rozumowania.
- Źródło PP: ZPE, https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/fizyka, zakres rozszerzony, działy I–III; weryfikacja 10.12.2026. Nie zweryfikowano aktualnej implementacji parsera i interfejsu portalu ani oryginalnych arkuszy CKE; audyt oparty na przekazanej transkrypcji.
-->
