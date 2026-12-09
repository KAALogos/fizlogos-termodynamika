const meltingPhases = [
  {label:"Ciało stałe",interval:"Odcinek AB",title:"Ogrzewanie ciała stałego",start:10.5,end:23.5,
    text:"Substancja jeszcze się nie topi. Dostarczona energia ogrzewa ciało stałe.",
    eq:"Q = mcΔT", meaning:"Ciepło właściwe c mówi, ile energii potrzeba, by ogrzać 1 kg substancji o 1 K."},
  {label:"Topnienie",interval:"Odcinek BC",title:"Topnienie substancji",start:23.5,end:66.8,
    text:"Podczas topnienia próbka pobiera energię, choć jej temperatura się nie zmienia. Dzięki tej energii substancja przechodzi ze stanu stałego w ciecz.",
    eq:"Q = mL",meaning:"Ciepło topnienia L mówi, ile energii potrzeba, by stopić 1 kg substancji w temperaturze topnienia."},
  {label:"Ciecz",interval:"Odcinek CD",title:"Ogrzewanie cieczy",start:66.8,end:84.2,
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
      link:{index:1,label:"Zadanie fizLOGOS 1.2 – bilans energii"}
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
      link:{index:2,label:"Zadanie fizLOGOS 1.3 – ciepła właściwe"}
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
      link:{index:0,label:"Zadanie fizLOGOS 1.1 – czas topnienia"}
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
      link:{index:0,label:"Informator CKE – zadanie 21.1"}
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
        title:"Uzasadnienie wyniku",
        question:"Dlaczego do obliczenia energii topnienia używamy 40 W?",
        options:[
          ["Taka moc jest przekazywana próbce po uwzględnieniu strat.", "Tak. Próbka otrzymuje 40 J w każdej sekundzie. Tę moc mnożysz przez czas topnienia."],
          ["Moc grzałki maleje do 40 W, gdy temperatura przestaje rosnąć.", "Moc grzałki przez cały czas wynosi 48 W. Zastanów się, jak ta energia dzieli się między próbkę a otoczenie."],
          ["Temperatura jest stała, więc cała energia grzałki trafia do próbki.", "Stała temperatura mówi o przebiegu topnienia. Z treści wiesz, że część energii grzałki trafia też do otoczenia."]
        ]
      },
      link:{index:0,label:"Informator CKE – zadanie 21.1"}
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
      link:{index:1,label:"Informator CKE – zadanie 21.2"}
    }
  ]
};

