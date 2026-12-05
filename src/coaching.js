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
