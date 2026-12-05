const meltingPhases = [
  {label:"Ciało stałe",interval:"Odcinek AB",title:"Temperatura rośnie",start:10.5,end:23.5,
    text:"Substancja jeszcze się nie topi. Dostarczona energia ogrzewa ciało stałe.",
    eq:"Q = mcΔT", meaning:"Ciepło właściwe c mówi, ile energii potrzeba, by ogrzać 1 kg substancji o 1 K."},
  {label:"Topnienie",interval:"Odcinek BC",title:"Temperatura jest stała, energia dopływa",start:23.5,end:66.8,
    text:"Podczas topnienia próbka pobiera energię, choć jej temperatura się nie zmienia. Dzięki tej energii substancja przechodzi ze stanu stałego w ciecz.",
    eq:"Q = mL",meaning:"Ciepło topnienia L mówi, ile energii potrzeba, by stopić 1 kg substancji w temperaturze topnienia."},
  {label:"Ciecz",interval:"Odcinek CD",title:"Temperatura znowu rośnie",start:66.8,end:84.2,
    text:"Po stopieniu całej próbki dostarczona energia ogrzewa już samą ciecz.",
    eq:"Q = mcΔT",meaning:"Przy tej samej masie i mocy dłuższe ogrzewanie o ten sam przyrost temperatury oznacza większe ciepło właściwe."},
];

const probe = (label, unit, expected, good, retry, alternatives={}) =>
  ({label,unit,expected,good,retry,alternatives});