const workPhases = [
  {label:"Stan gazu",interval:"Punkt wykresu",title:"Współrzędne stanu gazu",
    text:"Punkt na wykresie p(V) opisuje stan gazu. Współrzędną poziomą jest objętość, a pionową ciśnienie. Wartości odczytuje się zgodnie ze skalą i jednostką każdej osi.",
    eq:"p [Pa], V [m³]",meaning:"Wykres p(V) nie jest wykresem zmian wielkości w czasie. Punkt nie określa czasu trwania przemiany.",
    figure:"lekcja-punkt",caption:"Osie wykresu p(V)"},
  {label:"Praca objętościowa",interval:"Ruch tłoka",title:"Praca i zmiana objętości",
    text:"Praca objętościowa wiąże się z przemieszczaniem granicy układu pod działaniem siły. Ciśnienie określa siłę nacisku przypadającą na jednostkę powierzchni.",
    eq:"F = p·S",meaning:"S oznacza powierzchnię tłoka, a F wartość siły wywieranej przez gaz. Samo ciśnienie nie określa jeszcze wykonanej pracy.",
    figure:"lekcja-tlok",caption:"Siła nacisku na tłok"},
  {label:"Bilans energii",interval:"Układ i otoczenie",title:"Pierwsza zasada termodynamiki",
    text:"Energia wewnętrzna gazu może zmieniać się wskutek przekazywania ciepła oraz wykonywania pracy. W równaniu pierwszej zasady każda wielkość ma określony znak.",
    eq:"ΔU = Q + W; W = −W_g",meaning:"W oznacza pracę wykonaną nad gazem, a W_g pracę wykonaną przez gaz. Dodatnie Q oznacza ciepło pobrane netto przez gaz.",
    figure:"lekcja-bilans",caption:"Przekazywanie energii"}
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
      link:{index:0,label:"Zadanie fizLOGOS 2.1 – temperatury"}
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
      link:{index:0,label:"Zadanie fizLOGOS 2.1 – temperatury"}
    },
    {
      plain:"Oblicz ciepło pobrane przez gaz. Osobno wyznacz zmianę jego energii wewnętrznej i pracę wykonaną przez gaz.",
      skill:"Łączę pracę z wykresu p(V) i zmianę energii wewnętrznej w jednym bilansie.",
      hints:[
        "Gaz się rozpręża. Sprawdź też, czy iloczyn pV, a więc temperatura, wzrósł.",
        "Zmianę energii wewnętrznej oblicz z pB·VB − pA·VA. Pracę wyznacz z pola trapezu.",
        "W tej konwencji W_g oznacza pracę wykonaną przez gaz. Zapisz Q = ΔU + W_g."
      ],
      explain:"Gaz pobiera ciepło. Część pobranej energii zwiększa jego energię wewnętrzną. Resztę gaz przekazuje otoczeniu, wykonując pracę.",
      probes:[
        probe("O ile wzrosła energia wewnętrzna gazu?", "J", 1575,
          "Tak. Poprawnie obliczasz przyrost energii wewnętrznej ze stanów A i B.",
          "Dla tego gazu ΔU = 3(pB·VB − pA·VA)/2. Sprawdź też skalę osi."),
        probe("Jaką pracę wykonał gaz?", "J", 525, "Tak. To pole trapezu pod odcinkiem AB.",
          "Pomnóż średnią dwóch wartości ciśnienia przez przyrost objętości.")
      ],
      link:{index:2,label:"Zadanie fizLOGOS 2.3 – ciepło"}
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
      link:{index:1,label:"CKE 2026 – zadanie 6.2"}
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
      link:{index:2,label:"CKE 2026 – zadanie 6.3"}
    },
    {
      plain:"Ustal, ile ciepła gaz pobrał na każdej drodze. Wyjaśnij, dlaczego wyniki się różnią, choć stany początkowy i końcowy są takie same.",
      skill:"Odróżniam wielkość zależną od stanów końcowych od wielkości zależnej od drogi.",
      hints:[
        "Stany A i B są wspólne. Ustal, co w bilansie musi być takie samo.",
        "Na wykresie p(V) sprawdź pracę na każdej drodze. Porównaj ją z wynikami z zadania 2.2.",
        "Do wspólnej ΔU dodaj pracę osobno dla AB i dla ACB. Różnica ciepeł powinna być równa różnicy prac."
      ],
      explain:"Zmiana energii wewnętrznej zależy od stanów A i B. Praca zależy od drogi. Jeśli gaz wykonuje więcej pracy przy tym samym przyroście energii wewnętrznej, musi pobrać więcej ciepła.",
      probes:[
        probe("O ile wzrosła energia wewnętrzna gazu?", "J", 1200, "Tak. Ta sama wartość pasuje do obu dróg.",
          "Użyj ΔU = 3(pB·VB − pA·VA)/2. Pamiętaj, że 1 kPa · 1 dm³ = 1 J.")
      ],
      reason:{
        title:"Uzasadnienie różnicy ciepła",question:"Dlaczego na drodze ACB gaz pobiera więcej ciepła?",
        options:[
          ["Wykonuje większą pracę przy tej samej zmianie energii wewnętrznej.", "Tak. Różnica ciepła wynosi tyle samo, co różnica pracy, czyli 150 J."],
          ["Gaz kończy na drodze ACB w wyższej temperaturze.", "Na obu drogach gaz kończy w B, więc temperatura końcowa jest wspólna."],
          ["Na pionowym odcinku AC gaz wykonuje dodatkową pracę.", "Na AC objętość jest stała. Porównaj pola pod drogami w zakresie, w którym objętość rzeczywiście rośnie."]
        ]
      },
      link:{index:2,label:"CKE 2026 – zadanie 6.3"}
    }
  ]
};

