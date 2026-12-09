const CKE = {
  2412:["https://egzaminy.gov.pl/pliki/26799/608644e4d998b3bd0527064546fce852e3dc95b2b14c8994fb3c24f01a83f52c","https://egzaminy.gov.pl/pliki/26798/120b7c048ad3a7cf25a39e138e4d0ed912e6a1fa24f6d7f6939df930c553a626"],
  2505:["https://egzaminy.gov.pl/pliki/6208/38289452ea93e53835578553c12713962139d41ce5d3942df1ab29fe6082c9ff","https://egzaminy.gov.pl/pliki/6210/db0f149c45278a4c119bd79fd3ae9db6093c51dc75bf0e059774a50740ecb006"],
  2601:["https://egzaminy.gov.pl/pliki/29756/06a05af4beba75e804a7079386b6f68f31cd092d980961c159378f7752b64832","https://egzaminy.gov.pl/pliki/29755/b8d4bcc5cb7d48612173c6d4e3d17e27ad748e8d40c5457f2795d00ec3828430"],
  2605:["https://egzaminy.gov.pl/pliki/5948/697b5fd85d09a542f44987a9a4da5def56779e3dcf2fadd8834faea04277d0ab","https://egzaminy.gov.pl/pliki/5950/ee19cce509c3fffb17b0dd0d237a1ed12ccaf16f964fe3920fc4dee21e00c492"],
  INF:["https://bip.cke.gov.pl/attachments/download/10000","https://bip.cke.gov.pl/attachments/download/10000"]
};
const links = (sheet,paperPage,keyPage) => ({paper:`${CKE[sheet][0]}#page=${paperPage}`,key:`${CKE[sheet][1]}#page=${keyPage}`});
const S2506 = "MFAP-R0-100-2506 · termin dodatkowy 2025", S2606 = "MFAP-R0-100-2606 · termin dodatkowy 2026";
const pick = (task,choices,extra,extraAlt) => ({...task,choices,single:true,...(extra?{extra,extraAlt}:{})});
const rows = (task,rowChoices) => ({...task,rowChoices});
const sketchTask = task => ({...task,drawing:"grid"});

