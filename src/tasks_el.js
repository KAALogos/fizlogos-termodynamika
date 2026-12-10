// Dział VII: Elektrostatyka (zadania CKE z Mapy zadań; aktualne 2025–2026 i Informator oraz archiwum 2024 – kontynuacja decyzji Adama z 10.12.2026)
// Kolejność tematów: natężenie pola układu ładunków → przewodnik w polu elektrycznym → ruch ładunku w polu, praca i energia
const S2405E = "MFAP-R0-100-2405 · termin główny 2024", S2406E = "MFAP-R0-100-2406 · termin dodatkowy 2024";
const REQ_OLD_E = "Wymagania egzaminacyjne 2023–2024";
bundles.push(
  {
    section:"Elektrostatyka",title:"Siła Coulomba i natężenie pola układu ładunków",code:"E1",icon:"E = kQ/r²",tag:"Superpozycja sił i pól od ładunków punktowych",transfer:"",
    cke:{
      step:"maj 2026",name:"Trzy ładunki w wierzchołkach kwadratu",source:"Maj 2026 · zadanie 7",...links(2605,20,38),img:"e2605-7",
      alt:"Kwadrat o boku a. W lewym dolnym wierzchołku ładunek Q_1 = +Q, w lewym górnym Q_2 = −Q, w prawym górnym Q_3 = +Q; prawy dolny wierzchołek P jest pusty.",
      intro:"Trzy punktowe ładunki elektryczne Q_1, Q_2 i Q_3 umieszczono nieruchomo w wierzchołkach kwadratu o boku a (zobacz rysunek). Między ładunkami jest próżnia. Wartości ładunków wyrażają się przez pewną dodatnią wartość Q: Q_1 = +Q, Q_2 = −Q, Q_3 = +Q. W wierzchołku P nie ma ładunku.",
      tasks:[
        {...rows(quiz("7.1","Siła wypadkowa działająca na Q_3","Na którym rysunku (spośród A–D) prawidłowo zaznaczono kierunek i zwrot wypadkowej siły elektrycznej działającej na ładunek Q_3?",[
          "Prawidłowo zaznaczono na rysunku: A, B, C albo D."
        ],["A"],1,[
          "Ładunek Q_2 = −Q przyciąga Q_3 w lewo siłą o wartości kQ²/a². Ładunek Q_1 = +Q, odległy o a√2, odpycha Q_3 wzdłuż przekątnej (w prawo i w górę) siłą o wartości kQ²/(2a²), dwa razy mniejszej. Suma tych wektorów jest skierowana w lewo i lekko w górę – jak na rysunku A."
        ],"Wyznacz zwroty dwóch sił działających na Q_3 i porównaj ich wartości: odległość Q_1 od Q_3 to przekątna kwadratu.","I.5, I.7, II.12, VII.2"),[["A","B","C","D"]]),
          extra:"e2605-7o",extraAlt:"Cztery rysunki kwadratu z ładunkami Q_1, Q_2, Q_3 i punktem P. Przy Q_3 zaznaczono wektor siły wypadkowej z konstrukcją równoległoboku: A – w lewo i w górę, B – w prawo i w dół, C – w dół i lekko w lewo, D – w górę i lekko w prawo."},
        openTask("7.2","Natężenie pola w wierzchołku P","Wyznacz E_P – wartość wektora wypadkowego natężenia pola elektrycznego w punkcie P – w zależności tylko od a, od Q oraz od odpowiedniej stałej fizycznej. Zapisz równania i przekształcenia oraz podaj postać wzoru na E_P. Pole kontrolne: wpisz wartość ilorazu E_P/(kQ/a²).",[
          num("E_P/(kQ/a²)",0.914,"",{"1.914":"Wektory E_{13} i E_2 mają przeciwne zwroty. Wartość E_2 trzeba odjąć, nie dodać.","0.414":"Ładunek Q_2 leży w odległości a√2 od P, więc E_2 = kQ/(2a²), a nie kQ/a².","1.5":"Dodano wartości E_1 i E_3. Wektory są prostopadłe, więc E_{13} = √2·E_1."},0.005)],4,
          "E_P = E_1 + E_2 + E_3 (wektorowo). E_1 = E_3 = kQ/a²; wektory są prostopadłe i odpychają od Q_1 i Q_3, więc E_{13} = √2·kQ/a² wzdłuż przekątnej od Q_2. E_2 = kQ/(a√2)² = kQ/(2a²), skierowane ku Q_2 – na tej samej prostej, przeciwnie do E_{13}. E_P = E_{13} − E_2 = (kQ/a²)(√2 − 1/2) ≈ 0,914·kQ/a².",
          ["Zapisałem E_1 = E_3 = kQ/a² i E_2 = kQ/(2a²).","Dodałem prostopadłe wektory E_1 i E_3: E_{13} = √2·E_1.","Zauważyłem, że E_{13} i E_2 leżą na jednej prostej i mają przeciwne zwroty: E_P = E_{13} − E_2."],
          "Narysuj trzy wektory natężenia w P. Dwa z nich są prostopadłe, trzeci leży na przekątnej.","I.5, I.7, VII.3, VII.4",
          "Pole liczbowe sprawdza tylko wartość współczynnika. CKE wymaga wzoru E_P = (kQ/a²)(√2 − 1/2); ocenę wyprowadzenia porównaj z kryteriami.")
      ]
    },
    cke2:{
      step:"maj 2024",name:"Natężenie pola w środku kwadratu",source:"Maj 2024 · zadanie 6",sheet:S2405E,req:REQ_OLD_E,img:"e2405-6",
      alt:"Kwadrat o boku a z przekątnymi zaznaczonymi linią przerywaną; S – punkt przecięcia przekątnych. Ładunki: lewy dolny wierzchołek Q_1 = −2q, prawy dolny Q_2 = −q, prawy górny Q_3 = −2q; lewy górny wierzchołek pusty.",
      intro:"Trzy punktowe, ujemne ładunki elektryczne Q_1, Q_2 i Q_3 umieszczono nieruchomo w próżni w wierzchołkach kwadratu o boku a (zobacz rysunek): Q_1 = −2q, Q_2 = −q, Q_3 = −2q, gdzie q > 0. Punkt przecięcia przekątnych kwadratu oznaczamy jako S.",
      tasks:[
        sketchTask(openTask("6","Natężenie pola w punkcie S","Narysuj i podpisz E_S – wektor wypadkowego natężenia pola elektrycznego w punkcie S, z właściwym kierunkiem i zwrotem. Zapisz wzór na E_S w zależności tylko od a, od q i od odpowiedniej stałej fizycznej. Pole kontrolne: wpisz wartość ilorazu E_S/(kq/a²).",[
          num("E_S/(kq/a²)",2,"",{"0.5":"Za odległość od S przyjęto całą przekątną a√2. Punkt S leży w odległości a√2/2 od wierzchołków.","1":"Za odległość od S przyjęto bok a zamiast połowy przekątnej.","10":"Dodano wartości trzech natężeń. Natężenia od Q_1 i Q_3 mają przeciwne zwroty i się znoszą."},0.01)],3,
          "Ładunki Q_1 i Q_3 są równe i leżą symetrycznie względem S, więc ich natężenia w S się znoszą. Zostaje natężenie od Q_2: E_S = k|Q_2|/(a√2/2)² = kq/(a²/2) = 2kq/a². Ładunek Q_2 jest ujemny, więc wektor E_S leży na odcinku SQ_2 i ma zwrot ku Q_2.",
          ["Zauważyłem, że natężenia od Q_1 i Q_3 w S się znoszą.","Przyjąłem odległość S od wierzchołka równą a√2/2.","Narysowałem E_S na odcinku SQ_2 ze zwrotem ku Q_2."],
          "Sprawdź, które natężenia w środku kwadratu znoszą się parami.","I.6, VII.4",
          "Pole liczbowe sprawdza tylko współczynnik. Kierunek i zwrot wektora oceń sam według kryteriów."))
      ]
    }
  },
  {
    section:"Elektrostatyka",title:"Przewodnik w polu elektrycznym",code:"E2",icon:"+ −",tag:"Indukcja elektrostatyczna i zasada zachowania ładunku",transfer:"",
    cke:{
      step:"Informator 15",name:"Indukcja elektrostatyczna",source:"Informator CKE · zadanie 15",...links("INF",65,66),img:"e-inf15",
      alt:"Dwa doświadczenia obok siebie. W każdym metalowy klocek leży na nieprzewodzącej podstawie, a z prawej strony wisi na nici dodatnio naładowana kulka przybliżana w lewo, ku klockowi. D1: ładunek klocka Q_1 = 0. D2: ładunek klocka Q_2 = ?.",
      intro:"Uczniowie wykonali dwa doświadczenia, D1 i D2. Na początku każdego z nich umieścili metalowy klocek na nieprzewodzącej podstawie. W D1 całkowity ładunek klocka wynosił 0, w D2 był uczniom nieznany. W obu doświadczeniach do klocka powoli zbliżono na niewielką odległość lekką, dodatnio naładowaną kulkę z izolatora, zawieszoną na izolującej nici. Kulka i klocek się nie dotykały.",
      tasks:[
        rows(quiz("15.1","Rozkład ładunków w klocku","Dokończ zdanie. Wybierz A, B albo C oraz 1, 2 albo 3.",[
          "W doświadczeniu D1 po zbliżeniu kulki na powierzchni klocka: A – nie powstaną żadne ładunki, B – z prawej strony (bliżej kulki) wystąpią ładunki ujemne, a z lewej – dodatnie, C – z lewej strony (dalej od kulki) wystąpią ładunki ujemne, a z prawej – dodatnie,",
          "a kulka: 1 – nie oddziałuje z klockiem, 2 – jest przyciągana przez klocek, 3 – jest odpychana przez klocek."
        ],["B","2"],1,[
          "Dodatnia kulka przyciąga elektrony swobodne w metalu, więc bliżej kulki gromadzi się ładunek ujemny, a po przeciwnej stronie zostaje nadmiar dodatniego. Całkowity ładunek klocka nadal wynosi 0.",
          "Ładunki ujemne są bliżej kulki niż dodatnie, a siła maleje z odległością. Przyciąganie przeważa nad odpychaniem."
        ],"Zastanów się, które ładunki w metalu mogą się przemieszczać i w którą stronę przyciąga je dodatnia kulka.","VII.1, VII.6, VI.4 (SP)"),[["A","B","C"],["1","2","3"]]),
        rows(quiz("15.2","Znak ładunku klocka w D2","W doświadczeniu D2 po zbliżeniu kulki na pewną odległość zaobserwowano, że kulka nie jest ani przyciągana, ani odpychana przez klocek. Ustal, czy ładunek całkowity klocka jest dodatni, ujemny czy równy 0. Uzasadnij odpowiedź, powołując się na odpowiednie prawa lub zasady.",[
          "Ładunek całkowity klocka jest: dodatni, ujemny albo równy 0."
        ],["dodatni"],2,[
          "Kulka rozdziela ładunki w klocku: ujemne gromadzą się bliżej niej, dodatnie dalej. Siła od ładunków ujemnych (przyciąganie) i od dodatnich (odpychanie) się równoważą. Ponieważ ładunki dodatnie są dalej, a siła maleje z odległością, musi ich być więcej niż ujemnych. Gdyby ładunek klocka był równy 0 – jak w D1 – kulka byłaby przyciągana."
        ],"Porównaj z D1: przy ładunku równym 0 kulka jest przyciągana. Co trzeba zmienić, aby przyciąganie się zrównoważyło?","VII.1, VII.6, VI.2 (SP), VI.4 (SP)"),[["dodatni","ujemny","równy 0"]])
      ]
    }
  },
  {
    section:"Elektrostatyka",title:"Ruch ładunku w polu elektrycznym",code:"E3",icon:"Δp = FΔt",tag:"Pęd, praca i energia w polu elektrycznym",transfer:"",
    cke:{
      step:"czerwiec 2025",name:"Proton w jednorodnym polu elektrycznym",source:"Czerwiec 2025 · zadanie 9",sheet:S2506,img:"e2506-9",
      alt:"Diagram na kratce. Obszar jednorodnego pola między poziomymi płytami: górna naładowana ujemnie, dolna dodatnio; pionowe linie pola ze strzałkami w górę. Z punktu A przy lewym brzegu wychodzi wektor p_A skierowany w prawo i w dół: 8 kratek w prawo i 6 kratek w dół. Punkt B leży na prawym brzegu pola.",
      intro:"Proton o pędzie początkowym p_A i prędkości początkowej o wartości v_A = 10^{4} m/s wpada w punkcie A w obszar jednorodnego pola elektrycznego o natężeniu E. Przelatuje przez to pole w czasie Δt = 1 μs i wypada z niego w punkcie B. Długość boku kratki na diagramie odpowiada umownej jednostce pędu (ujp). Pęd w B oznaczamy p_B, a zmianę pędu Δp_{AB} = p_B − p_A. Masa protonu m = 1,673·10^{−27} kg, ładunek elementarny e = 1,602·10^{−19} C.",
      tasks:[
        sketchTask(openTask("9.1","Konstrukcja wektora pędu w punkcie B","Wartości pędu i zmiany pędu w umownych jednostkach wynoszą: p_A = 10 ujp, Δp_{AB} = 6 ujp. Wyznacz konstrukcyjnie i narysuj p_B – wektor pędu protonu w punkcie B – z właściwym kierunkiem, zwrotem i długością. Wpisz wartość p_B odczytaną z konstrukcji.",[
          num("p_B",8,"ujp",{"16":"Dodano wartości pędów. Pędy dodaje się wektorowo.","4":"Odjęto wartości pędów. Δp_{AB} ma kierunek pola, nie kierunek p_A.","14.4":"Wektor Δp_{AB} skierowano w dół. Siła działająca na proton ma zwrot zgodny z polem E, czyli w górę."},0.1)],2,
          "Z II zasady dynamiki Δp_{AB} = F·Δt, a siła działająca na proton ma zwrot pola E (w górę). Rysujemy w B wektor Δp_{AB} o długości 6 kratek w górę i przenosimy równolegle p_A (8 kratek w prawo, 6 w dół). Suma p_B = p_A + Δp_{AB} ma 8 kratek w prawo i 0 w pionie: poziomy wektor o długości 8 ujp.",
          ["Narysowałem Δp_{AB} w punkcie B zgodnie ze zwrotem pola E.","Przeniosłem równolegle p_A do punktu B.","Dodałem wektory metodą równoległoboku lub trójkąta."],
          "Zmiana pędu ma kierunek i zwrot siły wypadkowej.","I.6, I.7, II.14, VII.3, VII.7")),
        openTask("9.2","Natężenie pola","Wartości pędu i zmiany pędu wiąże zależność Δp_{AB} = 0,6·p_A. Oblicz E – wartość natężenia pola elektrycznego, w którym porusza się proton. Zapisz obliczenia.",[
          num("E",62.7,"N/C",{"104":"Pominięto warunek Δp_{AB} = 0,6·p_A – podstawiono pełny pęd m·v_A.","174":"Pęd podzielono przez 0,6 zamiast pomnożyć."},0.7)],3,
          "Δp_{AB} = F·Δt, F = eE, Δp_{AB} = 0,6·m·v_A. Stąd E = 0,6·m·v_A/(e·Δt) = 0,6·1,673·10^{−27}·10^{4}/(1,602·10^{−19}·10^{−6}) N/C ≈ 62,7 N/C.",
          ["Zapisałem II zasadę dynamiki w postaci Δp = F·Δt.","Zapisałem F = eE.","Wykorzystałem Δp_{AB} = 0,6·m·v_A i obliczyłem E."],
          "Połącz trzy zależności: II zasadę dynamiki w postaci pędowej, siłę elektryczną i podany związek między pędami.","II.13, II.14, VII.3, VII.7")
      ]
    },
    cke2:{
      step:"czerwiec 2024",name:"Zbliżanie się naładowanych kulek",source:"Czerwiec 2024 · zadanie 8",sheet:S2406E,req:REQ_OLD_E,img:"e2406-8w",
      alt:"Wykres wartości siły F działającej na kulkę K1 od odległości r od kulki K2, dla r od 0,05 m do 0,10 m. Krzywa malejąca od punktu B (0,05 m; 0,0008 N) do punktu A (0,10 m; 0,0002 N); m.in. około 0,00055 N przy 0,06 m, 0,0004 N przy 0,07 m, 0,0003 N przy 0,08 m, 0,00025 N przy 0,09 m.",
      intro:"Na poziomej płycie umieszczono w pewnej odległości od siebie dwie jednakowe małe kulki K1 i K2, każda o masie m = 5,0 g. Jedną z kulek naładowano ładunkiem dodatnim, a drugą – ujemnym. Początkowo obie kulki były unieruchomione. W chwili t_0 = 0 kulkę K1 zwolniono i zaczęła się ona zbliżać do nieruchomej kulki K2. Siła wypadkowa działająca na K1 jest równa sile oddziaływania elektrycznego z kulką K2 (pomijamy tarcie i oddziaływanie z płytą).",
      tasks:[
        rows(quiz("8.1","Przyspieszenie kulki K1","Dokończ zdanie. Wybierz A, B albo C oraz uzasadnienie 1, 2 albo 3.",[
          "Od chwili t_0 wartość przyspieszenia kulki K1: A – się zwiększa, B – się zmniejsza, C – pozostaje stała,",
          "ponieważ wartość siły wypadkowej działającej na tę kulkę: 1 – się zwiększa, 2 – się zmniejsza, 3 – pozostaje stała."
        ],["A","1"],1,[
          "Z II zasady dynamiki a = F/m, więc przyspieszenie zmienia się tak jak siła.",
          "Kulki się zbliżają, a z prawa Coulomba wartość siły rośnie odwrotnie proporcjonalnie do kwadratu odległości."
        ],"Kulki o ładunkach różnoimiennych się przyciągają. Jak zmienia się odległość i siła?","I.7, VI.2 (SP), II.13, VII.2"),[["A","B","C"],["1","2","3"]]),
        openTask("8.2","Prędkość kulki w punkcie B","W chwili t_0 kulka K1 spoczywała w punkcie A w odległości r_A = 0,10 m od K2. W chwili t_B znalazła się w punkcie B w odległości r_B = 0,05 m od K2 (rysunki 1 i 2). Wykres przedstawia zależność wartości siły wypadkowej działającej na K1 od odległości od K2 podczas ruchu od A do B. Oblicz wartość prędkości kulki w punkcie B. Zapisz obliczenia.",[
          num("v_B",0.089,"m/s",{"0.126":"Pracę obliczono jako F_B·r_B. Praca to różnica F_B·r_B − F_A·r_A albo pole pod wykresem między A i B.","0.1":"Pracę obliczono jako średnią siłę razy przemieszczenie. Siła nie zmienia się liniowo – policz pole pod krzywą lub użyj energii potencjalnej."},0.004)],4,
          "Praca siły elektrycznej jest równa przyrostowi energii kinetycznej: W = mv_B²/2 (E_{k A} = 0). Pole pod wykresem od 0,05 m do 0,10 m ≈ 20·10^{−6} J; to samo daje różnica energii potencjalnych: E_p = −F·r, W = F_B·r_B − F_A·r_A = 0,0008·0,05 − 0,0002·0,10 = 2·10^{−5} J. v_B = √(2W/m) = √(2·2·10^{−5}/0,005) m/s ≈ 0,089 m/s.",
          ["Zapisałem W = E_{k B} − E_{k A} i uwzględniłem E_{k A} = 0.","Obliczyłem pracę jako pole pod wykresem F(r) albo z energii potencjalnej E_p = −F·r.","Obliczyłem v_B z energii kinetycznej, z masą w kilogramach."],
          "Praca siły zmiennej to pole pod wykresem siły od położenia.","I.2, I.7, II.20, VII.5, VII.6"),
      ].map((t,i)=>i===1?{...t,extra:"e2406-8",extraAlt:"Rysunek 1: kulka K2 na początku osi r i kulka K1 w punkcie A w odległości r_A. Rysunek 2: kulka K1 w punkcie B w odległości r_B, mniejszej niż r_A."}:t)
    }
  }
);
