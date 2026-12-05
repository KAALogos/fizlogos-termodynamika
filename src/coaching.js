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
      plain:"Porównaj czas potrzebny na ogrzanie lodu i wody o tyle samo kelwinów. Oblicz iloraz ciepła właściwego wody i ciepła właściwego lodu.",
      skill:"Porównuję ciepła właściwe z dwóch odcinków wykresu ogrzewania.",
      hints:[
        "Użyj dwóch rosnących odcinków wykresu.",
        "Na obu wybierz taki sam przyrost temperatury. Odczytaj, ile trwało każde ogrzewanie.",
        "Masa i moc są takie same. Iloraz ciepeł właściwych jest równy ilorazowi czasów ogrzewania."
      ],
      explain:"Lód i wodę ogrzewamy z tą samą mocą, a masa próbki się nie zmienia. Większe ciepło właściwe oznacza, że ogrzanie próbki o tę samą różnicę temperatur trwa dłużej.",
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
      explain:"Poziomy odcinek wykresu oznacza stałą temperaturę. Grzałka nadal dostarcza energię. W tym czasie próbka przechodzi ze stanu stałego w ciecz.",
      probes:[
        probe("W której chwili zaczęło się topnienie?", "s", 60, "Poprawnie odczytujesz początek topnienia.", "Znajdź punkt, w którym rosnąca linia przechodzi w poziomą."),
        probe("W której chwili skończyło się topnienie?", "s", 260, "Poprawnie odczytujesz chwilę zakończenia.", "Znajdź punkt, w którym temperatura znowu zaczyna rosnąć.", {200:"200 s to czas trwania topnienia. Odczytaj z osi czasu chwilę, w której topnienie się skończyło."})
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
        probe("Ile trwało topnienie według Twoich obliczeń?", "s", 200, "Dobrze odczytujesz czas topnienia.", "Odejmij czas odczytany dla punktu B od czasu odczytanego dla punktu C.", {260:"Podałeś chwilę zakończenia topnienia. Odejmij od niej chwilę, w której topnienie się zaczęło."}),
        probe("Z jaką mocą grzałka przekazuje energię próbce?", "W", 40, "Poprawnie uwzględniasz straty do otoczenia.", "Od mocy grzałki odejmij moc, z jaką energia ucieka do otoczenia.", {48:"Wpisałeś pełną moc grzałki. W każdej sekundzie grzałka dostarcza 48 J. Z tego 8 J trafia do otoczenia. Ile energii w ciągu sekundy otrzymuje próbka?",8:"To moc, z jaką energia ucieka do otoczenia. Odejmij ją od mocy grzałki."}),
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
  {label:"Stany A i B",interval:"Stan początkowy i końcowy",title:"Ta sama zmiana energii wewnętrznej",
    text:"Gaz przechodzi ze stanu A do stanu B. Na obu drogach zmiana temperatury jest taka sama, więc zmiana energii wewnętrznej gazu też jest taka sama.",
    eq:"ΔU = nCᵥΔT",meaning:"Zmiana energii wewnętrznej tego gazu zależy od temperatury początkowej i końcowej.",
    layer:"states",caption:"Wspólne stany A i B"},
  {label:"Droga AB",interval:"Odcinek prosty",title:"Pracę gazu obliczysz z pola trapezu",
    text:"Gaz rozpręża się, a ciśnienie rośnie liniowo. Na wykresie p(V) pole pod odcinkiem AB przedstawia pracę wykonaną przez gaz.",
    eq:"Wg = (pA + pB)ΔV/2",meaning:"Oblicz średnią arytmetyczną ciśnień w A i B. Pomnóż ją przez przyrost objętości.",
    layer:"trapezoid",caption:"Pole pod drogą AB"},
  {label:"Droga ACB",interval:"Dwa odcinki",title:"Na odcinku AC praca gazu jest zerowa",
    text:"Na odcinku AC objętość gazu się nie zmienia. Od C do B gaz rozpręża się pod stałym ciśnieniem. Jego pracę obliczysz z pola prostokąta pod odcinkiem CB.",
    eq:"Wg = pΔV",meaning:"Na drodze ACB gaz wykonuje większą pracę niż na AB. W obu przypadkach jego energia wewnętrzna zmienia się o tyle samo. Na drodze ACB gaz pobiera więc więcej ciepła.",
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
      plain:"Oblicz stosunek temperatury w stanie B do temperatury w stanie A. Dla każdego stanu odczytaj z wykresu ciśnienie i objętość.",
      skill:"Wyznaczam stosunek temperatur z iloczynów pV.",
      hints:[
        "Zapisz równanie gazu dla stanu A i dla stanu B.",
        "Podziel równanie dla B przez równanie dla A. Liczba moli i stała gazowa się skrócą.",
        "Podziel iloczyn pB·VB przez iloczyn pA·VA. Możesz użyć liczb odczytanych z osi w tej samej skali."
      ],
      explain:"Przy stałej liczbie moli temperatura w kelwinach jest proporcjonalna do iloczynu ciśnienia i objętości. W ilorazie możesz użyć wartości wprost z osi, bo ich jednostki skrócą się.",
      probes:[
        probe("Ile razy rośnie objętość od A do B?", "", 2.5, "Tak. Objętość jest jednym z dwóch czynników.", "Odczytaj obie objętości i podziel końcową przez początkową."),
        probe("Ile razy rośnie ciśnienie od A do B?", "", 2.5, "Tak. Teraz połącz oba czynniki.", "Odczytaj oba ciśnienia i podziel końcowe przez początkowe.")
      ],
      link:{index:0,label:"Zastosuj tę metodę w zadaniu fizLOGOS 3.1"}
    },
    {
      plain:"Oblicz ciepło pobrane przez gaz. Osobno wyznacz zmianę jego energii wewnętrznej i pracę wykonaną przez gaz.",
      skill:"Łączę pracę z wykresu p(V) i zmianę energii wewnętrznej w jednym bilansie.",
      hints:[
        "Gaz się rozpręża. Sprawdź też, czy iloczyn pV, a więc temperatura, wzrósł.",
        "Zmianę energii wewnętrznej oblicz z pB·VB − pA·VA. Pracę wyznacz z pola trapezu.",
        "W tej konwencji Wg oznacza pracę wykonaną przez gaz. Zapisz Q = ΔU + Wg."
      ],
      explain:"Gaz pobiera ciepło. Część pobranej energii zwiększa jego energię wewnętrzną. Resztę gaz przekazuje otoczeniu, wykonując pracę.",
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
      explain:"Na pionowym odcinku wykresu p(V) ciśnienie się zmienia, a objętość pozostaje stała. Gdy objętość się nie zmienia, praca gazu jest zerowa.",
      probes:[
        probe("O ile zwiększa się objętość od A do B?", "dm³", 3, "Tak. Na obu drogach objętość rośnie o 3 dm³.", "Odejmij objętość w A od objętości w B."),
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