const meltingCoaching = {
  cke:[
    {
      plain:"Chodzi o energię potrzebną do stopienia jednego kilograma lodu. Na wykresie znajdź czas samego topnienia.",
      skill:"Odczytuję czas przemiany fazowej i używam go w bilansie energii.",
      hints:[
        "Znajdź fragment wykresu, na którym temperatura jest stała.",
        "Odczytaj chwilę początku i końca tego fragmentu. Czas topnienia to różnica tych chwil.",
        "Pomnóż czas topnienia przez energię dostarczaną w ciągu minuty. Potem podziel przez masę wyrażoną w kilogramach."
      ],
      explain:"Ciepło topnienia dotyczy samej zmiany stanu skupienia. Energia zużyta wcześniej na ogrzanie lodu do temperatury topnienia jest osobnym składnikiem bilansu.",
      probes:[
        probe("Ile trwało samo topnienie?", "min", 16, "Poprawnie wyodrębniasz odcinek topnienia.", "Odczytaj obie chwile, od których zaczyna się i kończy poziomy odcinek.",
          {18:"Podałeś chwilę zakończenia. Początek topnienia wypada po 2 min. Odejmij czasy."}),
        probe("Ile energii otrzymał lód w czasie topnienia?", "J", 16800, "Poprawnie łączysz czas z energią dostarczaną w każdej minucie.", "Użyj energii dostarczanej w ciągu jednej minuty i czasu samego topnienia.")
      ],
      link:{index:1,label:"Zastosuj bilans w zadaniu fizLOGOS 2.2"}
    },
    {
      plain:"Porównaj, jak długo ogrzewa się lód i woda o tyle samo kelwinów. Wynik zapisz jako: ciepło właściwe wody podzielone przez ciepło właściwe lodu.",
      skill:"Porównuję ciepła właściwe z dwóch odcinków wykresu ogrzewania.",
      hints:[
        "Użyj dwóch rosnących odcinków wykresu.",
        "Na obu wybierz taki sam przyrost temperatury. Odczytaj, ile trwało każde ogrzewanie.",
        "Masa i moc są takie same. Iloraz ciepeł właściwych jest równy ilorazowi czasów ogrzewania."
      ],
      explain:"Gdy do tej samej masy energię dostarczamy z taką samą mocą, większe ciepło właściwe oznacza dłuższy czas potrzebny na podniesienie temperatury o tyle samo stopni.",
      probes:[
        probe("Ile trwało ogrzewanie lodu od 253 K do 273 K?", "min", 2, "Poprawnie odczytujesz pierwszy odcinek.", "Odczytaj czas od początku pomiaru do początku topnienia."),
        probe("Ile trwało ogrzewanie wody od 273 K do około 293 K?", "min", 4, "Poprawnie odczytujesz odcinek ogrzewania wody.", "Czas dla wody licz od chwili zakończenia topnienia.", {22:"To chwila końcowa. Odejmij chwilę, w której skończyło się topnienie."})
      ],
      link:{index:2,label:"Porównaj ciepła właściwe w zadaniu fizLOGOS 2.3"}
    },
    {
      plain:"Grzałka działa tak samo, lecz lodu jest o połowę mniej. Wybierz wykres, który poprawnie pokazuje czas ogrzewania i topnienia mniejszej próbki.",
      skill:"Przewiduję, jak zmiana masy wpływa na przebieg ogrzewania i topnienia.",
      hints:[
        "Najpierw zdecyduj, czy zmieni się temperatura topnienia tej samej substancji.",
        "Porównaj energię potrzebną do stopienia całej próbki, gdy jej masa maleje o połowę.",
        "Przy tej samej mocy połowa energii oznacza połowę czasu. Zastosuj to też do odcinków ogrzewania."
      ],
      explain:"Dla tej samej substancji i tego samego ciśnienia temperatura topnienia pozostaje stała. Krótszy jest czas potrzebny na stopienie mniejszej próbki.",
      probes:[
        probe("Jaki ułamek pierwotnego czasu zajmie teraz samo topnienie?", "", .5, "Tak. Połowa masy wymaga połowy energii, a moc jest stała.", "Najpierw porównaj masy w Q = mL. Potem zastanów się, jak przy stałej mocy zależą od siebie czas i energia.")
      ],
      link:{index:0,label:"Przećwicz odczyt czasu topnienia w zadaniu fizLOGOS 2.1"}
    }
  ],
  own:[
    {
      plain:"Wskaż fragment, na którym próbka się topi. Następnie od chwili końca odejmij chwilę początku.",
      skill:"Odróżniam czas trwania zjawiska od chwili, w której się skończyło.",
      hints:[
        "Przyjrzyj się zmianie temperatury na każdym odcinku.",
        "W czasie topnienia próbka wciąż pobiera energię. Jej temperatura pozostaje stała.",
        "Zaznacz początek i koniec poziomego odcinka. Różnica ich współrzędnych na osi t jest szukanym czasem."
      ],
      explain:"Poziomy fragment mówi, że temperatura jest stała. Moc dostarczana próbce jest dodatnia, więc pobrana energia jest zużywana na zmianę stanu skupienia.",
      probes:[
        probe("W której chwili zaczęło się topnienie?", "s", 60, "Poprawnie odczytujesz początek topnienia.", "Znajdź punkt, w którym rosnąca linia przechodzi w poziomą."),
        probe("W której chwili skończyło się topnienie?", "s", 260, "Poprawnie odczytujesz chwilę zakończenia.", "Znajdź punkt, w którym temperatura znowu zaczyna rosnąć.", {200:"200 s to czas trwania topnienia. Tu pytamy o chwilę końca na osi."})
      ],
      link:{index:0,label:"Znajdź ten sam etap w informatorze CKE 21.1"}
    },
    {
      plain:"Oblicz energię, która w trakcie topnienia rzeczywiście dotarła do próbki. Potem przelicz ją na jeden kilogram substancji.",
      skill:"Uwzględniam straty energii i wyznaczam ciepło topnienia z pomiaru.",
      hints:[
        "Odczytaj z wykresu czas samego topnienia. Potem sprawdź w treści, dokąd trafia energia grzałki.",
        "Odejmij moc traconej energii od mocy grzałki. Wynik pomnóż przez czas topnienia.",
        "Otrzymaną energię podziel przez masę w kilogramach. W polu końcowym wynik podaj w kJ/kg."
      ],
      explain:"Moc to energia przekazywana w jednostce czasu. Jeden wat to jeden dżul na sekundę. Cała moc grzałki wynosi 48 W, ale część energii ogrzewa otoczenie. W bilansie próbki liczy się moc, z jaką energia trafia do próbki.",
      probes:[
        probe("Jaki czas topnienia przyjąłeś?", "s", 200, "Dobrze wyodrębniasz czas samego topnienia.", "Odejmij wskazanie osi czasu w punkcie B od wskazania w punkcie C.", {260:"Podałeś chwilę końca. Odejmij od niej chwilę początku topnienia."}),
        probe("Jaką moc przyjąłeś dla energii przekazywanej próbce?", "W", 40, "Poprawnie uwzględniasz straty do otoczenia.", "Zapisz bilans mocy. Do próbki trafia to, co zostaje po odjęciu strat.", {48:"Wpisałeś moc całej grzałki. Z tych 48 J w każdej sekundzie 8 J ogrzewa otoczenie. Odejmij tę część.",8:"To moc strat. Odejmij ją od mocy grzałki."}),
        probe("Ile energii otrzymała próbka w czasie topnienia?", "J", 8000, "Poprawnie łączysz moc przekazaną próbce z czasem topnienia.", "Pomnóż moc przekazywaną próbce przez czas samego topnienia.", {9600:"Taka energia wynika z mocy 48 W i czasu 200 s. Sprawdź najpierw moc przekazywaną próbce."})
      ],
      reason:{
        title:"Uzasadnij poprawiony wynik",
        question:"Dlaczego do obliczenia energii topnienia używamy 40 W?",
        options:[
          ["Taka moc jest przekazywana próbce po uwzględnieniu strat.", "Tak. Próbka otrzymuje 40 J w każdej sekundzie. Tę moc mnożysz przez czas topnienia."],
          ["Moc grzałki maleje do 40 W, gdy temperatura przestaje rosnąć.", "Moc grzałki przez cały czas wynosi 48 W. Zastanów się, jak ta energia dzieli się między próbkę a otoczenie."],
          ["Temperatura jest stała, więc cała energia grzałki trafia do próbki.", "Stała temperatura mówi o przebiegu topnienia. Z treści wiesz, że część energii grzałki trafia też do otoczenia."]
        ]
      },
      link:{index:0,label:"Sprawdź prostszy bilans w informatorze CKE 21.1"}
    },
    {
      plain:"Porównaj, ile czasu potrzebują ciało stałe i ciecz, by ogrzać się o tę samą liczbę stopni.",
      skill:"Porównuję ciepła właściwe przy tej samej masie, mocy i zmianie temperatury.",
      hints:[
        "Porównaj odcinki AB i CD. W obu temperatura rośnie o 10°C.",
        "Odczytaj długość każdego odcinka na osi czasu. Dłuższy odcinek oznacza więcej energii.",
        "Polecenie pyta o stosunek dla cieczy do ciała stałego. Czas odcinka CD wpisz w liczniku."
      ],
      explain:"Wzór Q = mcΔT mówi, ile energii trzeba dostarczyć podczas ogrzewania. Gdy masa, przyrost temperatury i moc są takie same, ciepło właściwe jest proporcjonalne do czasu ogrzewania.",
      probes:[
        probe("Ile trwało ogrzewanie próbki w stanie stałym?", "s", 60, "To poprawny czas odcinka AB.", "Odczytaj czas początku i końca odcinka AB i oblicz różnicę."),
        probe("Ile trwało ogrzewanie próbki w stanie ciekłym?", "s", 80, "To poprawny czas odcinka CD.", "Odejmij chwilę zakończenia topnienia od chwili końcowej."),
      ],
      link:{index:1,label:"Porównaj z zadaniem CKE 21.2"}
    }
  ]
};