const extraCoaching = {
  // Temat 1
  "0-cke2-0": {
    plain:"Oblicz, jaką część początkowej masy wody stanowiła masa wrzuconego lodu. Uwzględnij wszystkie etapy, przez które przechodzi lód.",
    skill:"Układam bilans cieplny obejmujący ogrzewanie, stygnięcie i topnienie.",
    hints:[
      "Rozpisz osobno, co dzieje się z wodą i co z lodem, aż do osiągnięcia stanu końcowego.",
      "Woda stygnie od 40°C do 0°C. Lód ogrzewa się do temperatury topnienia, a następnie się topi; każdy etap opisz osobnym wzorem na ciepło.",
      "Zrównaj M·c_w·40 K z m·(c_l·10 K + L). Przekształć równanie tak, aby po jednej stronie otrzymać m/M."
    ],
    explain:"Energia oddana przez stygnącą wodę zostaje w układzie. Pokrywa dwa różne procesy: ogrzewanie lodu i zmianę jego stanu skupienia."
  },
  // Temat 2
  "1-cke2-0": {
    plain:"Oceń trzy stwierdzenia dotyczące energii wewnętrznej, temperatury i wymiany ciepła podczas rozprężania.",
    skill:"Rozpoznaję skutki adiabatycznej zmiany objętości gazu.",
    hints:[
      "Przypomnij sobie, co oznacza słowo adiabatyczna. Ustal kierunek zmiany objętości.",
      "Zdecyduj, czy energia przekazywana przez pracę dopływa do gazu, czy z niego odpływa. Zapisz pierwszą zasadę termodynamiki.",
      "Porównaj znak ΔU ze znakiem W. Następnie dla ustalonej ilości gazu doskonałego powiąż znak ΔU ze zmianą temperatury; możesz też porównać iloczyny pV w obu stanach."
    ],
    explain:"W przemianie adiabatycznej jedyną rozpatrywaną drogą zmiany energii wewnętrznej jest praca. Energia wewnętrzna ustalonej ilości gazu doskonałego zależy od jego temperatury."
  },
  "1-cke2-1": {
    plain:"Wyznacz z wykresu i podanej zależności wartość wykładnika k. Użyj obu stanów gazu.",
    skill:"Wyznaczam wykładnik potęgi z równania opisującego przemianę gazu.",
    hints:[
      "Odczytaj ciśnienie i objętość w stanach A oraz B. Wielkość p·Vᵏ jest taka sama w obu stanach.",
      "Zapisz pA·VAᵏ = pB·VBᵏ. Podziel stronami tak, aby po lewej pozostał iloraz objętości podniesiony do potęgi k.",
      "Z równania (VA/VB)ᵏ = pB/pA otrzymasz k = log(pB/pA)/log(VA/VB). Użyj tej samej podstawy obu logarytmów."
    ],
    explain:"Równość p·Vᵏ w obu stanach pozwala zastąpić stałą ilorazami odczytanych wartości. Logarytm umożliwia obliczenie nieznanego wykładnika; jednostki skracają się w każdym ilorazie."
  },
  "1-cke2-2": {
    plain:"Oblicz, o ile kelwinów zmieniła się temperatura gazu. Skorzystaj z podanej pracy i ciepła molowego.",
    skill:"Wyznaczam wartość zmiany temperatury z bilansu przemiany adiabatycznej.",
    hints:[
      "Ustal, która wielkość w pierwszej zasadzie termodynamiki jest zerowa w tej przemianie.",
      "Gaz się rozpręża, więc W jest ujemne. Zapisz zmianę energii wewnętrznej przez n, C_v i ΔT.",
      "Skoro Q = 0, to n·C_v·|ΔT| = |W_AB|. Podziel podaną pracę przez n·(3R/2)."
    ],
    explain:"C_v pozwala opisać zmianę energii wewnętrznej gazu doskonałego również w przemianie o zmiennej objętości. W przemianie adiabatycznej wartość bezwzględna tej zmiany jest równa wartości bezwzględnej pracy."
  },
  // Temat 3
  "2-cke2-0": {
    plain:"Ustal kierunek wymiany ciepła na izotermie C–A i porównaj całkowite ciepło pobrane oraz oddane podczas cyklu.",
    skill:"Wnioskuję o przepływie ciepła z przebiegu izotermy i kierunku obiegu cyklu.",
    hints:[
      "Sprawdź kierunek zmiany objętości w C–A oraz kierunek obiegu całej pętli.",
      "W izotermie gazu doskonałego ΔU = 0. W całym cyklu również ΔU = 0, ale z innego powodu: gaz wraca do stanu początkowego.",
      "Dla C–A ustal znak W_g i skorzystaj z Q = ΔU + W_g. Dla całego cyklu ustal znak W_g z kierunku obiegu i porównaj go z Q_pob − Q_odd."
    ],
    explain:"Stała temperatura i powrót do stanu początkowego pozwalają w obu bilansach wyzerować zmianę energii wewnętrznej. Znak pracy wskazuje wtedy znak ciepła netto, lecz nie oznacza braku wymiany energii w poszczególnych przemianach."
  },
  "2-cke2-1": {
    plain:"Wyznacz temperaturę gazu w stanie A, odczytując z wykresu odpowiednie parametry. Podaj temperaturę bezwzględną.",
    skill:"Obliczam temperaturę stanu gazu z wykresu p(V) i równania stanu.",
    hints:[
      "Znajdź punkt A i odczytaj jego dwie współrzędne wraz z jednostkami osi.",
      "Przelicz ciśnienie z MPa na Pa, a objętość z dm³ na m³. Liczba moli jest podana.",
      "Z pA·VA = n·R·TA wyznacz TA. Podziel iloczyn ciśnienia i objętości w jednostkach SI przez nR."
    ],
    explain:"Iloczyn ciśnienia w paskalach i objętości w metrach sześciennych ma jednostkę dżula. Podzielenie go przez nR daje temperaturę w kelwinach."
  },
  "2-cke2-2": {
    plain:"Oszacuj pracę użyteczną gazu w całym cyklu i wybierz pasującą wartość. Uwzględnij również sprężanie po krzywej.",
    skill:"Wyznaczam pracę netto z pola wnętrza cyklu o krzywoliniowej granicy.",
    hints:[
      "Zaznacz obszar ograniczony wszystkimi trzema przemianami. Nie myl go z polem pod jednym odcinkiem.",
      "Sprawdź, ile energii odpowiada jednej kratce, mnożąc jej szerokość w m³ przez wysokość w Pa. Pionowy odcinek nie daje pracy.",
      "Zlicz pełne kratki wewnątrz pętli i oszacuj sumę części kratek przeciętych izotermą. Pomnóż łączną liczbę kratek przez energię odpowiadającą jednej kratce i porównaj z odpowiedziami."
    ],
    explain:"Praca rozprężania jest opisana polem pod górnym odcinkiem, a wartość pracy sprężania – polem pod dolną krzywą. Ich różnica odpowiada polu wnętrza pętli; nie trzeba znać dokładnego wzoru na pole pod izotermą, aby oszacować tę pracę."
  },
  // Temat 4
  "3-cke-0": {
    plain:"Porównaj temperatury bezwzględne gazu w stanach S_2 i S_4. Wybierz właściwy stosunek.",
    skill:"Wyznaczam iloraz temperatur z parametrów dwóch stanów gazu.",
    hints:[
      "Odczytaj ciśnienie i objętość dla każdego z dwóch wskazanych stanów.",
      "Zapisz równanie pV = nRT dla S_2 i dla S_4. Liczba moli gazu się nie zmienia.",
      "Utwórz iloraz (p_2·V_2)/(p_4·V_4), zachowując właściwą kolejność stanów. Skróć wspólne czynniki p_1 i V_1."
    ],
    explain:"Temperatura zależy od iloczynu pV, a nie od samego ciśnienia czy samej objętości. Przy ustalonej ilości gazu iloraz temperatur można obliczyć bez znajomości n."
  },
  "3-cke-1": {
    plain:"Porównaj wartości prac na dwóch poziomych odcinkach cyklu. Następnie ustal, w których z wymienionych przemian gaz pobiera ciepło.",
    skill:"Porównuję prace i określam kierunek wymiany ciepła na wykresie p(V).",
    hints:[
      "Rozpoznaj odcinki izobaryczne i izochoryczne. Zaznacz kierunki strzałek.",
      "Wartość pracy na poziomym odcinku to p·|ΔV|. W przemianach wskazanych w drugim stwierdzeniu prześledź zmianę iloczynu pV.",
      "Porównaj ciśnienia i długości obu poziomych odcinków. Dla S_1–S_2 użyj Q = ΔU, a dla S_2–S_3 użyj Q = ΔU + W_g i ustal znak każdej wielkości."
    ],
    explain:"Porównując wartości bezwzględne pracy, uwzględniamy zarówno ciśnienie, jak i zmianę objętości. O kierunku przepływu ciepła decyduje bilans zmiany energii wewnętrznej i pracy gazu."
  },
  "3-cke-2": {
    plain:"Porównaj wartości bezwzględne ciepła w dwóch przemianach o stałej objętości. Zachowaj kolejność podaną w ilorazie.",
    skill:"Porównuję ciepło w przemianach izochorycznych na podstawie wykresu p(V).",
    hints:[
      "Znajdź pionowe odcinki S_1–S_2 i S_3–S_4. Porównaj ich zmiany ciśnienia oraz objętości.",
      "W izochorze |Q| = n·C_v·|ΔT|, a nR·|ΔT| = V·|Δp|.",
      "Zapisz iloraz V_12·|Δp_12|/(V_34·|Δp_34|), gdzie V_12 i V_34 to stałe objętości odpowiednich przemian. Skróć równe czynniki."
    ],
    explain:"Na izochorze gaz nie wykonuje pracy objętościowej, więc ciepło odpowiada zmianie jego energii wewnętrznej. Taka sama zmiana ciśnienia może odpowiadać różnym zmianom temperatury, jeśli objętości są różne."
  },
  "3-cke-3": {
    plain:"Oblicz sprawność silnika. Wykorzystaj pole wnętrza cyklu oraz podane ciepło oddane chłodnicy.",
    skill:"Wyznaczam sprawność silnika z pracy użytecznej i bilansu cyklu.",
    hints:[
      "Odczytaj wysokość i szerokość prostokąta, który tworzą cztery przemiany.",
      "Pole prostokąta odpowiada pracy użytecznej W_{g,cykl}. Z bilansu pełnego cyklu wyznacz Q_pob na podstawie tej pracy i Q_odd.",
      "Zapisz η = W_{g,cykl}/(W_{g,cykl} + Q_odd). Podstaw wartości wyrażone w jednostkach p_{1}V_1 i skróć ten wspólny czynnik."
    ],
    explain:"W pełnym cyklu energia wewnętrzna się nie zmienia, dlatego ciepło pobrane pokrywa pracę użyteczną oraz ciepło oddane. Sprawność jest stosunkiem pracy do energii pobranej, a nie do energii oddanej."
  },
  "3-cke2-0": {
    plain:"Porównaj wartości bezwzględne prac na poziomych odcinkach i wartości bezwzględne ciepeł na pionowych odcinkach cyklu.",
    skill:"Rozróżniam zależności opisujące pracę izobaryczną i ciepło izochoryczne.",
    hints:[
      "Wskaż, na których odcinkach nie zmienia się ciśnienie, a na których objętość.",
      "Dla odcinków poziomych użyj p·|ΔV|. Dla pionowych połącz |Q| = n·C_v·|ΔT| z równaniem gazu doskonałego.",
      "Oblicz osobno iloraz iloczynów p·|ΔV| oraz iloraz iloczynów V·|Δp| w kolejności podanej w każdym stwierdzeniu. Porównaj je z wartościami w poleceniu."
    ],
    explain:"Praca na izobarze zależy od ciśnienia i zmiany objętości. Ciepło na izochorze zależy od zmiany temperatury, którą z równania stanu można powiązać z objętością i zmianą ciśnienia."
  },
  "3-cke2-1": {
    plain:"Oblicz iloraz temperatur w stanach G_2 i G_4. Uważaj, który stan ma znaleźć się w liczniku.",
    skill:"Porównuję temperatury bezwzględne na podstawie iloczynów pV.",
    hints:[
      "Odczytaj współrzędne obu wskazanych punktów.",
      "Wyraź każdą temperaturę jako iloczyn ciśnienia i objętości podzielony przez nR.",
      "Zapisz T_2/T_4 = (pG_2·VG_2)/(pG_4·VG_4). Skróć wspólne jednostki i czynniki, a następnie oblicz iloraz."
    ],
    explain:"Ciśnienie i objętość obu stanów wspólnie decydują o temperaturze. W ilorazie dla tej samej ilości gazu n i R się skracają."
  },
  "3-cke2-2": {
    plain:"Wyznacz pracę użyteczną oraz całkowite ciepło pobrane przez gaz. Z tych dwóch wartości oblicz sprawność silnika.",
    skill:"Wyznaczam sprawność cyklu, sumując ciepło pobierane w różnych przemianach.",
    hints:[
      "Ustal kierunek obiegu i pole wnętrza pętli. Sprawdź, na których odcinkach rośnie temperatura gazu.",
      "Dla izochory użyj Q = n·C_v·ΔT, a dla izobary Q = n·C_p·ΔT. Oblicz C_p = C_v + R i wykorzystaj równanie stanu do zastąpienia nR·ΔT zmianą pV.",
      "Dodaj dodatnie ciepła z odcinków ogrzewania. Podziel pole wnętrza cyklu przez tę sumę; wyraź wszystkie energie w tej samej jednostce p_{1}V_1."
    ],
    explain:"Całe ciepło pobrane jest sumą ciepła przekazanego do gazu w odpowiednich przemianach, a nie sumą algebraiczną ciepeł w cyklu. Przy stałym ciśnieniu część energii pokrywa pracę gazu, dlatego potrzebne jest C_p, nie C_v."
  },
  "3-cke3-0": {
    plain:"Uzasadnij nierówność dotyczącą ciepła oddanego i pobranego w cyklu odwróconym. Połącz wykres pracy z pierwszą zasadą termodynamiki.",
    skill:"Wyprowadzam nierówność dotyczącą ciepła z bilansu cyklu odwróconego.",
    hints:[
      "Sprawdź, która krzywa odpowiada rozprężaniu, a która sprężaniu, i porównaj pola pod nimi.",
      "Wartość pracy netto nad gazem to |W_spr| − |W_roz|. Ustal znak tej różnicy. Co dzieje się z energią wewnętrzną w pełnym cyklu?",
      "Zapisz 0 = |Q_pob| − |Q_odd| + |W_spr| − |W_roz|. Przenieś składniki cieplne na jedną stronę i wykorzystaj wcześniej ustalony znak różnicy prac."
    ],
    explain:"Pole pod krzywą odpowiada wartości pracy objętościowej; prace sprężania i rozprężania w bilansie mają przeciwne znaki. Powrót do stanu początkowego pozwala związać różnicę prac z różnicą ilości przekazywanego ciepła."
  },
  "3-cke3-1": {
    plain:"Znajdź przemiany, podczas których gaz pobiera ciepło, i oblicz ich łączny wkład. Nie odejmuj ciepła oddanego.",
    skill:"Obliczam całkowite ciepło pobrane w cyklu odwróconym z wykresu p(V).",
    hints:[
      "Rozpoznaj przemiany izobaryczne i izochoryczne. Na każdym odcinku porównaj iloczyn pV na początku i na końcu.",
      "Na odcinkach, na których temperatura rośnie, oblicz nR·ΔT = pkon·Vkon − ppocz·Vpocz. Zależnie od przemiany dobierz C_v albo C_p.",
      "Dla wybranej izobary pomnóż zmianę pV przez C_p/R, a dla wybranej izochory przez C_v/R. Uwzględnij mnożniki obu osi wykresu i dodaj uzyskane dodatnie ciepła."
    ],
    explain:"Na izochorze ciepło zmienia energię wewnętrzną, a na izobarze uwzględnia także pracę gazu. Całkowite ciepło pobrane obejmuje tylko te części cyklu, w których energia dopływa w postaci ciepła."
  },
  "3-cke4-0": {
    plain:"Wybierz schemat, na którym kierunki i szerokości wstęg odpowiadają bilansowi energii pompy ciepła.",
    skill:"Odczytuję kierunek i względną wielkość przepływów energii na diagramie.",
    hints:[
      "Rozróżnij obszar chłodniejszy, obszar cieplejszy oraz czynnik roboczy. Odczytaj kierunki strzałek ciepła.",
      "Sprawdź, która praca jest dostarczana do czynnika, a która wykonywana przez czynnik. Porównaj obie szerokości.",
      "Dla każdej możliwości sprawdź bilans: suma szerokości wstęg dopływających do czynnika ma być równa sumie szerokości wstęg odpływających. Wykorzystaj również podane porównanie W_spr i W_roz."
    ],
    explain:"Szerokości wstęg przedstawiają wartości bezwzględne transferów energii, a strzałki ich kierunki. W pełnym cyklu energia wewnętrzna czynnika nie zmienia się, więc całkowity dopływ energii musi odpowiadać całkowitemu odpływowi."
  },
  "3-cke4-1": {
    plain:"Oceń stwierdzenia dotyczące efektywności, ilości ciepła oraz kierunku jego przepływu w pompie ciepła.",
    skill:"Stosuję bilans pompy ciepła i drugą zasadę termodynamiki do oceny stwierdzeń.",
    hints:[
      "Zapisz definicję EPC oraz bilans pełnego cyklu. Rozróżnij ciepło pobrane i oddane.",
      "Przy takim samym cieple oddanym porównaj potrzebną pracę w zależności od ciepła pobranego. Ustal, jaki wpływ ma dodatnia praca dostarczona do czynnika na bilans.",
      "Użyj W_cal = Q_odd − Q_pob oraz EPC = Q_odd/W_cal dla pierwszych dwóch stwierdzeń. W trzecim rozróżnij proces samorzutny od wymuszonego dostarczeniem pracy."
    ],
    explain:"Efektywność zależy od energii dostarczonej przez pracę, ale pompa pobiera także energię z chłodniejszego obszaru. Druga zasada termodynamiki rozróżnia samorzutny przepływ ciepła od przepływu wymuszonego działaniem urządzenia."
  },
  "3-cke4-2": {
    plain:"Oblicz najmniejszą pracę potrzebną do dostarczenia podanej ilości ciepła w ciągu godziny. Skorzystaj z granicy efektywności.",
    skill:"Wyznaczam minimalną pracę pompy ciepła z granicy jej efektywności.",
    hints:[
      "Ustal, która temperatura dotyczy obszaru chłodniejszego, a która cieplejszego. Obie przelicz na kelwiny.",
      "Podstaw temperatury do EPC_max = T_2/(T_2 − T_1). Najmniejszej pracy przy zadanym cieple oddanym odpowiada największa efektywność.",
      "Z EPC_max = Q_odd/W_cal wyznacz W_cal = Q_odd/EPC_max. Użyj całej ilości ciepła oddanej w godzinę i pozostaw wynik w kJ."
    ],
    explain:"Przy stałej ilości oddawanego ciepła wzrost efektywności oznacza mniejsze zapotrzebowanie na pracę. Granicę efektywności wyznaczają temperatury bezwzględne zbiorników, a nie temperatury w skali Celsjusza."
  },
  // Wiązka fizLOGOS T04
  "3-own-0": {
    plain:"Wyznacz pole wnętrza cyklu. Następnie osobno oblicz ciepło w każdej przemianie, podczas której gaz się ogrzewa, i wyznacz sprawność.",
    skill:"Obliczam sprawność silnika z wykresu cyklu i ciepeł molowych gazu.",
    hints:[
        "Rozpoznaj odcinki izochoryczne i izobaryczne. Na każdym sprawdź, jak zmienia się iloczyn pV.",
        "Na izochorze użyj C_v, na izobarze C_p. Pamiętaj, że nR·ΔT jest równe zmianie iloczynu pV.",
        "Dodaj dodatnie ciepła z A–B i B–C. Pole wnętrza prostokąta podziel przez otrzymaną sumę."
    ],
    explain:"Praca użyteczna jest różnicą prac rozprężania i sprężania. Całkowite ciepło pobrane obejmuje oba odcinki ogrzewania, a wybór ciepła molowego zależy od rodzaju przemiany."
  },
  "3-own-1": {
    plain:"Oblicz różnicę prac dostarczonej i odzyskanej. Następnie wyznacz brakujące ciepło z bilansu energii całego cyklu.",
    skill:"Rozróżniam pracę sprężania, pracę rozprężania i pracę netto w cyklu odwróconym.",
    hints:[
        "Rozpoznaj, która z prac oznacza dopływ energii do czynnika, a która odpływ.",
        "Przypisz pracom przeciwne znaki zgodnie z konwencją W. Pamiętaj o zerowej zmianie energii wewnętrznej w całym cyklu.",
        "W_cal = |W_spr| − |W_roz|. Z równania 0 = Q_pob − Q_odd + W_cal wyznacz Q_pob."
    ],
    explain:"Podczas sprężania energia dopływa do czynnika, a podczas rozprężania część tej energii jest oddawana w postaci pracy. W pełnym cyklu do ciepła pobranego dodaje się tylko różnicę tych prac, nie ich sumę, aby otrzymać ciepło oddane."
  },
  "3-own-2": {
    plain:"Oblicz efektywność z podanych energii. Następnie wyznacz niezależnie jej teoretyczną granicę z temperatur obu zbiorników.",
    skill:"Odróżniam rzeczywistą efektywność pompy od granicy wynikającej z temperatur zbiorników.",
    hints:[
        "Ustal, która wartość oznacza użyteczne ciepło oddane, a która pracę dostarczoną do urządzenia.",
        "Podziel ciepło oddane przez pracę. Temperatury do drugiego rachunku przelicz zgodnie z podanym przelicznikiem.",
        "W granicy teoretycznej podziel temperaturę cieplejszego zbiornika w kelwinach przez różnicę temperatur obu zbiorników."
    ],
    explain:"EPC opisuje efekt grzewczy przypadający na jednostkę dostarczonej pracy. EPC_max jest niezależną granicą wyznaczoną przez temperatury zbiorników i nie musi być osiągana przez rzeczywiste urządzenie."
  }
};
