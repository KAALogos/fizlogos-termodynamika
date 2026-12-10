# Poprawki z audytu GPT (drgania.md, C.2) i podział działu na 3 tematy
from pathlib import Path
p=Path("src/tasks_drg.js"); s=p.read_text("utf8")
R=[
("Tam wychylenie jest największe, a siła wypadkowa i przyspieszenie mają największą wartość.","Tam wartość bezwzględna wychylenia jest największa, a siła wypadkowa i przyspieszenie mają największe wartości."),
("W chwili 0,4 s ciężarek jest w skrajnym położeniu (v = 0, największe przyspieszenie), a w chwili 0,5 s przechodzi przez położenie równowagi (największa prędkość, przyspieszenie równe zeru).","W chwili 0,4 s ciężarek jest w skrajnym położeniu (v_y = 0, największa wartość przyspieszenia), a w chwili 0,5 s przechodzi przez równowagę (największa wartość prędkości, przyspieszenie równe zeru)."),
("To ciężar ciężarka, czyli siła sprężystości w położeniu równowagi. W najniższym położeniu sprężyna jest bardziej rozciągnięta.","To wartość siły grawitacji, równa wartości siły sprężystości w położeniu równowagi. W najniższym położeniu sprężyna jest bardziej rozciągnięta."),
("To siła wypadkowa m·a_max. Siła sprężystości jest od niej większa o ciężar ciężarka.","To wartość siły wypadkowej m·a_max. W najniższym położeniu do tej wartości trzeba dodać mg, aby uzyskać wartość siły sprężystości."),
("Wartość przyspieszenia rośnie od 0 do 0,25 m/s², a w ruchu harmonicznym a jest proporcjonalne do wychylenia, więc odległość od położenia równowagi rośnie.","Wartość przyspieszenia rośnie od 0 do 0,25 m/s². Ponieważ a_x = −ω²x, wartość przyspieszenia jest proporcjonalna do wartości bezwzględnej wychylenia, więc odległość od równowagi rośnie."),
('"0.0025":"Sprawdź mnożenie: 0,10 kg · 0,25 m/s²."','"0.0025":"Przyjęto masę 0,01 kg zamiast 0,10 kg. Sprawdź miejsce przecinka w danych."'),
('          [],"Okres odczytaj jako odstęp między dwoma kolejnymi maksimami wykresu."','          ["Odczytałem a_max z wykresu.","Zastosowałem II zasadę dynamiki F_max = m·a_max.","Odczytałem pełny okres T i obliczyłem f = 1/T."],"Okres odczytaj jako odstęp między dwoma kolejnymi maksimami wykresu."'),
("a_max·T/(2π) = 0,25·3,2/(2π) m/s ≈ 0,13 m/s.","a_max·T/(2π) = 0,25·3,2/(2π) m/s ≈ 0,127 m/s ≈ 0,13 m/s."),
('"Dodano wartości sił zamiast współrzędnych: F_{w x} = F_{s x} + F_{c x} = 2 N − 1 N."','"Dodano wartości sił: 2 N + 1 N = 3 N. Należy dodać współrzędne: +2 N + (−1 N) = +1 N."'),
('"0.635":"Użyto wydłużenia 10 cm. W warunku równowagi mg = kΔx_0 wydłużenie wynosi 5 cm."','"0.634":"Użyto wydłużenia 10 cm zamiast 5 cm w warunku równowagi."'),
("Siła wypadkowa ma postać F_w = −kΔx_1, gdzie Δx_1 to wychylenie z położenia równowagi","Współrzędna siły wypadkowej ma postać F_{w x} = −kΔx_1, gdzie Δx_1 = x − x_0 jest wychyleniem ze znakiem od położenia równowagi"),
('["Zapisałem T = t_n/n."]','["Zapisałem T = t_n/n.","Przekształciłem równanie i obliczyłem liczbę pełnych drgań."]'),
('"I.7, I.14")','"I.7, I.13")'),
("Sprężyna ma pomijalną masę, więc siła wypadkowa na nią jest zerowa: obie jej końce działają na klocki siłami o równych wartościach.","W modelu sprężyny o pomijalnej masie siły wywierane na jej końce przez klocki mają równe wartości i przeciwne zwroty. Z III zasady dynamiki wynika, że także siły sprężyny działające na oba klocki mają równe wartości i przeciwne zwroty."),
("Sprężyna przestaje się skracać, gdy klocki mają równe prędkości – wtedy ich prędkość względna jest zerowa.","W chwili maksymalnego ściśnięcia długość sprężyny osiąga minimum, więc chwilowa szybkość jej zmiany jest zerowa. Współrzędne prędkości klocków są wtedy równe, a ich prędkość względna wynosi zero."),
('"12.2":"Energia kinetyczna przy maksymalnym ściśnięciu to (1/2)(2m)v_2² – uwzględnij oba klocki."','"12.2":"W energii kinetycznej przy maksymalnym ściśnięciu uwzględniono tylko jeden klocek (mv_2²/2 zamiast 2m·v_2²/2)."'),
('num("T",0.449,"s",','num("T",0.4486,"s",'),
('"0.102":"Odwrócono iloraz: g = 4π²x/T², a nie T²/(4π²x)."},0.08)','"0.102":"Odwrócono iloraz: g = 4π²x/T², a nie T²/(4π²x)."},0.03)'),
('section:"Drgania",title:"Siła sprężystości, okres i energia drgań",code:"D2",icon:"T = 2π√(m/k)",tag:"Ciężarek na sprężynie i zasady zachowania",','section:"Drgania",title:"Siła sprężystości i okres drgań",code:"D2",icon:"T = 2π√(m/k)",tag:"Ciężarek na sprężynie i pomiar okresu",'),
('''    cke3:{
      step:"czerwiec 2026"''','''  },
  {
    section:"Drgania",title:"Energia drgań i zderzenia sprężyste",code:"D3",icon:"kx²/2",tag:"Energia sprężystości i zasady zachowania",transfer:"",
    cke:{
      step:"czerwiec 2026"'''),
("// Kolejność tematów: wykresy ruchu harmonicznego → siła sprężystości, okres i energia drgań","// Kolejność tematów (po audycie GPT 10.12): wykresy ruchu harmonicznego → siła sprężystości i okres → energia drgań i zderzenia sprężyste"),
]
for a,b in R:
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
p.write_text(s,encoding="utf8")
print("poprawek:",len(R))
