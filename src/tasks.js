const quiz = (id, title, prompt, options, correct, max, explanations, hint, pp) =>
  ({id,title,prompt,options,correct,max,explanations,hint,pp});
const openTask = (id,title,prompt,fields,max,key,checks,hint,pp,note="") =>
  ({id,title,prompt,fields,max,key,checks,hint,pp,note});
const num = (label,expected,unit="",common={},tol=0.005,scales=[]) =>
  ({label,expected,unit,common,tol,scales});
const bundles = [
  {
    title:"Ciepło i topnienie",code:"01",icon:"T(t)",tag:"Interpretacja pomiaru temperatury",
    transfer:"Obie wiązki wymagają odróżnienia czasu topnienia od całkowitego czasu ogrzewania. W informatorze tempo dostarczania energii do próbki podano wprost. W zadaniu fizLOGOS trzeba najpierw uwzględnić straty mocy.",
    cke:{
      name:"Ogrzewanie lodu",source:"Informator CKE · zadanie 21",img:"cke-2",
      alt:"Oficjalny wykres temperatury w kelwinach od czasu w minutach, z poziomym odcinkiem w temperaturze topnienia.",
      intro:"Ogrzewano 50,0 g lodu od 253 K przy stałym ciśnieniu. Po stopieniu lodu ogrzewano powstałą wodę. Próbka otrzymywała 1050 J energii w każdej minucie.",
      paper:"https://bip.cke.gov.pl/attachments/download/10000#page=87",
      key:"https://bip.cke.gov.pl/attachments/download/10000#page=88",
      tasks:[
        openTask("21.1","Ciepło topnienia lodu","Oblicz ciepło topnienia lodu, korzystając z wykresu i podanego tempa ogrzewania.",[num("Ciepło topnienia",336,"kJ/kg",{"378":"Użyłeś 18 min, czyli chwili końcowej. Odejmij chwilę początku topnienia od chwili końca."},0.005,[{factor:1000,unit:"J/kg"}])],2,
          "Topnienie trwa 18 − 2 = 16 min. Q = 1050 J/min × 16 min = 16 800 J. Dzieląc przez 0,0500 kg, uzyskujemy 336 kJ/kg.",
          ["Wybrałem poziomy odcinek wykresu.","Połączyłem Q = uΔt oraz Q = mL."],
          "Odczytaj oba końce poziomego odcinka. Temperatura jest w nim stała, ale energia nadal dopływa.","I.7, VI.3, VI.5–VI.6"),
        openTask("21.2","Stosunek ciepeł właściwych","Wyznacz stosunek ciepła właściwego wody do ciepła właściwego lodu.",[num("c wody / c lodu",2,"",{"0.5":"Ten wynik opisuje odwrotny stosunek. Porównaj czasy potrzebne na ten sam wzrost temperatury."},0.1)],2,
          "Dla tego samego przyrostu około 20 K lód ogrzewa się około 2 min, a woda około 4 min. Przy tej samej masie i mocy ciepło właściwe jest proporcjonalne do czasu ogrzewania, więc stosunek wynosi około 2.",
          ["Porównałem odcinki przed topnieniem i po nim.","Użyłem tej samej mocy i masy dla obu odcinków."],
          "Znajdź dwa nachylone fragmenty wykresu o tym samym przyroście temperatury.","I.7, VI.3, VI.5"),
        {...quiz("21.3","Wpływ masy na wykres ogrzewania","W powtórzeniu ogrzano dwukrotnie mniejszą masę lodu od tej samej temperatury początkowej i z tą samą mocą. Który wykres pokazuje poprawną zmianę?",["Wybierz wykres"],["D"],1,[
          "Przy połowie masy ogrzewanie o dany przyrost temperatury i topnienie trwają o połowę krócej. Temperatura topnienia jest taka sama."
        ],"Porównaj osobno długość poziomego odcinka i nachylenie obu odcinków ogrzewania.","I.7, VI.5–VI.6"),choices:["A","B","C","D"],extra:"cke-options",single:true}
      ]
    },
    own:{
      name:"Ogrzewanie próbki ze stratami energii",source:"fizLOGOS · wiązka T02",img:"own-2",
      alt:"Wykres temperatury próbki od czasu, z poziomym odcinkiem BC przy 30 stopniach.",
      intro:"Próbkę czystej substancji o masie 80,0 g ogrzewano grzałką o mocy 48,0 W. W każdej sekundzie 8,0 J energii trafiało do otoczenia, a resztę otrzymywała próbka.",
      tasks:[
        openTask("1.1","Czas topnienia","Wskaż odcinek topnienia i wyznacz jego czas trwania.",[num("Czas topnienia",200,"s",{"260":"Odczytałeś chwilę końca topnienia. Zacznij liczyć od początku odcinka BC."})],1,
          "Próbka topi się na odcinku BC. Δt = 260 − 60 = 200 s.",["Wskazałem odcinek BC i odjąłem czasy jego końców."],
          "W czasie topnienia temperatura pozostaje stała.","I.7, VI.5–VI.6"),
        openTask("1.2","Ciepło topnienia z uwzględnieniem strat","Oblicz ciepło topnienia substancji i zapisz bilans energii.",[num("Ciepło topnienia",100,"kJ/kg",{"120":"Użyłeś mocy całej grzałki. Odejmij moc traconej energii, zanim obliczysz Q."},0.005,[{factor:1000,unit:"J/kg"}])],3,
          "P = 48 − 8 = 40 W. Podczas topnienia próbka pobiera 40 × 200 = 8000 J. L = 8000/0,0800 = 100 kJ/kg.",
          ["Ująłem w bilansie straty do otoczenia.","Czas dotyczy samego topnienia.","Podzieliłem energię pobraną przez masę próbki."],
          "Ile energii na sekundę rzeczywiście otrzymuje próbka?","VI.3, VI.5–VI.6"),
        openTask("1.3","Stosunek ciepeł właściwych faz","Oblicz stosunek ciepła właściwego cieczy do ciepła właściwego substancji w fazie stałej.",[num("c cieczy / c ciała stałego",4/3,"",{"0.75":"Odwróciłeś iloraz. Faza ciekła ogrzewa się o 10°C dłużej, więc ma większe ciepło właściwe."},0.035)],2,
          "Ogrzanie o 10°C trwa 60 s w fazie stałej i 80 s w fazie ciekłej. Przy tej samej masie i mocy stosunek wynosi 80/60 = 4/3.",
          ["Porównałem odcinki AB i CD przy tym samym ΔT.","Powiązałem dłuższy czas z większym ciepłem właściwym."],
          "Zapisz Q = mcΔT oraz Q = PΔt dla AB i CD.","I.7, VI.3, VI.5")
      ]
    }
  },
  {
    title:"Praca i pierwsza zasada",code:"02",icon:"p(V)",tag:"I zasada termodynamiki",
    transfer:"W obu wiązkach pole pod wykresem daje pracę gazu, a stany końcowe pozwalają wyznaczyć ΔU. Dwie drogi w wiązce fizLOGOS pozwalają osobno porównać obie wielkości.",
    cke:{
      name:"Rozprężanie gazu doskonałego",source:"Maj 2026 · zadanie 6",img:"cke-3",
      alt:"Oficjalny wykres ciśnienia od objętości; prosty odcinek od A do B, ze strzałką wskazującą rozprężanie.",
      intro:"Ustalona masa gazu doskonałego przechodzi od A do B po odcinku prostym. Ciepło molowe przy stałej objętości wynosi Cᵥ = 3R/2.",
      paper:"https://egzaminy.gov.pl/pliki/5948/697b5fd85d09a542f44987a9a4da5def56779e3dcf2fadd8834faea04277d0ab#page=18",
      key:"https://egzaminy.gov.pl/pliki/5950/ee19cce509c3fffb17b0dd0d237a1ed12ccaf16f964fe3920fc4dee21e00c492#page=32",
      tasks:[
        quiz("6.1","Temperatura, objętość i ruch cząsteczek","Wybierz prawdę lub fałsz w każdym wierszu.",[
          "Wzdłuż AB temperatura bezwzględna jest proporcjonalna do V².","Średnia wartość prędkości cząsteczek wzrasta."
        ],["P","P"],1,[
          "Po przedłużeniu prostej AB przechodzi ona przez początek układu, więc p ∝ V. Z równania gazu T ∝ pV ∝ V².",
          "Temperatura rośnie wraz z objętością. Wzrost temperatury oznacza wzrost średniej wartości prędkości cząsteczek."
        ],"Sprawdź, czy prostą AB można przedłużyć do początku układu. Następnie zapisz pV = nRT.","I.7, VI.10–VI.12"),
        openTask("6.2","Stosunek temperatur","Podaj iloraz temperatur bezwzględnych Tᴮ/Tᴀ.",[num("Tᴮ / Tᴀ",6.25,"",{"2.5":"Ten wynik porównuje tylko jeden parametr. Temperatura jest proporcjonalna do iloczynu pV."})],1,
          "Tᴮ/Tᴀ = pᴮVᴮ/(pᴀVᴀ) = (5×25)/(2×10) = 6,25.",[],
          "Dla tej samej ilości gazu temperatura zmienia się jak iloczyn pV.","VI.11–VI.12"),
        openTask("6.3","Ciepło pobrane przez gaz","Oblicz ciepło pobrane podczas przejścia A → B. Zapisz obliczenia.",[num("Pobrane ciepło",2100,"J",{"525":"To poprawna praca gazu. Dodaj do niej przyrost energii wewnętrznej.","1575":"To poprawna zmiana energii wewnętrznej. Uwzględnij jeszcze pracę gazu.","2625":"Wzór Q = nCₚΔT dotyczy tylko przemiany izobarycznej, a tu ciśnienie rośnie. Policz osobno ΔU = nCᵥΔT i pracę jako pole pod wykresem.","1050":"Odjąłeś pracę od ΔU. Rozprężający się gaz wykonuje pracę, więc pobrane ciepło pokrywa przyrost energii wewnętrznej i pracę gazu: Q = ΔU + Wg."},0.005,[{factor:0.001,unit:"kJ"}])],4,
          "ΔU = 3(pᴮVᴮ − pᴀVᴀ)/2 = 1575 J. Pole trapezu daje Wg = 525 J. Z I zasady Q = ΔU + Wg = 2100 J. Klucz CKE uznaje też metody oparte o cykl pomocniczy.",
          ["Zapisałem I zasadę z konsekwentną konwencją znaków.","Poprawnie wyznaczyłem zmianę energii wewnętrznej.","Obliczyłem pracę z wykresu lub metodą równoważną."],
          "Ciepło zasila dwa składniki bilansu. Zacznij od oddzielnego wyznaczenia ΔU i pracy.","I.2, VI.3, VI.8, VI.10–VI.13")
      ]
    },
    own:{
      name:"Praca i ciepło w przemianach gazu",source:"fizLOGOS · wiązka T03",img:"own-3",
      alt:"Wykres p(V) z dwiema drogami od A do B: odcinkiem AB i łamaną ACB.",
      intro:"Gaz doskonały o Cᵥ = 3R/2 może przejść z A do B po prostej AB lub po łamanej ACB. Wg oznacza pracę wykonaną przez gaz.",
      tasks:[
        openTask("2.1","Stosunek temperatur","Oblicz Tᴮ/Tᴀ. Uzasadnij, czy ten stosunek zależy od drogi.",[num("Tᴮ / Tᴀ",5,"",{"6.25":"Zależność T ∝ V² obowiązuje tylko wtedy, gdy przedłużenie prostej przechodzi przez początek układu. Prosta AB przecina oś ciśnienia powyżej zera. Porównaj iloczyny pV.","2":"To stosunek ciśnień. Temperatura zależy od iloczynu pV.","2.5":"To stosunek objętości. Temperatura zależy od iloczynu pV."})],2,
          "Tᴮ/Tᴀ = (200×5)/(100×2) = 5. Wynik zależy wyłącznie od parametrów A i B.",
          ["Użyłem iloczynu pV w obu stanach.","Odniosłem wynik do tych samych stanów końcowych."],
          "Porównaj pV dla A i B. Stany końcowe są wspólne dla obu dróg.","VI.11–VI.12"),
        openTask("2.2","Praca gazu na drogach AB i ACB","Oblicz pracę wykonaną przez gaz na drodze AB oraz ACB.",[num("Praca na AB",450,"J",{},0.005,[{factor:0.001,unit:"kJ"}]),num("Praca na ACB",600,"J",{},0.005,[{factor:0.001,unit:"kJ"}])],2,
          "Pod AB jest trapez: (100 + 200)/2 × (5 − 2) = 450 J. Na AC objętość jest stała, a pod CB leży prostokąt: 200 × 3 = 600 J. Jednostka kPa·dm³ jest równa J.",
          ["Policzyłem pole trapezu pod AB.","Pominąłem pracę na pionowym odcinku AC i policzyłem prostokąt pod CB."],
          "Sprawdź pola pod dwiema drogami. Sam przyrost ciśnienia przy stałej objętości nie daje pola.","VI.8, VI.11"),
        openTask("2.3","Ciepło na drogach AB i ACB","Oblicz ciepło pobrane na obu drogach. Wyjaśnij różnicę między wynikami.",[num("Ciepło na AB",1650,"J",{"450":"To praca. W bilansie uwzględnij także przyrost energii wewnętrznej.","1200":"To przyrost energii wewnętrznej. Na drodze AB gaz wykonuje też pracę."},0.005,[{factor:0.001,unit:"kJ"}]),num("Ciepło na ACB",1800,"J",{"600":"To praca. W bilansie uwzględnij także przyrost energii wewnętrznej.","1200":"To przyrost energii wewnętrznej. Na drodze ACB gaz wykonuje też pracę."},0.005,[{factor:0.001,unit:"kJ"}])],3,
          "ΔU = 3(200×5 − 100×2)/2 = 1200 J na obu drogach. Qᴬᴮ = 1650 J, Qᴬᶜᴮ = 1800 J. Nadwyżka 150 J odpowiada dodatkowej pracy gazu na drodze ACB.",
          ["Wyznaczyłem wspólny przyrost ΔU.","Połączyłem ΔU i pracę na każdej drodze.","Wyjaśniłem różnicę ciepła różnicą pracy."],
          "Najpierw ustal, który składnik bilansu jest wspólny. Potem dodaj do niego pracę na każdej drodze.","VI.3, VI.8, VI.10–VI.13")
      ]
    }
  },
  {
    title:"Cykl przemian gazu", code:"03", icon:"p(T)", tag:"Wykres p(T)",
    transfer:"Obie wiązki wymagają wnioskowania o objętości z ilorazu T/p. W arkuszu CKE odcinek izotermiczny jest rozprężaniem. W wiązce fizLOGOS gaz się na nim spręża, więc zmienia się znak pracy i ciepła.",
    cke:{
      name:"Cykl trzech przemian", source:"Maj 2025 · zadanie 6", img:"cke-1",
      alt:"Oficjalny wykres p(T), zakres od 0 do ponad 3T₁. Stany A, B, C i X.",
      intro:"Ustalona ilość gazu doskonałego przechodzi cykl A → B → C → A. W stanie A parametry wynoszą T₁, p₁ i V₁. Ciepło molowe przy stałej objętości Cᵥ = 3R/2.",
      paper:"https://egzaminy.gov.pl/pliki/6208/38289452ea93e53835578553c12713962139d41ce5d3942df1ab29fe6082c9ff#page=14",
      key:"https://egzaminy.gov.pl/pliki/6210/db0f149c45278a4c119bd79fd3ae9db6093c51dc75bf0e059774a50740ecb006#page=28",
      tasks:[
        quiz("6.1","Właściwości przemian gazowych","Wybierz prawdę lub fałsz w każdym wierszu.",[
          "W A → B energia wewnętrzna gazu wzrasta.",
          "Podczas C → A gaz pobiera ciepło.",
          "W B → C ilość pobranego ciepła jest równa wartości pracy gazu."
        ],["P","F","P"],2,[
          "Temperatura rośnie, więc rośnie energia wewnętrzna gazu.",
          "Przy stałym ciśnieniu maleją temperatura i objętość. ΔU i praca gazu są ujemne, więc gaz oddaje ciepło.",
          "Temperatura jest stała, więc ΔU = 0. Gaz się rozpręża i ciepło pokrywa wykonaną pracę."
        ],"Zacznij od temperatury. Objętość wnioskuj z V ∝ T/p.","I.7, VI.8, VI.10–VI.11"),
        {...openTask("6.2","Objętość gazu i wykres p(V)","Wyznacz objętości B, C i X w jednostkach V₁. Naszkicuj cykl na wykresie p(V), zaznaczając cztery stany.",[
          num("Vᴮ / V₁",1),num("Vᶜ / V₁",3),num("Vˣ / V₁",1.5)
        ],4,"W jednostkach (V₁, p₁) punkty to A(1,1), B(1,3), C(3,1) i X(1,5; 2). A → B jest pionowe, C → A poziome. B → C to malejący łuk pV = 3p₁V₁ przechodzący przez X.",[
          "Wyznaczyłem objętości z równań gazu lub własności przemian.",
          "Umieściłem A, B, C i X we właściwych miejscach.",
          "Poprowadziłem izotermę przez X jako łuk oraz zaznaczyłem pozostałe odcinki."
        ],"Dla każdego stanu porównaj pV/T z wartością w stanie A. Na osi poziomej nowego wykresu odkładasz V.","I.6–I.7, VI.8, VI.11–VI.12","Ocena szkicu wymaga porównania z kluczem CKE."),drawing:true},
        openTask("6.3","Ciepło oddane w cyklu","Wyznacz ciepło oddane w cyklu w zależności od n, R i T₁. Podaj współczynnik stojący przed nRT₁.",[num("Qodd / (nRT₁)",5,"",{"3":"To ciepło policzone z Cᵥ, czyli wartość |ΔU| w C → A. Przemiana C → A jest izobaryczna, więc użyj Cₚ = Cᵥ + R.","2":"To tylko praca wykonana nad gazem, p|ΔV| = nR|ΔT|. Dodaj zmianę energii wewnętrznej."})],2,
          "Ciepło jest oddawane tylko podczas izobarycznego C → A. Cₚ = Cᵥ + R = 5R/2, a |ΔT| = 2T₁. Stąd Qodd = 5nRT₁. Równoważnie można użyć I zasady dla C → A.",
          ["Wskazałem przemianę C → A.","Zastosowałem ciepło molowe przy stałym ciśnieniu albo pełny bilans tej przemiany."],
          "Poszukaj odcinka, na którym gaz oddaje ciepło. Które ciepło molowe pasuje do tej przemiany?","VI.8, VI.11, VI.13–VI.14")
      ]
    },
    own:{
      name:"Przemiany gazu w cylindrze",source:"fizLOGOS · wiązka T01",img:"own-1",
      alt:"Autorski wykres ciśnienia w kPa od temperatury w kelwinach, A → B → C → D.",
      intro:"Ustalona ilość gazu doskonałego przechodzi kolejno przez stany A → B → C → D. Kolejne stany na wykresie łączą odcinki proste.",
      tasks:[
        quiz("3.1","Właściwości przemian gazowych","Wybierz prawdę lub fałsz w każdym wierszu.",[
          "Podczas A → B gaz pobiera ciepło.","Podczas B → C gaz pobiera ciepło.","W C → D energia wewnętrzna gazu pozostaje stała."
        ],["P","F","F"],2,[
          "T/p jest stałe, więc gaz się ogrzewa bez zmiany objętości i pobiera ciepło.",
          "Temperatura jest stała, ciśnienie rośnie i objętość maleje. Przy ΔU = 0 praca wykonana nad gazem odpowiada oddawanemu ciepłu.",
          "Temperatura spada. Dla gazu doskonałego oznacza to spadek energii wewnętrznej."
        ],"Dla każdej przemiany odczytaj zmianę T, a potem sprawdź, co dzieje się z ilorazem T/p.","I.7, VI.8, VI.10–VI.12"),
        openTask("3.2","Stosunek objętości","Oblicz stosunek Vᴅ/Vᴀ. Zapisz zależność, z której korzystasz.",[num("Vᴅ / Vᴀ",4/9,"",{"2.25":"To odwrotny stosunek. W obu stanach temperatura jest taka sama, więc objętość jest odwrotnie proporcjonalna do ciśnienia."})],2,
          "W A i D temperatura jest taka sama. Vᴅ/Vᴀ = pᴀ/pᴅ = 100/225 = 4/9.",
          ["Zapisałem, dlaczego temperatury w ilorazie się skracają.","Użyłem pᴀ/pᴅ we właściwej kolejności."],
          "Oba punkty mają tę samą współrzędną na osi temperatury. Co wtedy mówi równanie pV = nRT?","VI.11–VI.12"),
        {...quiz("3.3","Znaki pracy gazu","Wybierz znak pracy wykonanej przez gaz w obu przemianach. Następnie uzasadnij wybór.",["A → B","B → C"],["0","−"],2,[
          "T/p jest stałe. Objętość się nie zmienia, więc gaz nie wykonuje pracy.",
          "Przy stałym T wzrost p oznacza spadek V. Praca wykonana przez sprężany gaz jest ujemna."
        ],"Praca gazu zależy od kierunku zmiany objętości. Oblicz lub porównaj T/p w stanach końcowych.","VI.8, VI.11–VI.12"),choices:["+","0","−"],method:true}
      ]
    }
  }
];