const workPhases = [
  {label:"Stany A i B",interval:"Porównaj końce",title:"Ta sama zmiana energii wewnętrznej",
    text:"Gaz zaczyna w A i kończy w B. Na obu drogach zmiana temperatury jest taka sama, więc taka sama jest też zmiana energii wewnętrznej.",
    eq:"ΔU = nCᵥΔT",meaning:"Tu liczą się temperatura początkowa i końcowa. Przebieg drogi nie zmienia ΔU.",
    layer:"states",caption:"Wspólne stany A i B"},
  {label:"Droga AB",interval:"Odcinek prosty",title:"Praca gazu to pole trapezu",
    text:"Gaz rozpręża się, a ciśnienie rośnie liniowo. Na wykresie p(V) pole pod odcinkiem AB przedstawia pracę wykonaną przez gaz.",
    eq:"Wg = (pA + pB)ΔV/2",meaning:"Pomnóż średnie ciśnienie na tym prostym odcinku przez zmianę objętości.",
    layer:"trapezoid",caption:"Pole pod drogą AB"},
  {label:"Droga ACB",interval:"Dwa odcinki",title:"Na odcinku AC praca gazu jest zerowa",
    text:"Na AC objętość jest stała, więc praca jest zerowa. Na CB gaz rozpręża się przy stałym ciśnieniu. Pole pod CB jest prostokątem.",
    eq:"Wg = pΔV",meaning:"Pole pod ACB jest większe niż pod AB. Przy tej samej ΔU gaz na drodze ACB pobiera więcej ciepła.",
    layer:"rectangle",caption:"Pole pod drogą ACB"}
];

