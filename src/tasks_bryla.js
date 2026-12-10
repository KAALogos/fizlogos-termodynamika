// Dział III: Mechanika bryły sztywnej (zadania CKE z Mapy zadań, bez archiwum 2023–2024)
bundles.push(
  {
    section:"Bryła sztywna",title:"Toczenie bez poślizgu",code:"B1",icon:"v = ωR",tag:"Ruch obrotowy i energia toczenia",transfer:"",
    cke:{
      step:"czerwiec 2025",name:"Walec toczący się ze stałą prędkością",source:"Czerwiec 2025 · zadanie 3",sheet:S2506,img:"b2506-3",
      alt:"Dwa położenia walca W na poziomym podłożu. W chwili t_0 punkt A_0 jest na górze walca, a B_0 styka się z podłożem; w chwili t_1 punkt B_1 jest na górze, a A_1 styka się z podłożem. Środek walca ma prędkość v skierowaną w prawo.",
      intro:"Walec W o promieniu R i masie m toczy się bez poślizgu ze stałą prędkością o wartości v po poziomym, płaskim podłożu. Rysunek przedstawia położenia walca w chwili t_0 = 0 s oraz w chwili t_1 = 0,2 s. W tym czasie walec wykonał pół obrotu względem swojej osi. Położenia punktów A i B, leżących na brzegu walca wzdłuż średnicy, w chwilach t_0 oraz t_1 oznaczono jako A_0, B_0 oraz A_1, B_1. Punkty B_0 i A_1 dotykają podłoża.",
      tasks:[
        pick(quiz("3.1","Prędkość kątowa","Prędkość kątowa w ruchu obrotowym walca W względem jego osi ma wartość: A. ω = 2π rad/s  B. ω = 4π rad/s  C. ω = 5π rad/s  D. ω = 10π rad/s",["Wybierz odpowiedź"],["C"],1,[
          "Pół obrotu to kąt π rad. ω = Δφ/Δt = π rad / 0,2 s = 5π rad/s."
        ],"Zamień pół obrotu na kąt w radianach i podziel przez czas.","II.8, III.2"),["A","B","C","D"]),
        openTask("3.2","Przemieszczenie punktu A","Wartość przemieszczenia punktu A od chwili t_0 do chwili t_1 oznaczamy |A_{0}A_1|. Oblicz iloraz |A_{0}A_1|/R. Wynik podaj w postaci liczby niewymiernej. Zapisz obliczenia. W polu wpisz wartość przybliżoną.",[
          num("|A_{0}A_1| / R",3.724,"",{"3.142":"To droga środka walca w poziomie (πR). Punkt A przesunął się też w pionie o 2R.","2":"To tylko pionowa składowa przemieszczenia (średnica). Dodaj przesunięcie poziome πR.","5.142":"Dodano długości składowych. Przemieszczenie to przeciwprostokątna: użyj twierdzenia Pitagorasa."},0.01)],2,
          "Bez poślizgu środek walca przesuwa się o długość łuku pół obwodu: |B_{0}A_1| = πR. Punkt A przeszedł z góry na dół, więc składowa pionowa ma długość 2R. |A_{0}A_1| = √((2R)² + (πR)²) = √(4 + π²)·R, czyli |A_{0}A_1|/R = √(4 + π²) ≈ 3,72.",
          ["Przesunięcie poziome powiązałem z długością łuku πR.","Uwzględniłem pionową zmianę położenia punktu A o 2R.","Złożyłem składowe z twierdzenia Pitagorasa."],
          "Przy toczeniu bez poślizgu walec przesuwa się o tyle, ile wynosi długość łuku, który przetoczył się po podłożu.","II.3, II.8, II.9, III.2"),
        openTask("3.3","Współczynnik energii kinetycznej","Walec W jest wewnątrz częściowo pusty i symetryczny względem osi. Jego moment bezwładności względem osi wynosi I_0 = 4mR²/5. Całkowita energia kinetyczna toczącego się walca wyraża się wzorem E_{k,całk} = k·mv². Oblicz k. Zapisz obliczenia.",[
          num("k",0.9,"",{"0.5":"To tylko energia ruchu postępowego. Dodaj energię ruchu obrotowego.","0.4":"To tylko energia ruchu obrotowego. Dodaj energię ruchu postępowego.","1.3":"Energia obrotowa to I_{0}ω²/2, a nie I_{0}ω². Sprawdź czynnik 1/2."},0.005)],2,
          "E_{k,całk} = mv²/2 + I_{0}ω²/2, a przy toczeniu bez poślizgu ω = v/R. E_{k,całk} = mv²/2 + (4/5)mR²·v²/(2R²) = 0,5mv² + 0,4mv² = 0,9mv², więc k = 0,9.",
          ["Zapisałem energię jako sumę energii postępowej i obrotowej.","Użyłem związku v = ωR."],
          "Toczący się walec ma jednocześnie energię ruchu postępowego środka masy i energię ruchu obrotowego.","III.4, III.5")
      ]
    },
    cke2:{
      step:"czerwiec 2026",name:"Bryła z obręczy i dwóch prętów",source:"Czerwiec 2026 · zadanie 4",sheet:S2606,img:"b2606-4",
      alt:"Bryła B z obręczy i dwóch prostopadłych prętów, toczy się po poziomym odcinku XY z prędkością v_B, styka się z podłożem w punkcie P_1. Za punktem Y droga łukiem przechodzi w równię pochyłą; drugie położenie bryły na równi, punkt styku P_2, środek O.",
      intro:"Bryła sztywna B składa się z cienkiej obręczy o masie M i promieniu R oraz z dwóch jednakowych, cienkich prętów, każdy o długości l_pręt = 2R i masie m_pręt = M/2. Początkowo bryła toczy się po poziomym odcinku XY drogi tak, że prędkość jej środka masy O jest stała i równa v_B = 1,4 m/s. Od punktu Y bryła zaczyna wtaczać się na odcinek nachylony do poziomu, a prędkość jej środka masy zaczyna maleć. Bryła toczy się cały czas bez poślizgu; P_1 i P_2 to punkty bryły, które w danej chwili stykają się z podłożem; g = 9,8 m/s², opory powietrza nie występują. Momenty bezwładności względem osi przechodzącej przez środek, prostopadłej do bryły: pręt I_{0,pręt} = m_{pręt}l_{pręt}²/12, obręcz I_{0,obręcz} = MR², bryła B: I_{0,B} = 4MR²/3.",
      tasks:[
        pick(quiz("4.1","Tarcie na odcinku poziomym","W punkcie P_1 siła tarcia: A. nie działa.  B. zależy od prędkości.  C. jest zwrócona w lewo (←).  D. jest zwrócona w prawo (→).",["Wybierz odpowiedź"],["A"],1,[
          "Na odcinku poziomym prędkość środka masy i prędkość kątowa są stałe. Wypadkowa sił i wypadkowy moment sił są równe zeru, więc żadna siła pozioma, także tarcie, nie działa."
        ],"Ustal, czy bryła na odcinku XY przyspiesza lub zwalnia.","I.7, III.2, III.4"),["A","B","C","D"]),
        pick(quiz("4.2","Tarcie na równi","W punkcie P_2 siła tarcia: A. nie działa.  B. zależy od prędkości.  C. jest zwrócona w lewo wzdłuż równi pochyłej (←).  D. jest zwrócona w prawo wzdłuż równi pochyłej (→).",["Wybierz odpowiedź"],["D"],1,[
          "Na równi prędkość kątowa maleje, więc wypadkowy moment sił względem O musi hamować obrót. Jedyną siłą o niezerowym momencie względem O jest tarcie, a hamujący moment daje tarcie skierowane w górę równi, czyli w prawo."
        ],"Wybierz zwrot tarcia, którego moment względem O zmniejsza prędkość kątową.","I.7, III.2, III.4"),["A","B","C","D"]),
        quiz("4.3","Moment siły i moment pędu","Oceń prawdziwość stwierdzeń.",[
          "Moment siły ciężkości bryły B względem punktu P_2 jest równy zero.",
          "Moment pędu bryły B względem środka jej masy O jest zachowany podczas ruchu bryły wzdłuż równi pochyłej."
        ],["F","F"],1,[
          "Siła ciężkości działa pionowo w O, a P_2 nie leży na pionie przez O (odcinek OP_2 jest prostopadły do równi). Ramię siły jest różne od zera.",
          "Prędkość kątowa maleje, więc moment pędu Iω względem O też maleje. Działa niezerowy moment siły tarcia."
        ],"Moment siły jest zerowy tylko wtedy, gdy prosta działania siły przechodzi przez punkt odniesienia.","I.7, III.3, III.4, III.6, III.7"),
        openTask("4.4","Moment bezwładności bryły złożonej","Wyprowadź wzór I_{0,B} = 4MR²/3 na moment bezwładności bryły B względem osi O. Zapisz zależności i przekształcenia.",[],2,
          "Moment bezwładności bryły jest sumą momentów bezwładności części względem tej samej osi: I_{0,B} = 2·m_{pręt}l_{pręt}²/12 + MR² = 2·(M/2)(2R)²/12 + MR² = MR²/3 + MR² = 4MR²/3.",
          ["Zapisałem moment bezwładności bryły jako sumę momentów jej części.","Podstawiłem m_pręt = M/2 i l_pręt = 2R dla obu prętów.","Doprowadziłem wynik do postaci 4MR²/3."],
          "Środki obu prętów leżą na osi O, więc dla każdego pręta użyj wzoru względem jego środka.","I.7, III.4"),
        openTask("4.5","Maksymalna wysokość","Oblicz Δh_max – maksymalną wysokość, na jaką wzniósł się środek masy bryły B względem swojego początkowego położenia. Zapisz obliczenia.",[
          num("Δh_max",0.167,"m",{"0.1":"Pominięto energię ruchu obrotowego. Bryła toczy się, więc ma też energię I_{0}ω²/2.","0.133":"Przyjęto masę bryły M. Masa bryły to M + 2·M/2 = 2M.","0.2":"Sprawdź energię obrotową: dla masy 2M i I = 4MR²/3 energia całkowita wynosi 5Mv²/3."},0.005,[{factor:100,unit:"cm"}])],3,
          "Masa bryły: m_B = M + 2·M/2 = 2M. Energia kinetyczna: m_{B}v²/2 + I_{0,B}ω²/2 = Mv² + (2/3)Mv² = (5/3)Mv². Z zasady zachowania energii (5/3)Mv² = 2Mg·Δh_max, więc Δh_max = 5v²/(6g) = 5·1,96/58,8 ≈ 0,17 m.",
          ["Wyznaczyłem masę całej bryły.","Uwzględniłem energię ruchu postępowego i obrotowego.","Powiązałem ω z v przez v = ωR."],
          "Tarcie statyczne przy toczeniu bez poślizgu nie wykonuje pracy, więc energia mechaniczna jest zachowana.","I.7, II.20, III.5")
      ]
    }
  },
  {
    section:"Bryła sztywna",title:"Moment siły i równowaga",code:"B2",icon:"M = rF",tag:"Statyka bryły sztywnej",transfer:"",
    cke:{
      step:"styczeń 2026",name:"Płyta na dwóch osiach",source:"Styczeń 2026 · zadanie 3",...links(2601,8,13),img:"b2601-1",
      alt:"Rysunek 1: płyta AB na dwóch osiach z kołami O_1 i O_2. Odległości: A–O_1 2 m, O_1–O_2 4 m, O_2–B 3 m. Środek masy S płyty leży między osiami, bliżej O_2.",
      intro:"Jednorodną sztywną płytę P umieszczono na dwóch równoległych osiach z kołami O_1 i O_2. Siła ciężkości płyty to Q_P, środek masy płyty to S. Osie działają na płytę siłami reakcji F_1 i F_2. Krawędzie płyty oznaczono A i B, a odległości wynoszą: |AO_1| = 2 m, |O_{1}O_2| = 4 m, |O_{2}B| = 3 m. Układ rozpatrujemy w inercjalnym układzie odniesienia, w jednorodnym polu grawitacyjnym.",
      tasks:[
        rows(quiz("3.1","Siły bez obciążenia","Na płycie nie ma żadnego obciążenia. Dokończ zdanie. Wybierz A albo B oraz 1, 2 albo 3.",[
          "Między wartościami sił zachodzą relacje: A – F_2 > F_1, B – F_2 < F_1,",
          "oraz: 1 – F_1 + F_2 = Q_P, 2 – F_1 + Q_P = F_2, 3 – Q_P + F_2 = F_1."
        ],["A","1"],1,[
          "S leży 4,5 m od A: 2,5 m od O_1 i 1,5 m od O_2. Z równowagi momentów względem S: F_1·2,5 m = F_2·1,5 m, więc F_2 > F_1.",
          "Reakcje skierowane są w górę, a ciężar w dół, więc z równowagi sił F_1 + F_2 = Q_P."
        ],"Wyznacz położenie S i porównaj ramiona obu reakcji względem S.","I.7, II.13, III.3"),[["A","B"],["1","2","3"]]),
        {...openTask("3.2","Położenie klocka","Na płycie położono mały klocek K o ciężarze Q_K = 0,4·Q_P. Odległość środka klocka od osi przechodzącej przez S oznaczamy x. Reakcje osi mają teraz równe wartości: F_1 = F_2. Oblicz x. Zapisz obliczenia.",[
          num("x",1.75,"m",{"1.25":"To odległość klocka od środka odcinka O_{1}O_2. Odległość x mierzy się od środka płyty S.","0.5":"To odległość S od środka odcinka O_{1}O_2. Uwzględnij moment siły ciężkości klocka.","3.25":"Sprawdź ramiona sił: |SO_1| = 2,5 m, |SO_2| = 1,5 m."},0.01,[{factor:100,unit:"cm"}])],3,
          "Z równowagi sił: F_1 + F_2 = Q_P + Q_K = 1,4Q_P, a przy F_1 = F_2 każda reakcja wynosi 0,7Q_P. Ramiona względem S: |SO_1| = 4,5 m − 2 m = 2,5 m, |SO_2| = 4,5 m − 3 m = 1,5 m. Równowaga momentów względem S (klocek leży po stronie O_1): 0,7Q_P·2,5 m = 0,4Q_P·x + 0,7Q_P·1,5 m, stąd 0,4x = 0,7 m i x = 1,75 m.",
          ["Zapisałem warunek równowagi sił i wyznaczyłem F_1 = F_2 = 0,7Q_P.","Wyznaczyłem ramiona |SO_1| i |SO_2|.","Zapisałem równowagę momentów względem S i obliczyłem x."],
          "Wybierz punkt odniesienia S: moment ciężaru płyty względem niego jest zerowy.","I.7, II.13, III.3"),extra:"b2601-2",extraAlt:"Rysunek 2: ta sama płyta z małym klockiem K położonym między O_1 a S; x to odległość klocka od pionu przez S."}
      ]
    }
  },
  {
    section:"Bryła sztywna",title:"Dynamika ruchu obrotowego",code:"B3",icon:"Iε = M",tag:"Druga zasada dynamiki dla ruchu obrotowego",transfer:"",
    cke:{
      step:"grudzień 2024",name:"Walec ciągnięty linką",source:"Grudzień 2024 · zadanie 3",...links(2412,8,10),img:"b2412-1",
      alt:"Rysunek 1: walec W o promieniu R i środku S na poziomym podłożu; linka nawinięta na walec schodzi z jego górnego punktu poziomo w prawo i jest ciągnięta siłą F. Oś x skierowana w prawo.",
      intro:"Walec W toczy się bez poślizgu po poziomym płaskim podłożu wzdłuż osi x. Walec jest rozpędzany przez cienką linkę nawiniętą na jego powierzchnię boczną, ciągniętą ze stałą poziomą siłą F. Moment bezwładności walca względem osi symetrii przechodzącej przez środek masy S wynosi I_0 = mR²/2. W kierunku poziomym na walec działają tylko stała siła tarcia statycznego T (nieosiągająca wartości maksymalnej) oraz siła F. Pomijamy inne opory ruchu i masę linki; układ odniesienia jest inercjalny, związany z podłożem.",
      tasks:[
        {...openTask("3.1","Prędkości punktów walca","W pewnej chwili środek masy S walca osiągnął prędkość v_S = 2,5 m/s. Punkt A leży na górze walca (odcinek SA jest pionowy), a punkt B z boku (odcinek SB jest poziomy). Podaj wartości prędkości punktów A i B względem podłoża.",[
          num("v_A",5,"m/s",{"2.5":"To prędkość środka walca. Punkt A ma dodatkowo prędkość ωR ruchu obrotowego, zwróconą tak samo.","0":"To prędkość punktu styku z podłożem, nie punktu na górze walca."},0.02),
          num("v_B",3.54,"m/s",{"5":"Prędkości składowe punktu B są prostopadłe. Złóż je z twierdzenia Pitagorasa.","2.5":"Dodaj prędkość ruchu obrotowego ωR = v_S skierowaną pionowo."},0.02)],2,
          "Przy toczeniu bez poślizgu ωR = v_S. Punkt A: prędkość postępowa i obrotowa mają ten sam zwrot, więc v_A = 2v_S = 5 m/s. Punkt B: prędkość obrotowa jest pionowa, prostopadła do v_S, więc v_B = √2·v_S ≈ 3,5 m/s.",
          ["Wykorzystałem warunek toczenia ωR = v_S.","Złożyłem wektorowo prędkość postępową i obrotową w każdym punkcie."],
          "Prędkość punktu walca to suma wektorowa prędkości środka i prędkości ruchu obrotowego wokół środka.","I.5, I.7, II.1, III.2"),extra:"b2412-2",extraAlt:"Rysunek 2: walec z punktem A na górze (odcinek SA pionowy) i punktem B z prawej strony (odcinek SB poziomy)."},
        sketchTask({...openTask("3.2","Siła tarcia","Wyznacz współrzędną T_x siły tarcia w zależności tylko od wartości F. Na podstawie wyniku zweryfikuj przyjęty zwrot siły tarcia i narysuj siłę tarcia przyłożoną w punkcie C styku walca z podłożem. Współrzędna jest dodatnia, gdy wektor ma zwrot osi x. Wpisz iloraz T_x/F.",[
          num("T_x / F",0.333,"",{"-0.333":"Wartość jest poprawna, ale znak nie. Jeśli z obliczeń wyszło T = −F/3 przy założonym tarciu w lewo, to tarcie ma zwrot przeciwny do założonego, czyli zgodny z osią x.","1":"Tarcie nie równoważy siły F. Zapisz osobno równanie ruchu postępowego i obrotowego.","0.5":"Sprawdź moment siły F względem osi: siła działa na górze walca, jej ramię to R."},0.01)],4,
          "Załóżmy tarcie zgodne z osią x: T_x = T. Ruch postępowy: ma = F + T. Ruch obrotowy względem S: I_{0}ε = R(F − T), z ε = a/R i I_0 = mR²/2: ma/2 = F − T. Stąd F + T = 2(F − T), czyli T = F/3 > 0. Założenie jest poprawne: tarcie w punkcie C ma zwrot osi x (w prawo), T_x = F/3.",
          ["Zapisałem II zasadę dynamiki dla ruchu postępowego i obrotowego.","Użyłem a = εR i I_0 = mR²/2.","Ze znaku wyniku ustaliłem zwrot tarcia i narysowałem je w punkcie C."],
          "Siła F działa na górze walca, a tarcie u dołu. Ich momenty względem S mają przeciwne zwroty, gdy obie siły mają ten sam zwrot.","II.13, II.17, III.2, III.4"),extra:"b2412-3",extraAlt:"Rysunek 3: walec z punktem C styku z podłożem pod środkiem S; linka ciągnięta siłą F w prawo z górnego punktu walca."})
      ]
    },
    cke2:{
      step:"maj 2025",name:"Walce staczające się z równi",source:"Maj 2025 · zadanie 2",...links(2505,6,11),img:"b2505-2",
      alt:"Dwie jednakowe równie o kącie nachylenia β. Na szczycie pierwszej leży pełny walec W1, na szczycie drugiej, na tej samej wysokości, walec W2 wydrążony w środku (pierścień). Oba walce mają promień R.",
      intro:"Dany jest jednorodny pełny walec W1 oraz wydrążony częściowo i osiowosymetrycznie jednorodny walec W2. Oba puszczono swobodnie z tej samej wysokości na równi o kącie nachylenia β; prędkości początkowe były równe zero. Walce staczały się bez poślizgu. Promienie walców są równe: R_1 = R_2 = R, masy też: m_1 = m_2 = m (walce wykonano z różnych materiałów). Momenty bezwładności względem osi walców: I_1 = k_{1}mR² oraz I_2 = k_{2}mR², gdzie k_1 ≠ k_2. Siły tarcia statycznego nie osiągnęły wartości maksymalnych; pomijamy inne opory ruchu.",
      tasks:[
        quiz("2.1","Porównanie walców","Oceń prawdziwość stwierdzeń.",[
          "k_2 > k_1",
          "U podnóża równi całkowite energie kinetyczne walców W1 i W2 są sobie równe.",
          "U podnóża równi wartość prędkości ruchu postępowego walca W1 jest mniejsza od wartości prędkości ruchu postępowego walca W2."
        ],["P","P","F"],2,[
          "Przy tej samej masie i promieniu masa walca W2 jest rozmieszczona dalej od osi, więc jego moment bezwładności jest większy.",
          "Oba walce obniżyły się o tę samą wysokość, a tarcie statyczne nie wykonuje pracy: E_k = mgh dla obu.",
          "mgh = (1 + k)mv²/2, więc v² = 2gh/(1 + k). Mniejsze k_1 daje większą prędkość walca W1."
        ],"Energia mgh dzieli się na energię ruchu postępowego i obrotowego w proporcji zależnej od k.","III.2, III.4, III.5, II.20"),
        openTask("2.2","Przyspieszenie walca","Wyznacz a – wartość przyspieszenia liniowego walca W2 – w zależności tylko od g, kąta β oraz współczynnika k_2. Zapisz równania i przekształcenia. Dla sprawdzenia wpisz a/(g·sin β) dla k_2 = 0,8.",[
          num("a/(g·sin β) dla k_2 = 0,8",0.556,"",{"1":"To przyspieszenie ciała zsuwającego się bez tarcia. Toczący się walec ma też przyspieszenie kątowe.","1.8":"Odwrócono iloraz: a = g·sin β/(1 + k_2).","0.444":"To k_2/(1 + k_2), czyli udział tarcia. Przyspieszenie to 1/(1 + k_2)."},0.005)],4,
          "Ruch postępowy: ma = mg·sin β − T. Ruch obrotowy względem osi: k_{2}mR²·ε = TR, a przy toczeniu bez poślizgu ε = a/R, więc T = k_{2}ma. Stąd ma = mg·sin β − k_{2}ma i a = g·sin β/(1 + k_2). Dla k_2 = 0,8: a/(g·sin β) = 1/1,8 ≈ 0,556.",
          ["Zapisałem równanie ruchu postępowego z siłą tarcia statycznego.","Zapisałem równanie ruchu obrotowego z momentem siły tarcia.","Połączyłem równania przez a = εR i wyznaczyłem a."],
          "Moment względem osi walca daje tylko siła tarcia: siła ciężkości i reakcja przechodzą przez oś lub punkt styku prostopadle do równi.","II.12, II.13, II.23, III.2, III.4, II.20, III.5")
      ]
    },
    cke3:{
      step:"maj 2026",name:"Bloczek i ciężarek",source:"Maj 2026 · zadanie 3",...links(2605,10,15),img:"b2605-3",
      alt:"Bloczek W o promieniu R podwieszony do sufitu. Przez bloczek przerzucono linę: na lewym końcu wisi pionowo ciężarek C, prawy koniec liny schodzi ukośnie w dół pod kątem α do poziomu i jest ciągnięty siłą F.",
      intro:"Bloczek W, będący jednorodnym walcem o masie m_w i promieniu R, podwieszono do sufitu. Przez bloczek przerzucono linę: do jednego końca przymocowano ciężarek C o masie m_c, a do drugiego przyłożono zewnętrzną siłę F skierowaną pod kątem α do poziomu. Moment bezwładności bloczka względem jego osi wynosi I_0 = m_{w}R²/2. Lina jest nierozciągliwa, nieważka i nie ślizga się po bloczku; bloczek obraca się bez tarcia. Przyspieszenie ziemskie oznaczamy g.",
      tasks:[
        pick(quiz("3.1","Siła w równowadze","Ciężarek i bloczek się nie poruszają. Wartość siły F wyraża się wzorem: A. F = m_{c}g  B. F = (m_c + m_w)g  C. F = m_{c}g·cos α  D. F = m_{c}g·sin α",["Wybierz odpowiedź"],["A"],1,[
          "Bloczek nie obraca się, więc momenty sił naciągu obu części liny względem osi się równoważą. Obie siły mają ramię R, więc F = m_{c}g, niezależnie od kąta α."
        ],"Porównaj ramiona obu sił względem osi bloczka: lina jest styczna do bloczka.","I.7, II.13, III.3"),["A","B","C","D"]),
        openTask("3.2","Siła przy ruchu bloczka","Bloczek się obraca, a ciężarek porusza się pionowo w dół z przyspieszeniem o wartości a = g/2. Wyznacz F w zależności tylko od g, m_c i m_w. Zapisz równania i przekształcenia. Dla sprawdzenia wpisz F w niutonach dla m_c = 2 kg, m_w = 2 kg i g = 9,81 m/s².",[
          num("F dla m_c = m_w = 2 kg",4.905,"N",{"9.81":"To wartość siły naciągu liny po stronie ciężarka (m_{c}g/2). Bloczek ma moment bezwładności, więc siły po obu stronach liny się różnią.","19.62":"To siła w równowadze. Ciężarek przyspiesza, więc naciąg liny jest mniejszy od m_{c}g.","14.715":"Sprawdź znak w równaniu ruchu obrotowego: moment siły F hamuje obrót."},0.01)],4,
          "Ciężarek: m_{c}a = m_{c}g − F_n, więc F_n = m_{c}g/2. Bloczek: I_{0}ε = RF_n − RF, a ε = a/R: (m_{w}R²/2)·(g/2R) = R(F_n − F), czyli F = F_n − m_{w}g/4 = g(m_c − m_w/2)/2. Dla m_c = m_w = 2 kg: F = 9,81·(2 − 1)/2 ≈ 4,9 N.",
          ["Zapisałem II zasadę dynamiki dla ciężarka.","Zapisałem II zasadę dynamiki dla ruchu obrotowego bloczka z momentami obu sił.","Użyłem ε = a/R i I_0 = m_{w}R²/2."],
          "Siła naciągu liny jest różna po obu stronach bloczka, gdy bloczek ma moment bezwładności i przyspiesza kątowo.","II.12, II.13, III.2, III.4, II.20, III.5")
      ]
    },
    cke4:{
      step:"Informator 4",name:"Kołowrót z dwoma ciężarkami",source:"Informator CKE · zadanie 4",...links("INF",24,25),img:"b-inf4",
      alt:"Rysunek 1: dwa połączone współosiowo walce – węższy o promieniu R_1 i masie M_1, szerszy o promieniu R_2 i masie M_2; na każdym nawinięty sznurek z ciężarkiem m_1 i m_2. Rysunek 2 (widok z boku): sznurek z m_1 schodzi z lewej strony walca R_1, a sznurek z m_2 z prawej strony walca R_2.",
      intro:"Dwa jednorodne walce połączono na sztywno tak, że tworzą bryłę obrotową, która może się obracać wokół nieruchomej poziomej osi symetrii. Na walec o promieniu R_1 = 5 cm i masie M_1 = 3 kg nawinięto sznurek z ciężarkiem m_1 = 2 kg, a na walec o promieniu R_2 = 12 cm i masie M_2 = 8 kg – sznurek z ciężarkiem m_2 = 1 kg. Kierunki nawinięcia na oba walce są przeciwne. W chwili początkowej układ jest nieruchomy, potem zostaje odblokowany. Pomiń opory ruchu oraz masę i grubość sznurków. Moment bezwładności jednorodnego walca wynosi MR²/2; g = 9,81 m/s².",
      tasks:[
        {...quiz("4.1","Kierunek ruchu","Ustal, czy ciężarek o masie m_1 zacznie opadać czy się wznosić. Uzasadnij odpowiedź, porównując momenty sił.",[
          "Ciężarek o masie m_1: A – zacznie opadać, B – zacznie się wznosić."
        ],["B"],1,[
          "W chwili startu momenty sił naciągu są równe m_{1}gR_1 ≈ 0,98 N·m i m_{2}gR_2 ≈ 1,18 N·m. Większy jest moment po stronie m_2, więc m_2 zacznie opadać, a cięższy ciężarek m_1 – wznosić się."
        ],"O kierunku obrotu decyduje porównanie momentów sił, a nie mas ciężarków.","III.2, III.3"),rowChoices:[["A","B"]]},
        openTask("4.2","Przyspieszenie ciężarka","Oblicz wartość przyspieszenia ciężarka o masie m_1. Zapisz obliczenia.",[
          num("a_1",0.12,"m/s²",{"0.29":"To przyspieszenie ciężarka m_2 (a_2 = εR_2). Ciężarek m_1 wisi na walcu o promieniu R_1.","0.16":"Pominięto ciężarki w bilansie bezwładności: do I dodaj m_{1}R_1² i m_{2}R_2².","0.065":"Moment bezwładności walca to MR²/2, a nie MR²."},0.006)],4,
          "Równania: Iε = R_{2}F_2 − R_{1}F_1, m_{2}a_2 = m_{2}g − F_2, m_{1}a_1 = F_1 − m_{1}g, przy a_1 = εR_1, a_2 = εR_2. I = M_{1}R_1²/2 + M_{2}R_2²/2 ≈ 0,0614 kg·m². ε = g(m_{2}R_2 − m_{1}R_1)/(I + m_{1}R_1² + m_{2}R_2²) = 9,81·0,02/0,0808 ≈ 2,43 rad/s². a_1 = εR_1 ≈ 0,12 m/s².",
          ["Zapisałem równanie ruchu obrotowego kołowrotu i dwa równania ruchu ciężarków.","Powiązałem przyspieszenia ciężarków z ε przez promienie walców.","Obliczyłem moment bezwładności jako sumę momentów obu walców."],
          "Ciężarki mają różne przyspieszenia liniowe, ale wspólne przyspieszenie kątowe kołowrotu.","II.9, II.11, III.3, III.4")
      ]
    }
  }
);
