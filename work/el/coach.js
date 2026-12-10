// Wskazówki GPT (elektrostatyka.md, C.1) → Object.assign(extraCoaching,…) w coaching.js
const fs=require("fs"),vm=require("vm"),path=require("path");
const md=fs.readFileSync(path.join(__dirname,"gpt/elektrostatyka.md"),"utf8");
const c0=md.indexOf("const electrostaticsCoaching"), code=md.slice(c0, md.indexOf("```",c0));
const ctx={};vm.createContext(ctx);vm.runInContext(code+";globalThis.G=electrostaticsCoaching;",ctx);
const ids=[...code.matchAll(/\/\/ (.+)/g)].map(m=>m[1].trim());
const items=ctx.G.cke;
if(items.length!==9||ids.length!==9) throw Error(items.length+" "+ids.length);
const src=["tasks.js","tasks_mech.js","tasks_bryla.js","tasks_graw.js","tasks_drg.js","tasks_el.js"].map(f=>fs.readFileSync(path.join(__dirname,"../../src",f),"utf8")).join("\n")+";globalThis.B=bundles;";
const c2={};vm.createContext(c2);vm.runInContext(src,c2);
const ent=[];
ids.forEach((id,n)=>{
  const [step,tid]=id.split(" · ");let hit=null;
  c2.B.forEach((b,t)=>{ if(b.section!=="Elektrostatyka")return;
    Object.keys(b).filter(k=>/^cke\d*$/.test(k)).forEach(k=>{ if(b[k].step!==step)return;
      const j=b[k].tasks.findIndex(x=>x.id===tid); if(j>=0)hit=`${t}-${k}-${j}`; });});
  if(!hit) throw Error("brak "+id);
  const {plain,skill,hints,explain}=items[n];
  ent.push(`  // ${id}\n  "${hit}": `+JSON.stringify({plain,skill,hints,explain}));
});
fs.appendFileSync(path.join(__dirname,"../../src/coaching.js"),["","// Dział VII: Elektrostatyka","Object.assign(extraCoaching, {",ent.join(",\n"),"});",""].join("\n"),"utf8");
console.log("wskazówek:",ent.length, ent.map(e=>e.split("\n")[1].slice(3,14)).join(" "));
