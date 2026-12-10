# Wiązki GPT (elektrostatyka.md, część D) → src/tasks_el.js; E02: odpowiedzi opisowe jako wybory zamiast kodów 1–3
import re
from pathlib import Path
md = Path("work/el/gpt/elektrostatyka.md").read_text("utf8")
blocks = re.findall(r"## (E0\d)[^\n]*\n\n```javascript\n(.*?)```", md, flags=re.S)
assert [b[0] for b in blocks] == ["E01", "E02", "E03"]
code = {k: v for k, v in blocks}
def sub(s, a, b):
    assert s.count(a) == 1, a[:60]
    return s.replace(a, b)
e1 = code["E01"]
e1 = sub(e1, 'openTask("1.1",', 'sketchTask(openTask("1.1",')
e1 = sub(e1, '"I.5, II.12, VII.2"),', '"I.5, II.12, VII.2")),')
e1 = sub(e1, 'openTask("1.3",', 'sketchTask(openTask("1.3",')
e1 = sub(e1, '"I.5, VII.3, VII.4")\n    ]', '"I.5, VII.3, VII.4"))\n    ]')
e3 = code["E03"]
e3 = sub(e3, 'openTask("3.1",', 'sketchTask(openTask("3.1",')
e3 = sub(e3, '"I.5, I.6, II.14, VII.7"),', '"I.5, I.6, II.14, VII.7")),')
e2 = code["E02"]
t21 = e2[e2.index('      openTask("2.1"'):e2.index('      openTask("2.2"')]
t23 = e2[e2.index('      openTask("2.3"'):e2.rindex("\n    ]")]
new21 = '''      rows(quiz("2.1","Indukcja i zwrot oddziaływania","Czasza jest początkowo obojętna. Wybierz znak ładunku na powierzchni czaszy bliższej kulce oraz rodzaj oddziaływania kulki z czaszą. Uzasadnij oba wybory, wskazując ruch elektronów.",[
        "Ładunek na bliższej kulce powierzchni czaszy jest:",
        "Kulka i czasza:"
      ],["dodatni","przyciągają się"],2,[
        "Ujemna kulka odpycha elektrony ku dalszej części metalu. Bliżej kulki pozostaje niedobór elektronów, czyli dodatni ładunek powierzchniowy; suma ładunków czaszy nadal wynosi zero.",
        "Bliższy obszar dodatni przyciąga kulkę silniej, niż dalszy obszar ujemny ją odpycha, więc przeważa przyciąganie."
      ],"Porównaj zwrot siły na elektrony i odległości obszarów o przeciwnych znakach.","VII.1, VII.6, VI.4 (SP)"),[["ujemny","równy 0","dodatni"],["odpychają się","nie oddziałują wypadkowo","przyciągają się"]]),
'''
new23 = '''      rows(quiz("2.3","Znak ładunku przewodnika","Wróć do doświadczenia z metalową czaszą i ujemną kulką. W drugim doświadczeniu, przy tej samej geometrii, kulka nie doświadcza wypadkowej siły elektrycznej od czaszy. Ustal znak całkowitego ładunku czaszy i uzasadnij odpowiedź bez traktowania czaszy jak dokładnie dwóch ładunków punktowych.",[
        "Całkowity ładunek czaszy jest:"
      ],["ujemny"],2,[
        "Obojętna czasza przyciąga ujemną kulkę wskutek indukcji. Zanik siły wypadkowej wymaga dodatkowego odpychania, które zapewnia nadmiar ładunku ujemnego na czaszy. Dodatni nadmiar wzmocniłby przyciąganie. Model z zadania 2.2 ilustruje mechanizm, ale nie wyznacza rzeczywistego ładunku czaszy."
      ],"Zestaw skutek indukcji w obojętnym przewodniku z oddziaływaniem nadmiarowego ładunku.","VII.1, VII.6, VI.2 (SP), VI.4 (SP)"),[["ujemny","równy 0","dodatni"]])'''
e2 = sub(e2, t21, new21)
e2 = sub(e2, t23, new23)
e2 = e2.replace("Określ znak", "Określ znak")
out = "\n// Wiązki fizLOGOS E01–E03 (GPT, elektrostatyka.md, część D)\n" + e1 + "\n" + e2 + "\n" + e3
p = Path("src/tasks_el.js")
p.write_text(p.read_text("utf8").rstrip() + "\n" + out, encoding="utf8")
print("dopisano", len(out), "znaków")
