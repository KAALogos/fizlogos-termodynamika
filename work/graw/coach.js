// Wskazówki GPT (grawitacja.md, część C) → Object.assign(extraCoaching,…) w coaching.js
const fs=require("fs"),vm=require("vm"),path=require("path");
const md=fs.readFileSync(path.join(__dirname,"gpt/grawitacja.md"),"utf8");
const c0=md.indexOf("const gravityCoaching"), code=md.slice(c0, md.indexOf("```",c0));
const ctx={};vm.createContext(ctx);vm.runInContext(code+";globalThis.G=gravityCoaching;",ctx);
const ids=[...code.matchAll(/\/\/ (.+)/g)].map(m=>m[1].trim());
const items=ctx.G.cke; if(items.length!==30||ids.length!==30) throw Error(items.length+" "+ids.length);
const src=["tasks.js","tasks_mech.js","tasks_bryla.js","tasks_graw.js"].map(f=>fs.readFileSync(path.join(__dirname,"../../src",f),"utf8")).join("\n")+";globalThis.B=bundles;";
const c2={};vm.createContext(c2);vm.runInContext(src,c2);
const out=["","// Dział IV: Grawitacja","Object.assign(extraCoaching, {"],ent=[];
ids.forEach((id,n)=>{
  const [step,tid]=id.split(" · ");
  let hit=null;
  c2.B.forEach((b,t)=>{ if(b.section!=="Grawitacja")return;
    Object.keys(b).filter(k=>/^cke\d*$/.test(k)).forEach(k=>{ if(b[k].step!==step)return;
      const j=b[k].tasks.findIndex(x=>x.id===tid); if(j>=0)hit=`${t}-${k}-${j}`; });});
  if(!hit) throw Error("brak "+id);
  const {plain,skill,hints,explain}=items[n];
  ent.push(`  // ${id}\n  "${hit}": `+JSON.stringify({plain,skill,hints,explain}));
});
out.push(ent.join(",\n"),"});","");
fs.appendFileSync(path.join(__dirname,"../../src/coaching.js"),out.join("\n"),"utf8");
console.log("wskazówek:",ent.length, ids.slice(0,3));
