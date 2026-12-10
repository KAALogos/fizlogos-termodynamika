// Eksport zadań działu Prąd elektryczny do pliku dla GPT
const fs=require("fs"),vm=require("vm"),path=require("path");
const src=["tasks.js","tasks_mech.js","tasks_bryla.js","tasks_graw.js","tasks_drg.js","tasks_el.js","tasks_pr.js"].map(f=>fs.readFileSync(path.join(__dirname,"../../src",f),"utf8")).join("\n")+"\n;globalThis.B=bundles;";
const ctx={};vm.createContext(ctx);vm.runInContext(src,ctx);
const out=["# Zadania CKE – dział Prąd elektryczny (stan portalu 10.12.2026)","","Podzadania nie mają jeszcze wskazówek ani teorii. Rysunki opisano słownie (alt). Indeksy dolne zapisano jako _x lub _{xy}.",""];
let n=0;
ctx.B.filter(b=>b.section==="Prąd elektryczny").forEach((b,ti)=>{
  out.push(`## Temat ${ti+1}. ${b.title}`,`Etykieta: ${b.tag}`,"");
  Object.keys(b).filter(k=>/^cke\d*$/.test(k)).forEach(k=>{
    const s=b[k];
    out.push(`### ${s.source} – ${s.name} (krok „CKE · ${s.step}”)${s.req?" – archiwum, kody wg "+s.req:""}`,"",`Wstęp: ${s.intro}`,"",...(s.alt?[`Rysunek: ${s.alt}`,""]:["Rysunek: brak.",""]));
    s.tasks.forEach(t=>{
      n++;
      out.push(`#### ${s.step} · ${t.id} ${t.title} (0–${t.max} pkt; PP ${t.pp})`,"",`Polecenie: ${t.prompt}`);
      if(t.extraAlt)out.push(`Rysunek dodatkowy: ${t.extraAlt}`);
      if(t.correct){
        if(t.choices)out.push(`Odpowiedź: ${t.correct.join(", ")}. Objaśnienie: ${t.explanations.join(" ")}`);
        else t.options.forEach((o,i)=>out.push(`- ${o}${t.rowChoices?" [wybór: "+t.rowChoices[i].join(" | ")+"]":""} → ${t.correct[i]}. Objaśnienie: ${t.explanations[i]}`));if(t.method)out.push("- CKE ocenia rysunek; wybory w wierszach są polami kontrolnymi (bez punktacji automatycznej).");
      }else{
        (t.fields||[]).forEach(f=>{out.push(`- Pole „${f.label}”: ${f.expected} ${f.unit}`.trimEnd());Object.entries(f.common||{}).forEach(([v,m])=>out.push(`  - typowy błąd ${v}: ${m}`));});
        if(!t.fields.length)out.push("- Odpowiedź opisowa (bez pola liczbowego).");
        if(t.drawing)out.push("- Zadanie z rysunkiem na kratce.");
        out.push(`Rozwiązanie: ${t.key}`,`Kryteria samooceny: ${t.checks.join(" | ")}`);
      }
      out.push(`Obecna jedna wskazówka: ${t.hint}`,"");
    });
  });
});
fs.writeFileSync(process.argv[2],out.join("\n"),"utf8");console.log("podzadań:",n);
