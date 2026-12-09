const fs=require("fs"),vm=require("vm");
const md=fs.readFileSync("work/mech/gpt/mechanika.md","utf8");
const C=md.slice(md.indexOf("# C. Wskazówki"),md.indexOf("# D. Wiązki"));
const blocks=[...C.matchAll(/```javascript\n([\s\S]*?)```/g)].map(m=>m[1]);
const entries=[];
for(const b of blocks){const ctx={};vm.runInNewContext(b.replace(/^const (\w+)\s*=/m,"this.X ="),ctx);entries.push(...ctx.X.cke);}
const ctx={};vm.runInNewContext(fs.readFileSync("src/tasks.js","utf8")+"\n"+fs.readFileSync("src/tasks_mech.js","utf8")+"\nthis.B=bundles;",ctx);
const out=[];let i=0,bad=[];
ctx.B.forEach((b,t)=>{if(b.section!=="Mechanika")return;
  for(const side of Object.keys(b).filter(k=>/^cke\d*$/.test(k))){b[side].tasks.forEach((task,j)=>{
    const e=entries[i++];const id=`${b[side].step} · ${task.id}`;
    if(!e||e.id.toLowerCase()!==id.toLowerCase())bad.push([id,e&&e.id]);
    out.push([`${t}-${side}-${j}`,e]);});}});
console.error("wpisy:",entries.length,"zadania:",out.length,"niezgodne:",JSON.stringify(bad));
const fields=e=>`{\n    plain:${JSON.stringify(e.plain)},\n    skill:${JSON.stringify(e.skill)},\n    hints:[\n${e.hints.map(h=>"      "+JSON.stringify(h)).join(",\n")}\n    ],\n    explain:${JSON.stringify(e.explain)}\n  }`;
let js="\n// Mechanika (wskazówki do zadań CKE)\nObject.assign(extraCoaching, {\n"+out.map(([k,e])=>`  // ${e.id}\n  ${JSON.stringify(k)}: ${fields(e)}`).join(",\n")+"\n});\n";
fs.writeFileSync("work/mech/coaching_mech.js",js);
console.error(Object.keys(entries[0]));