bundles.push(
  {
    section:"Mechanika",title:"Ruch prostoliniowy i rzuty",code:"M1",icon:"x(t)",tag:"Kinematyka",transfer:"",
    cke:{
      step:"czerwiec 2025",name:"Wykres położenia ciała",source:"Czerwiec 2025 · zadanie 1",sheet:S2506,img:"m2506-1",
      alt:"Wykres 1: współrzędna x w metrach od czasu w sekundach. Parabola od 4 m w chwili 0 s do 20 m w chwili 2 s, potem do 16 m w chwili 3 s; dalej odcinek prosty do 0 m w chwili 5 s.",
      intro:"Ciało C porusza się wzdłuż osi x. Zależność współrzędnej położenia od czasu opisują równania: x(t) = 4 + 16t − 4t² dla 0 s ≤ t ≤ 3 s oraz x(t) = 40 − 8t dla 3 s < t ≤ 5 s. Wszystkie wielkości wyrażono w jednostkach podstawowych układu SI. Wykres 1 przedstawia zależność x(t) dla 0 s ≤ t ≤ 5 s.",
      tasks:[
        openTask("1.1","Droga i przemieszczenie","Drogę przebytą przez ciało od t = 0 s do t = 5 s oznaczamy s_C, wektor przemieszczenia w tym czasie Δx_C, a czas ruchu Δt_C. Podaj s_C oraz wartość wektora Δx_C/Δt_C.",[
          num("Droga s_C",36,"m",{"4":"To wartość przemieszczenia, a nie droga. Ciało zawraca w chwili t = 2 s.","16":"Policzono tylko ruch do chwili zawrócenia. Dodaj drogę powrotną z 20 m do 0 m.","20":"Policzono tylko ruch powrotny. Dodaj drogę z 4 m do 20 m."}),
          num("|Δx_C/Δt_C|",0.8,"m/s",{"7.2":"To iloraz drogi i czasu. Polecenie dotyczy wektora przemieszczenia.","-0.8":"Polecenie pyta o wartość wektora, więc podaj liczbę dodatnią."},0.01)],2,
          "Do t = 2 s ciało przesuwa się z 4 m do 20 m (16 m), potem wraca z 20 m do 0 m (20 m), więc s_C = 36 m. Przemieszczenie wynosi 0 m − 4 m = −4 m, więc |Δx_C/Δt_C| = 4 m / 5 s = 0,8 m/s.",
          ["Uwzględniłem zawrócenie ciała w chwili 2 s.","Przemieszczenie obliczyłem z położenia początkowego i końcowego."],
          "Ciało zawraca w wierzchołku paraboli. Droga sumuje oba odcinki ruchu, a przemieszczenie zależy tylko od położenia początkowego i końcowego.","I.7, II.2–II.3"),
        quiz("1.2","Ruch w chwili t = 1 s","Oceń prawdziwość stwierdzeń. W chwili t = 1 s",[
          "wartość przyspieszenia ciała C jest równa 16 m/s².",
          "wartość prędkości ciała C jest równa 16 m/s.",
          "położenie ciała C ma współrzędną 16 m."
        ],["F","F","P"],2,[
          "Z x(t) = 4 + 16t − 4t² wynika a_x = −8 m/s², więc wartość przyspieszenia to 8 m/s².",
          "v_x(t) = 16 − 8t, więc w chwili 1 s prędkość ma wartość 8 m/s. 16 m/s to prędkość początkowa.",
          "x(1 s) = 4 + 16 − 4 = 16 m."
        ],"Porównaj równanie x(t) z ogólnym wzorem x = x_0 + v_{0}t + at²/2.","I.7, II.4, II.6"),
        sketchTask(openTask("1.3","Wykres prędkości","Współrzędną prędkości ciała oznaczamy v_x. Dodatnia v_x oznacza zwrot prędkości zgodny ze zwrotem osi x. Narysuj zależność v_x od czasu dla 0 s ≤ t ≤ 5 s i wpisz odczytane z niej wartości.",[
          num("v_x w chwili 0 s",16,"m/s"),
          num("v_x w chwili 2 s",0,"m/s",{},0.01),
          num("v_x dla 3 s < t ≤ 5 s",-8,"m/s",{"8":"Po zawróceniu ciało porusza się przeciwnie do zwrotu osi x, więc v_x jest ujemne."})],2,
          "Dla 0–3 s: v_x = 16 − 8t, czyli odcinek prostej od 16 m/s do −8 m/s, przecinający oś czasu w chwili 2 s. Dla 3–5 s: x = 40 − 8t, więc v_x = −8 m/s (odcinek poziomy).",
          ["Pierwszy odcinek wykresu jest prostą malejącą od 16 m/s.","Drugi odcinek jest poziomy na wartości −8 m/s."],
          "Prędkość to tempo zmiany położenia. Dla x = x_0 + v_{0}t + at²/2 zachodzi v_x = v_0 + at.","I.7, II.4–II.5"))
      ]
    },
    cke2:{
      step:"maj 2026",name:"Rzut pionowy z wysokości h_0",source:"Maj 2026 · zadanie 1",...links(2605,4,3),img:"m2605-1",
      alt:"Wykres wysokości h od czasu t: parabola od punktu A = (0; h_0) przez wierzchołek W = (0,8; h_max) do punktu B = (1,8; 0).",
      intro:"W chwili t_0 = 0 s z wysokości h_0 nad podłożem wyrzucono pionowo w górę ciało C z prędkością o wartości v_0. Ciało wzniosło się na wysokość h_max i spadło na podłoże. Przyjmij, że ruch odbywa się w komorze próżniowej, bez działania sił oporu, w inercjalnym układzie odniesienia i jednorodnym polu grawitacyjnym, a g = 9,81 m/s². Wykres przedstawia h(t) od chwili t_0 do uderzenia w podłoże.",
      tasks:[
        quiz("1.1","Przyspieszenie i czas ruchu","Analizujemy ruch ciała C od chwili t_0 do uderzenia w podłoże. Oceń prawdziwość stwierdzeń.",[
          "Przyspieszenie ciała C zależy od jego masy.",
          "Czas trwania ruchu ciała C zależy od v_0."
        ],["F","P"],1,[
          "Bez oporów każde ciało porusza się z przyspieszeniem g, niezależnie od masy.",
          "Większa prędkość początkowa oznacza wyższe wzniesienie i dłuższy lot."
        ],"Zapisz II zasadę dynamiki dla ciała, na które działa tylko siła grawitacji.","I.7, II.4, II.16"),
        openTask("1.2","Prędkość początkowa","Oblicz v_0. Zapisz obliczenia.",[num("v_0",7.85,"m/s",{"15.7":"W chwili 0,8 s ciało osiąga punkt najwyższy, a nie wraca na wysokość początkową.","9.81":"Prędkość maleje do zera po 0,8 s, a nie po 1 s."},0.05)],2,
          "W punkcie W prędkość jest równa zeru, więc v_0 = g·t_W = 9,81 m/s² · 0,8 s ≈ 7,85 m/s.",
          ["Wykorzystałem zerową prędkość w punkcie najwyższym.","Odczytałem z wykresu chwilę t_W = 0,8 s."],
          "Co dzieje się z prędkością ciała w punkcie W?","I.7, II.4, II.6, II.16"),
        openTask("1.3","Wysokość początkowa","Oblicz h_0. Zapisz obliczenia.",[num("h_0",1.77,"m",{"4.91":"To h_max. Odejmij od niej wzniesienie od punktu A do punktu W.","3.14":"To wzniesienie od A do W. Oblicz h_max i odejmij od niej tę wartość."},0.05)],3,
          "Spadek z W do B trwa 1,8 s − 0,8 s = 1,0 s, więc h_max = g·(1,0 s)²/2 ≈ 4,905 m. Wzniesienie od A do W: g·(0,8 s)²/2 ≈ 3,139 m. h_0 ≈ 4,905 m − 3,139 m ≈ 1,77 m. Klucz CKE podaje h_0 ≈ 1,8 m.",
          ["Obliczyłem h_max ze spadku swobodnego z W do B.","Obliczyłem wzniesienie od A do W.","Odjąłem te wielkości."],
          "Podziel ruch na wznoszenie od A do W i spadek swobodny od W do B.","I.7, II.4, II.6, II.16")
      ]
    },
    cke3:{
      step:"maj 2025",name:"Rzuty w komorze próżniowej",source:"Maj 2025 · zadanie 1",...links(2505,4,3),img:"m2505-1",
      alt:"Układ współrzędnych w metrach: z punktu A = (0; 12) kulka rzucona poziomo z prędkością v_{0A}, z punktu B = (6; 0) kulka rzucona pionowo w górę z prędkością v_{0B}. Tory spotykają się w punkcie C = (6; y_C).",
      intro:"Rzuty wykonano w doświadczalnej komorze próżniowej. Przyjmij, że ruchy odbywają się bez działania sił oporu, w inercjalnym układzie odniesienia i jednorodnym polu grawitacyjnym, ciała są punktami materialnymi, podłoże jest poziome, a g = 9,81 m/s².",
      tasks:[
        quiz("1.1","Rzut poziomy","W chwili t_0 rzucono poziomo kulkę K z pewnej wysokości. Analizujemy jej ruch do chwili t_k uderzenia o podłoże. Oceń prawdziwość stwierdzeń.",[
          "Wartość prędkości kulki K rośnie wprost proporcjonalnie do czasu mierzonego od chwili t_0.",
          "Wektor przyspieszenia kulki K podczas jej ruchu ma stałą wartość.",
          "Czas ruchu kulki K od t_0 do t_k zależy od v_0 – wartości prędkości początkowej kulki."
        ],["F","P","F"],2,[
          "Wartość prędkości to √(v_0² + g²t²). Rośnie, ale nie proporcjonalnie do t, bo v_0 ≠ 0.",
          "Przez cały ruch przyspieszenie jest równe g.",
          "Czas spadania zależy tylko od wysokości: t = √(2h/g)."
        ],"Rozłóż ruch na poziomy jednostajny i pionowy jednostajnie przyspieszony.","I.7, II.3, II.7"),
        openTask("1.2","Spotkanie kulek","Z punktu A w chwili t_0 = 0 s rzucono poziomo kulkę K_A z prędkością v_{0A} = 8 m/s. W tej samej chwili z punktu B rzucono pionowo w górę kulkę K_B z prędkością v_{0B}. Kulki zderzyły się w punkcie C. Współrzędne w metrach: A = (0; 12), B = (6; 0), C = (6; y_C). Dane są dokładne. Oblicz v_{0B}. Zapisz obliczenia.",[num("v_{0B}",16,"m/s",{},0.05)],3,
          "K_A dociera do x = 6 m po t = 6 m / 8 m/s = 0,75 s. Wtedy y_C = 12 m − g·t²/2 ≈ 9,24 m. Dla K_B: y_C = v_{0B}·t − g·t²/2. Człony g·t²/2 się redukują, więc v_{0B}·0,75 s = 12 m i v_{0B} = 16 m/s.",
          ["Wyznaczyłem czas spotkania z ruchu poziomego K_A.","Zapisałem współrzędną y obu kulek w chwili spotkania.","Przyrównałem współrzędne i obliczyłem v_{0B}."],
          "Czas spotkania wyznacz z ruchu poziomego kulki K_A.","I.7, II.4, II.7, II.16")
      ]
    },
    cke4:{
      step:"czerwiec 2026",name:"Dwa rzuty poziome",source:"Czerwiec 2026 · zadanie 1",sheet:S2606,img:"m2606-1",
      alt:"Dwa pionowe słupy S_A i S_B w odległości d. Z wierzchołka niższego słupa S_A kulka K_A rzucona poziomo w prawo, z wierzchołka wyższego S_B kulka K_B rzucona poziomo w lewo. Obie spadają w punkcie P między słupami.",
      intro:"Dwa słupy S_A i S_B znajdują się w doświadczalnej komorze próżniowej. Ze słupa S_A rzucono kulkę K_A, a ze słupa S_B kulkę K_B. Prędkości początkowe obu kulek były poziome, skierowane w stronę przeciwnego słupa. Obie kulki upadły w tym samym punkcie P. Dane: d = 4,8 m, h_A = 5,0 m, h_B = 7,2 m, v_{0A} = 3,0 m/s, g = 9,8 m/s². Kulki poruszają się bez oporów, w inercjalnym układzie odniesienia i jednorodnym polu grawitacyjnym; są punktami materialnymi, a podłoże jest poziome.",
      tasks:[
        quiz("1.1","Czasy lotu kulek","Oceń prawdziwość stwierdzeń.",[
          "Czas lotu kulki K_A od wyrzucenia do uderzenia w podłoże w punkcie P jest krótszy od czasu lotu kulki K_B.",
          "Składowa pozioma przyspieszenia kulki K_A od wyrzucenia do uderzenia w podłoże jest różna od zera."
        ],["P","F"],1,[
          "Czas spadania t = √(2h/g) rośnie z wysokością, a h_A < h_B.",
          "Jedyną siłą jest siła grawitacji, więc przyspieszenie jest pionowe."
        ],"Od czego zależy czas spadania w rzucie poziomym?","II.3, II.7, II.16"),
        openTask("1.2","Prędkość kulki K_B","Oblicz v_{0B} – wartość prędkości początkowej kulki K_B. Zapisz obliczenia.",[num("v_{0B}",1.46,"m/s",{},0.03)],4,
          "t_A = √(2h_A/g) ≈ 1,01 s, więc K_A przebywa poziomo x_A = 3,0 m/s · 1,01 s ≈ 3,03 m. K_B musi przebyć 4,8 m − 3,03 m ≈ 1,77 m w czasie t_B = √(2h_B/g) ≈ 1,21 s. v_{0B} ≈ 1,77 m / 1,21 s ≈ 1,46 m/s.",
          ["Obliczyłem czasy spadania obu kulek.","Wyznaczyłem zasięg kulki K_A.","Zasięg kulki K_B to d − x_A.","Podzieliłem zasięg K_B przez czas jej lotu."],
          "Punkt P dzieli odległość d na zasięgi obu kulek.","I.7, II.4, II.7, II.16")
      ]
    }
  },
  {
    section:"Mechanika",title:"Zasady dynamiki",code:"M2",icon:"F = ma",tag:"Siły i pęd w ruchu prostoliniowym",transfer:"",
    cke:{
      step:"styczeń 2026",name:"Wykres pędu ciała",source:"Styczeń 2026 · zadanie 1",...links(2601,4,3),img:"m2601-1",
      alt:"Wykres składowej pędu p_x w kg·m/s od czasu w sekundach: liniowy wzrost od 30 w chwili 0 s do 70 w chwili 8 s, potem liniowy spadek do 10 w chwili 12 s.",
      intro:"Ciało C o masie m = 4,0 kg porusza się wzdłuż osi x w inercjalnym układzie odniesienia. Wykres przedstawia zależność składowej p_x pędu ciała od czasu. Od t = 0 s do t = 8 s na ciało działa siła wypadkowa F_W1, a od t = 8 s do t = 12 s siła wypadkowa F_W2. Siła F_W2 jest wypadkową sił F_3 i F_4 skierowanych wzdłuż osi x. Siła F_3 ma wartość 20 N i zwrot zgodny ze zwrotem osi x, a siła F_4 zwrot przeciwny.",
      tasks:[
        pick(quiz("1.1","Przyspieszenie z wykresu pędu","Przyspieszenie ciała C podczas ruchu od t = 0 s do t = 8 s ma wartość: A. 1,25 m/s²  B. 2,19 m/s²  C. 5,0 m/s²  D. 8,75 m/s²",["Wybierz odpowiedź"],["A"],1,[
          "a = Δp_x/(mΔt) = (70 − 30) kg·m/s / (4,0 kg · 8 s) = 1,25 m/s²."
        ],"Siła wypadkowa to tempo zmiany pędu: F = Δp/Δt.","I.7, II.6, II.14"),["A","B","C","D"]),
        rows(quiz("1.2","Siła F_W2","Dokończ zdanie. Wybierz A albo B oraz 1 albo 2.",[
          "Siła wypadkowa F_W2 ma zwrot: A – zgodny ze zwrotem prędkości ciała C, B – przeciwny do zwrotu prędkości ciała C,",
          "a wartość tej siły jest: 1 – większa od wartości siły F_W1, 2 – mniejsza od wartości siły F_W1."
        ],["B","1"],1,[
          "Od 8 s do 12 s pęd maleje, ale p_x pozostaje dodatni. Ciało porusza się zgodnie z osią x, a siła działa przeciwnie.",
          "F_W1 = 40/8 = 5 N, a F_W2 = 60/4 = 15 N."
        ],"Porównaj nachylenia obu odcinków wykresu p_x(t).","I.7, II.5, II.14"),[["A","B"],["1","2"]]),
        openTask("1.3","Siła F_4","Oblicz wartość siły F_4. Zapisz obliczenia.",[num("F_4",35,"N",{"15":"To wartość siły wypadkowej F_W2. Siła F_4 jest jedną z jej składowych.","5":"To wartość siły F_W1. Potrzebna jest siła działająca od 8 s do 12 s.","-35":"Polecenie pyta o wartość siły, więc podaj liczbę dodatnią."})],3,
          "F_W2,x = Δp_x/Δt = (10 − 70) kg·m/s / 4 s = −15 N. Z F_3 − F_4 = −15 N wynika F_4 = 20 N + 15 N = 35 N.",
          ["Obliczyłem F_W2 z wykresu pędu.","Zapisałem F_W2 jako wypadkową F_3 i F_4 z uwzględnieniem zwrotów.","Obliczyłem F_4."],
          "Najpierw wyznacz F_W2 ze zmiany pędu, potem rozpisz ją na F_3 i F_4.","I.7, II.5, II.12, II.14"),
        openTask("1.4","Droga ciała","Oblicz drogę, jaką przebyło ciało C od t_0 = 0 s do t = 12 s. Zapisz obliczenia.",[num("Droga",140,"m",{"560":"To pole pod wykresem pędu. Podziel pęd przez masę, aby otrzymać prędkość."})],2,
          "v_x = p_x/m: od 7,5 m/s do 17,5 m/s (0–8 s) i od 17,5 m/s do 2,5 m/s (8–12 s). Prędkość nie zmienia znaku, więc droga jest polem pod wykresem v_x(t): 8 s · (7,5 + 17,5)/2 m/s + 4 s · (17,5 + 2,5)/2 m/s = 100 m + 40 m = 140 m.",
          ["Przeliczyłem pęd na prędkość.","Policzyłem drogę na obu odcinkach i dodałem."],
          "Zamień wykres pędu na wykres prędkości. Droga to pole pod wykresem prędkości.","I.7, II.5–II.6, II.14")
      ]
    },
    cke2:{
      step:"czerwiec 2025",name:"Klocek na wadze",source:"Czerwiec 2025 · zadanie 2",sheet:S2506,img:"m2506-2",
      alt:"Rysunek 1: klocek na wadze stojącej na poziomej ławce, wskazanie m_1. Rysunek 2: waga z klockiem na ławce nachylonej pod kątem α, wskazanie m_2.",
      intro:"Waga wskazuje wartość siły działającej na nią prostopadle do jej powierzchni, podzieloną przez g. Wagę ustawiono na poziomej ławce i położono na niej klocek: waga wskazała m_1. Następnie ławkę nachylono pod kątem α do poziomu i ponownie położono na wadze ten sam klocek: waga wskazała m_2. Waga i klocek pozostały nieruchome. W układzie inercjalnym na klocek działają trzy siły: siła tarcia statycznego F_t, siła grawitacji F_g i siła reakcji wagi F_r.",
      tasks:[
        sketchTask({...openTask("2.1","Siły działające na klocek","Na diagramie punkt S jest reprezentacją klocka, a długość boku kratki odpowiada umownej jednostce siły. Siłę grawitacji F_g już narysowano. Narysuj siłę tarcia F_t oraz siłę reakcji wagi F_r przyłożone w punkcie S. Zachowaj kierunki, zwroty oraz dokładne długości wektorów. Wpisz długości obu wektorów.",[
          num("Długość F_r",8,"kratek",{},0.01),num("Długość F_t",3,"kratek",{},0.01)],2,
          "Klocek spoczywa, więc F_t + F_r + F_g = 0. Składowa F_g prostopadła do równi ma 8 kratek, a składowa wzdłuż równi 3 kratki. F_r: 8 kratek, prostopadle do równi, zwrot od równi. F_t: 3 kratki, równolegle do równi, zwrot w górę równi.",
          ["Rozłożyłem F_g na składowe wzdłuż równi i prostopadłą do niej.","F_r równoważy składową prostopadłą, F_t – składową równoległą."],
          "Klocek spoczywa, więc suma trzech sił jest równa zeru. Rozłóż F_g na składowe w układzie związanym z równią.","I.6, II.11, II.13, II.17"),extra:"m2506-2d",extraAlt:"Diagram: kratka obrócona zgodnie z nachyloną ławką, punkt S na klocku i wektor siły grawitacji F_g skierowany pionowo w dół."}),
        rows(quiz("2.2","Wskazania wagi","Dokończ zdanie. Wybierz A, B albo C oraz uzasadnienie 1, 2 albo 3.",[
          "Wskazania wagi spełniają relację: A – m_1 > m_2, B – m_1 = m_2, C – m_1 < m_2,",
          "ponieważ po nachyleniu ławki wartość siły nacisku klocka na wagę: 1 – zwiększyła się, 2 – nie zmieniła się, 3 – zmniejszyła się."
        ],["A","3"],1,[
          "Waga mierzy siłę prostopadłą do swojej powierzchni. Na równi jest to mg cos α < mg.",
          "Nacisk zmalał z mg do mg cos α."
        ],"Która składowa siły grawitacji jest równoważona przez reakcję wagi?","I.7, II.11, II.13"),[["A","B","C"],["1","2","3"]]),
        quiz("2.3","Tarcie przy rosnącym kącie","Kąt nachylenia α ławki rośnie, a waga oraz klocek o masie m nie poruszają się względem ławki. Oceń prawdziwość stwierdzeń.",[
          "Wartość siły tarcia statycznego między wagą a klockiem wyraża się wzorem F_t = mg sin α.",
          "Wartość siły tarcia statycznego między wagą a klockiem maleje."
        ],["P","F"],1,[
          "Tarcie statyczne równoważy składową siły grawitacji wzdłuż równi, równą mg sin α.",
          "sin α rośnie wraz z α, więc siła tarcia rośnie."
        ],"Klocek spoczywa: tarcie statyczne ma taką wartość, jaka jest potrzebna do równowagi.","I.7, II.11, II.13")
      ]
    }
  },
  {
    section:"Mechanika",title:"Ruch po okręgu",code:"M3",icon:"ω",tag:"Ruch obrotowy i siła dośrodkowa",transfer:"",
    cke:{
      step:"grudzień 2024",name:"Obracająca się platforma",source:"Grudzień 2024 · zadanie 1",...links(2412,4,3),img:"m2412-1",
      alt:"Rysunek 1: platforma w kształcie koła o środku S, punkt P na brzegu i wektor prędkości v styczny do okręgu. Rysunek 2: ta sama platforma z punktem P oraz przerywanymi liniami pomocniczymi wzdłuż promienia i stycznej.",
      intro:"W chwili t_0 = 0 s nieruchoma, sztywna platforma w kształcie koła o środku S zaczyna obracać się wokół osi prostopadłej do platformy i przechodzącej przez S. Do chwili t_1 = 8 s platforma obraca się ze stałym przyspieszeniem kątowym ε i wykonuje w tym czasie dokładnie jeden obrót. W chwili t_1 uzyskuje prędkość kątową ω, z którą dalej obraca się jednostajnie. Promień platformy R = 4 m.",
      tasks:[
        sketchTask(openTask("1.1","Przyspieszenie punktu na brzegu","Ruch platformy jest jednostajnie przyspieszony. Na rysunku 1 narysowano wektor prędkości v punktu P na brzegu platformy. Na rysunku 2 narysuj składową styczną a_s oraz składową dośrodkową a_r przyspieszenia punktu P, a następnie wyznacz graficznie i narysuj wektor a. Podpisz wektory. Długości składowych mogą być umowne. Opisz konstrukcję w polu poniżej.",[],2,
          "a_s leży na stycznej w punkcie P i ma zwrot zgodny z v (ruch przyspieszony). a_r leży na promieniu PS i jest zwrócona do środka S. Wektor a to przekątna prostokąta zbudowanego na a_s i a_r.",
          ["a_s ma kierunek i zwrot prędkości.","a_r jest skierowana do środka S.","a wyznaczyłem regułą równoległoboku."],
          "Składowa styczna zmienia wartość prędkości, a dośrodkowa jej kierunek.","I.5–I.6, II.11")),
        quiz("1.2","Punkty obracającej się platformy","Oceń prawdziwość stwierdzeń. W chwili t = 5 s",[
          "wszystkie punkty platformy różne od punktu S mają takie samo przyspieszenie kątowe.",
          "największą wartość prędkości liniowej mają punkty leżące na brzegu platformy.",
          "wszystkie punkty platformy mają tę samą wartość przyspieszenia dośrodkowego."
        ],["P","P","F"],2,[
          "Bryła sztywna obraca się jako całość: wszystkie punkty mają tę samą prędkość kątową i to samo przyspieszenie kątowe.",
          "v = ωr, więc największa prędkość liniowa jest na brzegu.",
          "a_r = ω²r zależy od odległości od osi obrotu."
        ],"Które wielkości są wspólne dla całej bryły, a które zależą od odległości od osi?","I.7, II.9, II.11"),
        openTask("1.3","Liczba obrotów","Oblicz, ile obrotów wykona platforma w czasie Δt = 60 s, liczonym od chwili t_0 = 0 s. Zapisz obliczenia.",[num("Liczba obrotów",14,"",{"7.5":"Przyjęto okres 8 s przez cały czas. Po chwili t_1 prędkość kątowa jest stała i dwa razy większa od średniej z pierwszych 8 s.","13":"To obroty po chwili t_1. Dodaj jeden obrót z pierwszych 8 s.","15":"Ruch jednostajny trwa 60 s − 8 s = 52 s, a nie 60 s."},0.01)],3,
          "Jeden obrót w ruchu jednostajnie przyspieszonym: 2π = ε·(8 s)²/2, więc ε = π/16 rad/s² i ω = ε·8 s = π/2 rad/s. Okres T = 2π/ω = 4 s. W pozostałych 52 s platforma wykonuje 52/4 = 13 obrotów. Razem 14 obrotów.",
          ["Wyznaczyłem ε i ω z pierwszego etapu ruchu.","Obliczyłem liczbę obrotów w ruchu jednostajnym.","Dodałem obrót z pierwszego etapu."],
          "Podziel ruch na dwa etapy. Średnia prędkość kątowa w pierwszym etapie to ω/2.","I.7, II.8, II.11")
      ]
    },
    cke2:{
      step:"maj 2026",name:"Ruch po okręgu w płaszczyźnie pionowej",source:"Maj 2026 · zadanie 2",...links(2605,6,10),img:"m2605-2",
      alt:"Ciało B na nici o długości l porusza się po okręgu o środku S w płaszczyźnie pionowej; obok strzałka przyspieszenia ziemskiego g skierowana w dół.",
      intro:"Do końca nierozciągliwej nici o długości l zamocowano niewielkie ciało B o masie m. Drugi koniec nici jest nieruchomy w punkcie S. Ciało B porusza się po okręgu o środku S w płaszczyźnie pionowej. Działają na nie tylko siła grawitacji F_g i siła reakcji nici F_n. Pomijamy opory ruchu i masę nici, ciało traktujemy jako punkt materialny, układ odniesienia jest inercjalny, a pole grawitacyjne jednorodne.",
      tasks:[
        sketchTask({...openTask("2.1","Środek okręgu","Na rysunku przedstawiono wektory prędkości v_1 i v_2 ciała B w dwóch różnych chwilach. Długość boku kratki odpowiada umownej jednostce odległości. Wyznacz konstrukcyjnie środek S okręgu i podaj długość l promienia w jednostkach kratki. Środek S leży w punkcie kratowym.",[num("l",10,"kratek",{},0.01)],2,
          "Promień w punkcie ruchu jest prostopadły do prędkości. Proste prostopadłe do v_1 i v_2, poprowadzone przez początki wektorów, przecinają się w punkcie S. Odległość S od obu punktów wynosi 10 kratek.",
          ["Narysowałem proste prostopadłe do obu wektorów prędkości.","Środek okręgu leży na przecięciu tych prostych."],
          "Prędkość w ruchu po okręgu jest styczna do okręgu, a styczna jest prostopadła do promienia.","I.5–I.6, II.11"),extra:"m2605-2r",extraAlt:"Kratka z dwoma wektorami: v_1 poziomy, skierowany w prawo, w górnej części; v_2 skierowany w lewo i w górę, w lewej dolnej części."}),
        pick(quiz("2.2","Siły w najniższym punkcie","Na którym rysunku (A–D) prawidłowo przedstawiono siły działające na ciało B, gdy przechodzi ono przez najniższe położenie?",["Wybierz rysunek"],["B"],1,[
          "W najniższym punkcie wypadkowa F_n − F_g jest siłą dośrodkową skierowaną do S, więc F_n > F_g, a obie siły leżą na pionie."
        ],"Siła wypadkowa w ruchu po okręgu jest skierowana do środka.","I.7, II.11–II.13"),["A","B","C","D"],"m2605-2o","Cztery rysunki A–D: ciało w najniższym punkcie okręgu z siłami F_n i F_g. A: F_g > F_n, F_n w górę. B: F_n > F_g, F_n w górę. C: F_g = F_n, obie w dół. D: F_n = F_g, F_n w górę."),
        openTask("2.3","Stosunek sił reakcji nici","Siła F_n zmienia wartość podczas ruchu. Największą wartość oznaczamy F_n max, a najmniejszą F_n min. Iloraz największej i najmniejszej wartości prędkości ciała wynosi v_max/v_min = √3. Oblicz iloraz F_n max/F_n min. Zapisz obliczenia.",[num("F_n max / F_n min",7,"",{"3":"To stosunek kwadratów prędkości. W najniższym punkcie F_n dodatkowo równoważy siłę grawitacji, a w najwyższym siła grawitacji pomaga ją zastąpić."},0.05)],4,
          "Na dole: F_n max − mg = m·v_max²/l. Na górze: F_n min + mg = m·v_min²/l. Z zasady zachowania energii: v_max² = v_min² + 4gl. Przy v_max² = 3v_min² wychodzi v_min² = 2gl, więc F_n min = mg, a F_n max = mg + 6mg = 7mg. Iloraz wynosi 7.",
          ["Zapisałem równanie ruchu w najniższym punkcie.","Zapisałem równanie ruchu w najwyższym punkcie.","Zastosowałem zasadę zachowania energii.","Obliczyłem iloraz sił."],
          "Największa siła reakcji nici występuje w najniższym punkcie, najmniejsza – w najwyższym.","I.7, II.9, II.11–II.13, II.20")
      ]
    },
    cke3:{
      step:"czerwiec 2026",name:"Napięcie linki",source:"Czerwiec 2026 · zadanie 2",sheet:S2606,
      intro:"Do końca linki o długości l doczepiono kulkę K o masie m. Maksymalna wartość siły napięcia linki, po której przekroczeniu linka ulega zerwaniu, jest równa wartości dwukrotnego ciężaru kulki: F_n max = 2mg. Linka jest nierozciągliwa, a jej masę pomijamy. Pomijamy siły oporu, kulkę traktujemy jako punkt materialny, a ruch opisujemy w inercjalnym układzie odniesienia, w jednorodnym polu grawitacyjnym. g = 9,8 m/s².",
      tasks:[
        pick(quiz("2.1","Podnoszenie z przyspieszeniem","W doświadczeniu 1 linkę z zawieszoną kulką podnoszono pionowo ruchem jednostajnie przyspieszonym. Największe przyspieszenie, przy którym linka jeszcze się nie zrywa, oznaczamy a_max. Wartość a_max wynosi: A. ½g  B. g  C. 2g  D. 3g",["Wybierz odpowiedź"],["B"],1,[
          "F_n max − mg = m·a_max, więc 2mg − mg = m·a_max i a_max = g."
        ],"Zapisz II zasadę dynamiki dla kulki: siła napięcia w górę, siła grawitacji w dół.","I.7, II.11–II.13"),["A","B","C","D"]),
        {...openTask("2.2","Graniczna częstotliwość","W doświadczeniu 2 kulkę zawieszoną na lince wprawiono w ruch jednostajny po okręgu o środku O w płaszczyźnie poziomej; górny koniec linki jest nieruchomy w punkcie P. Częstotliwość graniczną, powyżej której linka się zerwie, oznaczamy f_max. Wyznacz f_max w zależności tylko od g oraz l. Zapisz równania i przekształcenia oraz postać wzoru.",[],4,
          "Linka tworzy z pionem kąt θ. Składowa pionowa napięcia równoważy ciężar, a składowa pozioma jest siłą dośrodkową: F_n sin θ = mω²r, gdzie r = l sin θ. Stąd F_n = mω²l = 4π²f²ml. Dla F_n = 2mg: f_max = (1/2π)·√(2g/l).",
          ["Rozłożyłem siłę napięcia na składową pionową i poziomą.","Powiązałem składową poziomą z siłą dośrodkową i r = l sin θ.","Wyznaczyłem f_max z warunku F_n = 2mg."],
          "Wyraź promień okręgu przez długość linki i kąt odchylenia. Sinus kąta się skróci.","I.7, II.8, II.10, II.13"),extra:"m2606-2",extraAlt:"Kulka K na lince o długości l zawieszonej w punkcie P krąży po poziomym okręgu o środku O leżącym pionowo pod P."}
      ]
    }
  },
  {
    section:"Mechanika",title:"Pęd i zderzenia",code:"M4",icon:"Δp",tag:"Zasada zachowania pędu",transfer:"",
    cke:{
      step:"Informator 1",name:"Impulsowe działanie siły",source:"Informator CKE · zadanie 1",...links("INF",12,13),img:"m-inf1",
      alt:"Tor ciała w układzie współrzędnych x, y w metrach: punkty A1–A4 na poziomej prostej k na wysokości 8 m, co 4 m; od punktu A4 punkty A5–A7 na opadającej prostej l.",
      intro:"Ciało o masie m = 0,5 kg porusza się w inercjalnym układzie odniesienia, we współrzędnych (x, y). Początkowo porusza się jednostajnie z prędkością v_k wzdłuż prostej k. W punkcie A4 działa na nie stała siła F przez bardzo krótki czas Δτ = 0,02 s. Potem ciało porusza się jednostajnie z prędkością v_l wzdłuż prostej l. Na rysunku zaznaczono położenia ciała A1–A7. Ruch wzdłuż każdego z odcinków A1A2, A2A3, …, A6A7 trwał Δt = 1 s. Pominięto bardzo krótki paraboliczny fragment toru.",
      tasks:[
        pick(quiz("1.1","Kierunek siły","Na którym diagramie (A–D) prawidłowo przedstawiono kierunek i zwrot siły F?",["Wybierz diagram"],["C"],1,[
          "Zgodnie z II zasadą dynamiki kierunek siły jest taki jak kierunek zmiany pędu, czyli różnicy v_l − v_k."
        ],"Siła ma kierunek zmiany wektora prędkości, a nie kierunek nowej prędkości.","I.5, I.7, II.14"),["A","B","C","D"],"m-inf1o","Cztery diagramy A–D z punktami A3, A4, A5 i wektorem siły F zaczepionym w A4. A: F wzdłuż A4A5. B: F wzdłuż przedłużenia toru. C: F skierowana w dół i lekko w prawo, wzdłuż różnicy wektorów prędkości. D: F pionowo w dół."),
        openTask("1.2","Wartość siły","Oblicz wartość siły F. Zapisz obliczenia.",[num("F",56,"N",{"34.8":"Odjęto wartości prędkości (5,39 − 4). Odejmuje się wektory prędkości.","25":"To 0,5 kg · 1 m/s / 0,02 s – pominięto składową y zmiany prędkości."},1.5)],3,
          "Z rysunku: v_k = [4 m/s; 0], v_l = [5 m/s; −2 m/s]. Δv = [1 m/s; −2 m/s], |Δv| = √5 ≈ 2,24 m/s. F = m|Δv|/Δτ ≈ 0,5 kg · 2,24 m/s / 0,02 s ≈ 56 N.",
          ["Odczytałem składowe obu prędkości.","Obliczyłem wartość różnicy wektorów prędkości.","Zastosowałem F = mΔv/Δτ."],
          "Odczytaj przesunięcia w czasie 1 s przed punktem A4 i po nim – to składowe prędkości.","I.5, I.7, II.3, II.13–II.14")
      ]
    },
    cke2:{
      step:"Informator 2",name:"Spadająca kulka",source:"Informator CKE · zadanie 2",...links("INF",15,16),
      intro:"Pionowo w dół rzucono metalową kulkę o masie m = 0,250 kg. Na wysokości h = 1,80 m nad podłożem, w chwili t_0 = 0 s, kulka miała prędkość o wartości v_0 = 3,20 m/s. Od tej wysokości do podłoża spadała swobodnie i się nie obracała. Po upadku na twarde podłoże odbiła się od niego; zderzenie trwało Δt = 5,00·10⁻³ s, a kulka straciła w nim 25% energii mechanicznej. Pomiń opory powietrza, przyjmij stałą siłę reakcji podłoża F_R podczas zderzenia oraz g = 9,81 m/s².",
      tasks:[
        openTask("2.1","Czas spadania","Oblicz czas ruchu kulki od chwili t_0 = 0 s do pierwszego uderzenia w podłoże. Zapisz obliczenia.",[num("Czas",0.36,"s",{"0.61":"To czas swobodnego spadku z h bez prędkości początkowej. Kulka ma prędkość v_0 = 3,20 m/s."},0.01)],2,
          "h = v_{0}t + gt²/2, czyli 4,905t² + 3,2t − 1,8 = 0. Dodatnie rozwiązanie: t = (−3,2 + √(3,2² + 4·4,905·1,8))/(2·4,905) ≈ 0,36 s.",
          ["Zapisałem równanie drogi w ruchu jednostajnie przyspieszonym z prędkością początkową.","Rozwiązałem równanie kwadratowe i wybrałem dodatni pierwiastek."],
          "To ruch jednostajnie przyspieszony z prędkością początkową skierowaną w dół.","I.4, II.4"),
        openTask("2.2","Prędkość przed uderzeniem","Wykaż, że wartość prędkości kulki tuż przed pierwszym uderzeniem w podłoże wynosi v_1 ≈ 6,75 m/s.",[num("v_1",6.75,"m/s",{"5.94":"Pominięto energię kinetyczną na wysokości h. Kulka ma tam prędkość v_0."},0.03)],2,
          "Z zasady zachowania energii: mv_0²/2 + mgh = mv_1²/2, więc v_1 = √(v_0² + 2gh) = √(3,2² + 2·9,81·1,8) m/s ≈ 6,75 m/s.",
          ["Zapisałem zasadę zachowania energii mechanicznej.","Uwzględniłem energię kinetyczną początkową."],
          "Energia mechaniczna na wysokości h składa się z energii potencjalnej i kinetycznej.","I.4, II.20"),
        openTask("2.3","Siła reakcji podłoża","Oblicz wartość siły reakcji podłoża działającej na kulkę podczas zderzenia. Zapisz obliczenia. Możesz przyjąć v_1 ≈ 6,75 m/s.",[num("F_R",633,"N",{"630":"Pominięto siłę grawitacji. Siła wypadkowa to F_R − F_g, więc F_R = mΔv/Δt + mg.","340":"Przyjęto, że kulka się zatrzymuje. Kulka odbija się, więc zmiana prędkości to v_1 + v_2.","47.5":"Odjęto wartości prędkości. Zwroty prędkości przed odbiciem i po nim są przeciwne, więc Δv = v_1 + v_2."},3)],3,
          "Po zderzeniu zostaje 75% energii: v_2 = v_1·√0,75 ≈ 5,85 m/s. Oś skierowana w górę: m(v_2 + v_1)/Δt = F_R − mg. F_R = 0,25 kg · 12,6 m/s / 0,005 s + 2,45 N ≈ 630 N + 2,45 N ≈ 633 N.",
          ["Wyznaczyłem prędkość po odbiciu z bilansu energii.","Zapisałem II zasadę dynamiki w postaci Δp/Δt = F_R + F_g.","Uwzględniłem zmianę zwrotu prędkości."],
          "Zmiana pędu uwzględnia zmianę zwrotu prędkości. Na kulkę działają dwie siły.","I.5, II.14, II.20")
      ]
    },
    cke3:{
      step:"styczeń 2026",name:"Zderzenie kul",source:"Styczeń 2026 · zadanie 2",...links(2601,6,8),img:"m2601-2",
      alt:"Rysunek 1: kula K1 o masie m_1 z prędkością v_1 zmierza do spoczywającej kuli K2 o masie m_2. Rysunek 2: po zderzeniu K1 ma prędkość −v_2 skierowaną w lewo, a K2 prędkość v_2 w prawo.",
      intro:"Kula K1 o masie m_1 porusza się z prędkością v_1 skierowaną w stronę środka spoczywającej kuli K2 o masie m_2. W pewnej chwili kula K1 uderzyła w kulę K2. W wyniku tego obie kule uzyskały prędkości o przeciwnych zwrotach i o tych samych wartościach. Model: układ inercjalny, przed zderzeniem i po nim ruch jednostajny prostoliniowy, zderzenie idealnie sprężyste, kule oddziałują tylko ze sobą i się nie obracają.",
      tasks:[
        sketchTask(openTask("2.1","Para sił oddziaływania","Narysuj parę sił wzajemnego oddziaływania między kulami podczas zderzenia. Każdą z sił przyłóż w środku kuli K1 lub K2. Zachowaj kierunki i zwroty tych sił oraz relację między ich wartościami. Opisz rysunek w polu poniżej.",[],1,
          "Na K1 działa siła skierowana od K2 (w lewo), na K2 siła skierowana od K1 (w prawo). Obie leżą na prostej łączącej środki kul i mają równe wartości – III zasada dynamiki.",
          ["Siły mają przeciwne zwroty i leżą na jednej prostej.","Siły mają równe wartości."],
          "Siły akcji i reakcji działają na różne ciała.","I.6, II.10–II.11, II.13")),
        openTask("2.2","Stosunek mas","Oblicz iloraz m_2/m_1. Zapisz obliczenia i równania wynikające z zasad zachowania odpowiednich wielkości.",[num("m_2 / m_1",3,"",{"0.333":"To odwrotny iloraz, m_1/m_2."},0.02)],4,
          "Pęd: m_{1}v_1 = −m_{1}v_2 + m_{2}v_2. Energia kinetyczna: m_{1}v_1² = m_{1}v_2² + m_{2}v_2². Z pierwszego równania v_1 = v_2(m_2 − m_1)/m_1. Po podstawieniu: (m_2 − m_1)² = m_1(m_1 + m_2), czyli m_2² = 3m_{1}m_2, więc m_2/m_1 = 3.",
          ["Zapisałem zasadę zachowania pędu z uwzględnieniem zwrotów.","Zapisałem zasadę zachowania energii kinetycznej.","Rozwiązałem układ równań."],
          "W zderzeniu sprężystym zachowane są pęd i energia kinetyczna.","I.7, II.15–II.16")
      ]
    },
    cke4:{
      step:"Informator 3",name:"Zderzenie na poduszce powietrznej",source:"Informator CKE · zadanie 3",...links("INF",20,21),img:"m-inf3",
      alt:"Diagram położeń widzianych z góry na kratce: ciało A w położeniach A1–A6, ciało B w położeniach B1–B6. A1–A3 leżą na poziomej prostej, B1–B3 pokrywają się z A3; po zderzeniu A odchyla się w dół, a B w górę.",
      intro:"Ciało A o masie 200 g poruszało się na poduszce powietrznej bez oporów ruchu i zderzyło się z początkowo nieruchomym ciałem B. Po zderzeniu oba ciała poruszały się dalej bez oporów, w płaszczyźnie poziomej. Ruch fotografowano z góry w jednakowych odstępach czasu (zdjęcia 1–6) i nałożono zdjęcia na siebie. Położenia ciała A oznaczono A1–A6, a ciała B – B1–B6; zapis B1–B3 oznacza, że te położenia się pokrywały. Ruch odbywa się w układzie inercjalnym.",
      tasks:[
        openTask("3.1","Masa ciała B","Wykaż, że masa ciała B wynosi 250 g. Wykonaj potrzebne pomiary na diagramie i obliczenia.",[num("m_B",250,"g",{"200":"To masa ciała A."},8,[{factor:0.001,unit:"kg"}])],3,
          "Jednostka długości: bok najmniejszej kratki; jednostka czasu: odstęp między zdjęciami. v_A przed = [18,5; 0], v_A po = [8,5; −7,5], v_B po = [8; 6]. Zachowanie pędu w kierunku y: 0 = m_A·(−7,5) + m_B·6, więc m_B = 1,25·m_A = 250 g. Kierunek x daje to samo: m_A·10 = m_B·8.",
          ["Zapisałem wektorową zasadę zachowania pędu.","Odczytałem składowe prędkości z diagramu.","Obliczyłem m_B z równania dla jednej ze składowych."],
          "Pęd jest zachowany osobno w kierunku x i w kierunku y. Wybierz kierunek, w którym rachunek jest prostszy.","I.7, II.15"),
        openTask("3.2","Rodzaj zderzenia","Ustal, czy zderzenie było doskonale sprężyste, i uzasadnij odpowiedź obliczeniami. Przyjmij m_B = 250 g. Wpisz iloraz energii kinetycznej układu po zderzeniu i przed zderzeniem.",[num("E_k po / E_k przed",0.74,"",{},0.03)],3,
          "W jednostkach umownych: E_k przed = 0,2·18,5²/2 ≈ 34,2. E_k po = 0,2·(8,5² + 7,5²)/2 + 0,25·(8² + 6²)/2 ≈ 12,85 + 12,5 = 25,35. Iloraz ≈ 0,74: energia kinetyczna zmalała, więc zderzenie nie było doskonale sprężyste.",
          ["Zapisałem energię kinetyczną układu przed zderzeniem i po nim.","Użyłem kwadratów wartości prędkości (sumy kwadratów składowych).","Sformułowałem wniosek o rodzaju zderzenia."],
          "W zderzeniu doskonale sprężystym całkowita energia kinetyczna się nie zmienia.","I.7, II.16, II.20")
      ]
    }
  },
  {
    section:"Mechanika",title:"Ciśnienie i siła wyporu",code:"M5",icon:"ρgh",tag:"Hydrostatyka",transfer:"",
    cke:{
      step:"grudzień 2024",name:"Prawo Archimedesa",source:"Grudzień 2024 · zadanie 2",...links(2412,6,7),img:"m2412-2",
      alt:"Naczynie z wodą: ciało C_1 pływa, częściowo wystając nad powierzchnię, a ciało C_2 jest całkowicie zanurzone i nie dotyka dna.",
      intro:"Ciała C_1 i C_2 mają różne masy i są prostopadłościanami o takich samych wymiarach. Po włożeniu ich do naczynia z wodą ciało C_1 pozostaje nieruchome, gdy 3/4 jego objętości jest zanurzone w wodzie, a ciało C_2 pozostaje nieruchome całkowicie zanurzone (i nie dotyka dna). Obserwację wykonano w układzie inercjalnym, w jednorodnym polu grawitacyjnym.",
      tasks:[
        sketchTask({...openTask("2.1","Siły działające na ciała","Punkty C_1 i C_2 na diagramach odpowiadają ciałom C_1 i C_2, a bok kratki – umownej jednostce siły. Na diagramie 1 narysowano siłę wyporu F_w1. Narysuj siłę grawitacji F_g1 na diagramie 1 oraz siły F_g2 i F_w2 na diagramie 2. Zachowaj kierunki, zwroty i dokładne długości. Wpisz długości narysowanych wektorów.",[
          num("Długość F_g1",6,"kratek",{},0.01),num("Długość F_w2",8,"kratek",{"6":"C_2 jest zanurzone całkowicie, a C_1 tylko w 3/4. Siła wyporu rośnie z objętością zanurzonej części."},0.01),num("Długość F_g2",8,"kratek",{},0.01)],3,
          "C_1 spoczywa, więc F_g1 = F_w1 = 6 jednostek, zwrot w dół. Siła wyporu jest proporcjonalna do objętości zanurzonej części: F_w2 = 6·(4/3) = 8 jednostek, zwrot w górę. C_2 spoczywa, więc F_g2 = 8 jednostek, zwrot w dół.",
          ["F_g1 równoważy F_w1.","F_w2 wyznaczyłem z proporcji objętości zanurzonych.","F_g2 równoważy F_w2."],
          "Oba ciała mają tę samą objętość. Porównaj zanurzone części.","I.5–I.7, II.12–II.13, II.25"),extra:"m2412-2d",extraAlt:"Diagram 1: punkt C_1 i wektor F_w1 skierowany pionowo w górę o długości 6 kratek. Diagram 2: punkt C_2 bez wektorów."}),
        openTask("2.2","Gęstość cieczy X","Ciało C_1 wyjęto z wody i włożono do cieczy X. Pływa ono tak, że 2/3 jego objętości jest zanurzone. Przyjmij gęstość wody ρ_w = 1 g/cm³. Oblicz gęstość ρ_X cieczy X. Zapisz obliczenia.",[num("ρ_X",1.125,"g/cm³",{"0.889":"Odwrócono proporcję. Mniejsza zanurzona część oznacza gęstszą ciecz."},0.03,[{factor:1000,unit:"kg/m³"}])],3,
          "C_1 pływa w obu cieczach, więc siła wyporu za każdym razem równa się jego ciężarowi: ρ_w·(3/4)V·g = ρ_X·(2/3)V·g. ρ_X = (9/8)ρ_w = 1,125 g/cm³ ≈ 1,1 g/cm³.",
          ["Przyrównałem siłę wyporu do ciężaru w obu cieczach.","Porównałem oba równania i wyznaczyłem ρ_X."],
          "Ciężar ciała jest ten sam w obu cieczach.","I.7, II.13, II.25")
      ]
    },
    cke2:{
      step:"Informator 24",name:"Barometr rtęciowy",source:"Informator CKE · zadanie 24",...links("INF",99,100),img:"m-inf24",
      alt:"Odwrócona rurka zanurzona w zbiorniczku z rtęcią. Nad słupem rtęci o wysokości h jest para rtęci, nad zbiorniczkiem powietrze.",
      intro:"Jednostronnie zamkniętą rurkę wypełniono rtęcią, odwrócono do góry dnem i zanurzono częściowo w zbiorniczku z rtęcią tak, by do rurki nie dostało się powietrze. Przy ustalonej temperaturze i ciśnieniu zewnętrznym ustalił się słup rtęci o pewnej wysokości. Przestrzeń nad rtęcią w rurce wypełniła para rtęci o maksymalnym ciśnieniu dla danej temperatury; w 293 K wynosi ono około 0,16 Pa. Napięcie powierzchniowe pomijamy.",
      tasks:[
        rows(quiz("24.1","Parowanie rtęci","Przy ustalonych warunkach rtęć paruje do powietrza. Dokończ zdanie. Wybierz A, B albo C oraz 1, 2 albo 3.",[
          "W czasie, gdy rtęć paruje do powietrza, to: A – pobiera ciepło z otoczenia, B – oddaje ciepło do otoczenia, C – nie wymienia ciepła z otoczeniem,",
          "a ciśnienie pary w rurce: 1 – maleje, 2 – rośnie, 3 – pozostaje stałe."
        ],["A","3"],1,[
          "Parowanie wymaga dostarczenia ciepła przemiany fazowej.",
          "Para nad rtęcią w rurce ma ciśnienie maksymalne, zależne tylko od temperatury, a temperatura jest stała."
        ],"Parowanie jest przemianą fazową. Od czego zależy ciśnienie pary nasyconej?","VI.4–VI.5"),[["A","B","C"],["1","2","3"]]),
        openTask("24.2","Wpływ ciśnienia pary","Ciśnienie atmosferyczne wynosi 1013 hPa. Ustal, czy uwzględnienie ciśnienia par rtęci przy obliczaniu wysokości słupa rtęci z dokładnością do czterech cyfr znaczących ma wpływ na wynik. Zapisz odpowiedź i uzasadnienie w polu poniżej.",[],1,
          "Nie ma wpływu. Ciśnienie atmosferyczne to 101 300 Pa, a ciśnienie par rtęci 0,16 Pa. Poprawka dotyczy szóstej lub siódmej cyfry znaczącej, więc przy czterech cyfrach nie zmienia wyniku.",
          ["Porównałem rząd wielkości obu ciśnień.","Odniosłem poprawkę do liczby cyfr znaczących wyniku."],
          "Porównaj 0,16 Pa z 101 300 Pa. Na której cyfrze znaczącej pojawi się różnica?","I.15"),
        openTask("24.3","Wysokość słupa rtęci","Ciśnienie atmosferyczne wynosi 1013 hPa, gęstość rtęci 13,55·10³ kg/m³, a g = 9,807 m/s². Oblicz wysokość słupa rtęci. Wynik zaokrąglij do czterech cyfr znaczących. Zapisz obliczenia.",[num("h",762.3,"mm",{"7.623":"Ciśnienie podano w hektopaskalach. Przelicz je na paskale: 1013 hPa = 101 300 Pa."},0.15,[{factor:0.001,unit:"m"},{factor:0.1,unit:"cm"}])],2,
          "Ciśnienia na tym samym poziomie rtęci wewnątrz i na zewnątrz rurki są równe: p_at = ρgh + p_pary ≈ ρgh. h = 101 300 Pa / (13 550 kg/m³ · 9,807 m/s²) ≈ 0,7623 m = 762,3 mm.",
          ["Przyrównałem ciśnienia na tym samym poziomie cieczy.","Zastosowałem p = ρgh i przeliczyłem jednostki."],
          "Prawo Pascala: na tym samym poziomie jednorodnej cieczy ciśnienie jest jednakowe.","I.15, II.24")
      ]
    }
  }
);
