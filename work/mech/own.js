const fs=require("fs"),vm=require("vm");
const md=fs.readFileSync("work/mech/gpt/mechanika.md","utf8");
const D=md.slice(md.indexOf("# D. Wiązki"),md.indexOf("# E. Kontrola"));
const blocks=[...D.matchAll(/```javascript\n([\s\S]*?)```/g)].map(m=>m[1]);
const ALT={
 M01:"Trzy panele. A: wykres v_x od t dla 0–4 s, łamana od −2 m/s w chwili 0 s przez 0 m/s w chwili 1 s do 2 m/s w chwili 2 s, dalej stała 2 m/s do 4 s. B: kulka na wysokości 4,905 m nad podłogą z prędkością 6 m/s skierowaną poziomo. C: kulka na wysokości 4,905 m z prędkością 4,905 m/s skierowaną pionowo w górę.",
 M02:"Dwa panele. A: wykres p_x od t, łamana od 4 kg·m/s w chwili 0 s do 16 kg·m/s w chwili 3 s i do 8 kg·m/s w chwili 5 s. B: równia o podstawie 4 m i wysokości 3 m z wózkiem o zablokowanych kołach w połowie długości; kąt α przy podstawie, oś x′ w dół równi, oś y′ prostopadle od równi.",
 M03:"Trzy panele. A: tarcza o promieniu 0,5 m widziana z góry, punkt P na brzegu, obrót przeciwnie do ruchu wskazówek zegara. B: pionowy okrąg o promieniu 1 m z najniższym punktem D i najwyższym G. C: wahadło stożkowe: nić PK długości 0,981 m odchylona od pionu o kąt θ, kulka K porusza się po poziomym okręgu o środku O i promieniu r.",
 M04:"Trzy panele. A: wektory prędkości od wspólnego początku: [1; 1] m/s przed i [4; 5] m/s po 0,5 s. B: przed zderzeniem wózek A z prędkością [5; 0] m/s i nieruchomy wózek B; po zderzeniu A z prędkością [1; −2] m/s, B z prędkością [2; 1] m/s. C: kulka rzucona w dół z wysokości 5,095 m, przy podłodze prędkość v_1 w dół i po odbiciu v_2 w górę, czas kontaktu 0,1 s.",
 M05:"Trzy panele. A: ten sam pływak (podstawa 0,01 m², wysokość 0,2 m) pływający w wodzie i w cieczy X, w cieczy X zanurzone 1,5 dm³. B: prasa hydrauliczna z tłokami o polach 5 cm² i 30 cm², na mały tłok działa dodatkowa siła 15 N. C: barometr: rurka zamknięta u góry, słup cieczy o wysokości h nad powierzchnią w zbiorniku, nad słupem para pod ciśnieniem 50 Pa, nad zbiornikiem ciśnienie atmosferyczne 98 150 Pa."};
const TRANSFER={
 M01:"Zadania CKE wychodzą od wykresów i równań położenia oraz porównują rzuty. Wiązka fizLOGOS ćwiczy te same związki na wykresie prędkości i w dwóch osobnych próbach wyrzutni.",
 M02:"Obie wiązki łączą wykres pędu z siłą wypadkową i rozkład siły grawitacji na równi. W wiązce fizLOGOS trzeba jeszcze sprawdzić, czy tarcie statyczne wystarczy do utrzymania wózka.",
 M03:"Obie wiązki wymagają kinematyki obrotu i równań radialnych dla napięcia nici. W wiązce fizLOGOS zmieniają się warunki obrotu, stosunek energii w okręgu pionowym i dopuszczalne napięcie linki.",
 M04:"Obie wiązki wymagają wektorowego bilansu pędu, porównania energii i odróżnienia siły reakcji od siły wypadkowej. Wiązka fizLOGOS stosuje je do nowych układów prędkości i innego odbicia.",
 M05:"Obie wiązki dotyczą pływania i barometru. W wiązce fizLOGOS mała poprawka na ciśnienie pary zmienia zaokrąglony wynik, więc trzeba ocenić, kiedy wolno ją pominąć."};
const DRAW={"M02.3":true,"M03.1":true};
const J=JSON.stringify,num=v=>String(v);
let out="\n// Wiązki fizLOGOS działu Mechanika\n";
blocks.forEach((b,n)=>{const ctx={};vm.runInNewContext(b.replace(/^const (\w+)\s*=/m,"this.X ="),ctx);const B=ctx.X;
  const tasks=B.subtasks.map((t,k)=>{
    const fields=t.fields.map(f=>`num(${J(f.label)},${num(f.expected)},${J(f.unit)},${J(Object.fromEntries(Object.entries(f.alternatives||{}).map(([a,m])=>[String(Number(a)),m])))},${num(f.tolerance)})`).join(",\n          ");
    const call=`openTask(${J(`${n+1}.${k+1}`)},${J(t.title)},${J(t.prompt)},[\n          ${fields}],${t.fields.length},\n          ${J(t.solution)},\n          [],\n          ${J(t.hint)},${J(t.pp.join(", "))})`;
    return "        "+(DRAW[t.id]?`sketchTask(${call})`:call);}).join(",\n");
  out+=`Object.assign(bundles.find(b=>b.code==="M${n+1}"),{\n  transfer:${J(TRANSFER[B.id])},\n  own:{\n    name:${J(B.title)},source:${J("fizLOGOS · wiązka "+B.id)},img:${J(B.id.toLowerCase())},\n    alt:${J(ALT[B.id])},\n    intro:${J(B.intro)},\n    tasks:[\n${tasks}\n    ]\n  }\n});\n`;});
fs.writeFileSync("work/mech/own_mech.js",out);
console.error(blocks.length,"wiązek");