const workCoaching = {
  cke:[
    {
      plain:"Sprawdź, jak na odcinku AB zmieniają się ciśnienie, objętość i temperatura. Potem zdecyduj, co dzieje się ze średnią szybkością cząsteczek.",
      skill:"Łączę wykres ciśnienia z równaniem gazu doskonałego i ruchem cząsteczek.",
      hints:[
        "Czy prosta AB po przedłużeniu przechodzi przez początek układu?",
        "Jeśli p jest proporcjonalne do V, iloczyn pV jest proporcjonalny do V².",
        "Przy stałej liczbie moli T jest proporcjonalna do pV. Wyższa temperatura oznacza większą średnią energię kinetyczną ruchu cząsteczek."
      ],
      explain:"W tej przemianie rosną i ciśnienie, i objętość. Równanie pV = nRT wiąże oba parametry z temperaturą. W modelu gazu doskonałego wzrost temperatury oznacza też, że cząsteczki poruszają się średnio szybciej.",
      probes:[
        probe("Ile razy rośnie ciśnienie od A do B?", "", 2.5,
          "Tak. Ciśnienie i objętość rosną tu w tym samym stosunku.",
          "Odczytaj ciśnienia w obu stanach i podziel wartość końcową przez początkową.")
      ],
      link:{index:0,label:"Porównaj temperatury w zadaniu fizLOGOS 3.1"}
    },
    {
      plain:"Oblicz, ile razy temperatura w stanie B jest większa niż w A. Dla każdego stanu odczytaj z wykresu ciśnienie i objętość.",
      skill:"Wyznaczam stosunek temperatur z iloczynów pV.",
      hints:[
        "Zapisz równanie gazu dla stanu A i dla stanu B.",
        "Podziel równanie dla B przez równanie dla A. Liczba moli i stała gazowa się skrócą.",
        "Podziel iloczyn pB·VB przez iloczyn pA·VA. Możesz użyć liczb odczytanych z osi w tej samej skali."
      ],
      explain:"Dla tej samej ilości gazu temperatura w kelwinach zależy od iloczynu ciśnienia i objętości. W ilorazie nie trzeba przeliczać skali osi, jeśli dla obu stanów jest taka sama.",
      probes:[
        probe("Ile razy rośnie objętość od A do B?", "", 2.5, "Tak. Objętość jest jednym z dwóch czynników.", "Odczytaj obie objętości i podziel końcową przez początkową."),
        probe("Ile razy rośnie ciśnienie od A do B?", "", 2.5, "Tak. Teraz połącz oba czynniki.", "Odczytaj oba ciśnienia i podziel końcowe przez początkowe.")
      ],
      link:{index:0,label:"Zastosuj tę metodę w zadaniu fizLOGOS 3.1"}
    },
    {
      plain:"Oblicz, ile energii gaz pobrał w postaci ciepła. Ustal osobno zmianę energii wewnętrznej i pracę, którą gaz wykonał na zewnątrz.",
      skill:"Łączę pracę z wykresu p(V) i zmianę energii wewnętrznej w jednym bilansie.",
      hints:[
        "Gaz się rozpręża. Sprawdź też, czy iloczyn pV, a więc temperatura, wzrósł.",
        "Zmianę energii wewnętrznej oblicz z pB·VB − pA·VA. Pracę wyznacz z pola trapezu.",
        "W tej konwencji Wg oznacza pracę wykonaną przez gaz. Zapisz Q = ΔU + Wg."
      ],
      explain:"Gaz pobiera ciepło. Część tej energii zwiększa jego energię wewnętrzną, a część gaz przekazuje otoczeniu przez pracę. Oba składniki trzeba uwzględnić.",
      probes:[
        probe("O ile wzrosła energia wewnętrzna gazu?", "J", 1575,
          "Tak. Poprawnie obliczasz przyrost energii wewnętrznej ze stanów A i B.",
          "Dla tego gazu ΔU = 3(pB·VB − pA·VA)/2. Sprawdź też skalę osi."),
        probe("Jaką pracę wykonał gaz?", "J", 525, "Tak. To pole trapezu pod odcinkiem AB.",
          "Pomnóż średnią dwóch wartości ciśnienia przez przyrost objętości.")
      ],
      link:{index:2,label:"Porównaj bilanse w zadaniu fizLOGOS 3.3"}
    }
  ],
  own:[
    {
      plain:"Porównaj temperatury w stanach A i B. Potem wyjaśnij, czy wybór drogi AB albo ACB może zmienić ten stosunek.",
      skill:"Wyznaczam stosunek temperatur i wskazuję, od czego ten stosunek zależy.",
      hints:[
        "Dla stanu A oraz B zaznacz na wykresie jedną wartość ciśnienia i jedną wartość objętości.",
        "Temperatura jest proporcjonalna do iloczynu pV, jeśli liczba moli jest stała.",
        "Porównaj iloczyny dla B i A. Zauważ, że obie drogi zaczynają się i kończą w tych samych stanach."
      ],
      explain:"Temperatura opisuje stan gazu. Jeżeli ilość gazu, ciśnienie i objętość w stanie B są takie same, temperatura w B jest taka sama na obu drogach.",
      probes:[
        probe("Jaki iloraz daje ciśnienie końcowe podzielone przez początkowe?", "", 2, "Tak. Ciśnienie rośnie dwukrotnie.", "Podziel 200 kPa przez 100 kPa."),
        probe("Jaki iloraz daje objętość końcowa podzielona przez początkową?", "", 2.5, "Tak. Połącz teraz oba ilorazy.", "Podziel 5 dm³ przez 2 dm³.")
      ],
      link:{index:1,label:"Sprawdź tę samą zależność w zadaniu CKE 6.2"}
    },
    {
      plain:"Policz osobno pole pod odcinkiem AB i pole pod łamaną ACB. Pole na tym wykresie odpowiada pracy wykonanej przez gaz.",
      skill:"Porównuję pracę gazu na dwóch drogach na wykresie p(V).",
      hints:[
        "W obu drogach gaz ma tę samą zmianę objętości. Który odcinek jest pionowy?",
        "Drogę AB opisuje trapez. Na drodze ACB pracę daje tylko poziomy odcinek CB.",
        "Tu 1 kPa · 1 dm³ = 1 J. Możesz mnożyć wartości prosto z wykresu."
      ],
      explain:"Na pionowym odcinku ciśnienie może się zmieniać, a tłok się nie przesuwa. Brak zmiany objętości oznacza zerową pracę siły parcia.",
      probes:[
        probe("O ile zwiększa się objętość od A do B?", "dm³", 3, "Tak. To wspólna szerokość obu pól.", "Odejmij objętość w A od objętości w B."),
        probe("Jaka jest praca na pionowym odcinku AC?", "J", 0, "Tak. Zmiana objętości wynosi zero.", "Sprawdź, czy punkty A i C mają tę samą współrzędną na osi V.")
      ],
      link:{index:2,label:"Znajdź pracę w bilansie zadania CKE 6.3"}
    },
    {
      plain:"Ustal, ile ciepła gaz pobrał na każdej drodze. Wyjaśnij, dlaczego wyniki się różnią, choć stany początkowy i końcowy są takie same.",
      skill:"Odróżniam wielkość zależną od stanów końcowych od wielkości zależnej od drogi.",
      hints:[
        "Stany A i B są wspólne. Ustal, co w bilansie musi być takie samo.",
        "Na wykresie p(V) sprawdź pracę na każdej drodze. Porównaj ją z wynikami z zadania 3.2.",
        "Do wspólnej ΔU dodaj pracę osobno dla AB i dla ACB. Różnica ciepeł powinna być równa różnicy prac."
      ],
      explain:"Zmiana energii wewnętrznej zależy od stanów A i B. Praca zależy od drogi. Jeśli gaz wykonuje więcej pracy przy tym samym przyroście energii wewnętrznej, musi pobrać więcej ciepła.",
      probes:[
        probe("O ile wzrosła energia wewnętrzna gazu?", "J", 1200, "Tak. Ta sama wartość pasuje do obu dróg.",
          "Użyj ΔU = 3(pB·VB − pA·VA)/2. Pamiętaj, że 1 kPa · 1 dm³ = 1 J.")
      ],
      reason:{
        title:"Uzasadnij różnicę",question:"Dlaczego na drodze ACB gaz pobiera więcej ciepła?",
        options:[
          ["Wykonuje większą pracę przy tej samej zmianie energii wewnętrznej.", "Tak. Różnica ciepła wynosi tyle samo, co różnica pracy, czyli 150 J."],
          ["Gaz kończy na drodze ACB w wyższej temperaturze.", "Na obu drogach gaz kończy w B, więc temperatura końcowa jest wspólna."],
          ["Na pionowym odcinku AC gaz wykonuje dodatkową pracę.", "Na AC objętość jest stała. Porównaj pola pod drogami w zakresie, w którym objętość rzeczywiście rośnie."]
        ]
      },
      link:{index:2,label:"Znajdź tę samą zasadę w zadaniu CKE 6.3"}
    }
  ]
};
