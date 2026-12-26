import {evaluateCheck} from "./check-math.js";
import {downloadRows} from "./csv.js";
import {mountRecords} from "./project-records.js";

const root=document.querySelector("[data-check]");
const el=selector=>root.querySelector(selector);
const form=document.querySelector("form[data-calculator-type]");
mountRecords(form);
const id=root.dataset.check;
const t=JSON.parse(root.dataset.words);
const fields=[...root.querySelectorAll(".check-fields input")];
const labels=fields.map(input=>input.parentElement.textContent);
const note=el(".check-note");
const transferText={
  en:["Copied from calculator","Check the other assumptions before using this result."],
  es:["Datos de la calculadora","Revisa los demás valores del ejemplo."],
  fr:["Valeurs du calculateur","Vérifiez les autres hypothèses."],
  pt:["Valores da calculadora","Confira as outras hipóteses."]
}[document.documentElement.lang.split("-")[0]];
function resetSource(){
  fields.forEach(field=>field.classList.remove("from-estimate"));
  note.textContent=t[16];
}
const initial=fields.map(input=>input.valueAsNumber);
const fmt=(n,u="")=>{
  const money=/USD|R\$|€/.test(u);
  const digits=money?2:Math.abs(n)>0&&Math.abs(n)<0.1?4:Math.abs(n)<1?3:2;
  return new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:digits}).format(n);
};
const read=()=>fields.map(input=>input.valueAsNumber);
const actual=el("[data-actual]");
const status=el("[role=status]");
const live=el("[data-live]");
const storageKey="epoxy.check.v1."+id;
function node(tag,text){
  const child=document.createElement(tag);
  child.textContent=text;
  return child;
}

// Coordinates are derived only from validated numbers. The result table remains the text equivalent.
function plot(v,rows){
  const [a,b,c,d,e]=v;
  const colors=["#1045fa","#54c3ba","#93b8ff"];
  const rect=(x,y,w,h,fill,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" font-size="13" fill="#172f55" font-weight="600" text-anchor="middle">${s}</text>`;
  let art="";
  if(id==="river"){
    art=rect(8,14,344,110,"#dfb07d");
    [c,d,e].forEach((width,i)=>{
      const h=width/Math.max(c,d,e)*96;
      art+=rect(8+i*344/3,69-h/2,344/3,h,colors[0],0)+text(65+i*115,143,fmt(width)+" in");
    });
  } else if(id==="flake"){
    art=rect(8,5,344,134,"#e2e9f4");
    for(let k=0;k<480;k++){
      const pct=(k*37)%100;
      art+=rect(11+(k*43)%334,8+(k*k*11+k*19)%125,6,4,pct<b?"#162c49":pct<b+c?"#98abbe":colors[0],1);
    }
  } else if(id==="deep"||id==="film"){
    const n=id==="deep"?rows[0][1]:c;
    const h=110/Math.min(n,12);
    for(let i=0;i<Math.min(n,12);i++){
      art+=rect(34,10+i*h,292,h-2,"#d6e2fb");
      art+=rect(34,10+i*h,292*(id==="film"?b/100:1),h-2,colors[i%2]);
    }
    art+=text(180,143,n+(id==="film"?" coats":" lifts")+(n>12?" · first 12 shown":""));
  } else if(id==="ratio"||id==="tray"||id==="dice"||id==="coaster"){
    const amounts=id==="ratio"?[a,b]:id==="dice"?v.slice(0,7):id==="coaster"?[a*b,c]:[a,b,c];
    amounts.forEach((n,i)=>{
      const w=320/amounts.length,x=20+w*i+w*.2,h=n/Math.max(...amounts)*98;
      art+=rect(x,8,w*.6,106,"#dae5fe")+rect(x,114-h,w*.6,h,colors[i%3])+text(x+w*.3,137,id==="ratio"?["A","B"][i]:labels[i].split(" ")[0]);
    });
  } else {
    const group=rows.filter(r=>r[2]===rows[0][2]).slice(0,2);
    const max=Math.max(...group.map(r=>Math.abs(r[1])),1e-12);
    group.forEach(([label,n],i)=>{
      const y=25+i*67;
      art+=text(84,y+17,label)+rect(166,y,183,22,"#dce6fc")+rect(166,y,183*Math.abs(n)/max,22,colors[i]);
    });
  }
  el(".check-plot").innerHTML=`<svg aria-hidden="true" viewBox="0 0 360 152">${art}</svg>`;
}

let results;
function render(){
  const v=read();
  results=evaluateCheck(id,v);
  status.textContent="";
  el("[data-url]").hidden=true;
  el(".check-plot").replaceChildren();
  const list=el("dl");
  list.replaceChildren();
  for(const selector of ["[data-print]","[data-save]","[data-share]"])el(selector).disabled=!results;
  if(!results){
    list.textContent=id==="garage"?"Confirm all costs first. Use 0 only for included work.":t[4];
    return;
  }
  plot(v,results);
  for(const [name,n,unit] of results){
    const row=node("div","");
    row.append(node("dt",name),node("dd",fmt(n,unit)+(unit?" "+unit:"")));
    list.append(row);
  }
  el("[data-actual-label]").textContent=t[8]+" · "+results[0][0]+" "+results[0][2];
}
function apply(values,observation=null){
  resetSource();
  fields.forEach((input,i)=>{input.value=values[i]});
  actual.value=observation??"";
  render();
}
for(const input of fields){
  input.readOnly=false;
  input.oninput=()=>{resetSource(); actual.value=""; render()};
}
el(".check-actions").hidden=el("[data-reset]").hidden=false;
el("[data-reset]").onclick=()=>apply(initial);
const film=el("video");
if(film){
  const play=el(".film-play"), caption=el(".film-caption");
  const chapters=[...root.querySelectorAll("[data-seek]")];
  const showCaption=()=>{
    const index=chapters.findLastIndex(btn=>film.currentTime>=Number(btn.dataset.seek));
    if(index<0)return;
    caption.textContent=chapters[index].nextElementSibling.lastChild.textContent.trim();
    caption.hidden=false;
    chapters.forEach((btn,i)=>btn.setAttribute("aria-current",String(i===index)));
  };
  film.controls=false;
  play.hidden=false;
  const start=async time=>{
    play.hidden=true;
    film.controls=true;
    if(time!==undefined)film.currentTime=time;
    try{await film.play()}catch{film.focus()}
  };
  play.onclick=()=>start();
  film.addEventListener("click",()=>{if(!film.controls)start()});
  film.addEventListener("pause",showCaption);
  film.addEventListener("seeked",()=>{if(film.paused)showCaption()});
  film.addEventListener("playing",()=>{caption.hidden=true});
  film.addEventListener("timeupdate",()=>{
    if(!film.paused)chapters.forEach((btn,i)=>btn.setAttribute("aria-current",String(Math.floor(film.currentTime/8)===i)));
  });
  for(const button of chapters){
    button.hidden=false;
    button.onclick=()=>{
      film.scrollIntoView({block:"center"});
      start(Number(button.dataset.seek));
    };
  }
}
const replay=el("[data-replay]");
if(replay){
  replay.hidden=false;
  replay.onclick=()=>{apply(initial);root.scrollIntoView()};
}

// Copy only comparable figures. Highlight copied fields; other assumptions remain editable.
function extract({data:s,result:r}){
  const inches=n=>Number(n)/(s.unit==="metric"?2.54:1);
  const dimensions=Object.entries(s).filter(([k,n])=>/^segmentWidth\d+$/.test(k)&&n!==""&&n!=null).map(([,n])=>inches(n));
  const sqft=r.areaSquareMeters/0.09290304;
  switch(id){
    case "stock": case "pieces": case "price":return [r.recommendedLiters];
    case "cut":return [r.rawLiters,null,s.wastePct];
    case "garage":case "basement":return [r.floorAreaSqFt];
    case "zones":return [r.zoneAreas[0],r.zoneAreas.slice(1).reduce((x,y)=>x+y,0)];
    case "river":{
      const widths=s.riverMode==="segment"?dimensions:[inches(s.avgWidth),inches(s.avgWidth),inches(s.avgWidth)];
      if(widths.length!==3)return [];
      const extra=Number(s.wastePct||0)+(s.includeSeepage?Number(s.seepagePct):0)+(s.includeSeal?Number(s.sealPct):0);
      return [inches(s.length),inches(s.depth),...widths,extra,s.kitSize?Number(s.kitSize)/(s.kitUnit==="liters"?3.785411784:1):null];
    }
    case "deep":{
      const depth=inches(s.depth);
      const limit=Math.min(s.maxDepth?inches(s.maxDepth):Infinity,s.maxLayerLiters?depth*s.maxLayerLiters/r.rawLiters:Infinity);
      return [r.rawLiters,depth,limit,s.maxBatchLiters||null];
    }
    case "edges":return s.coverageGoal==="stock"||s.shape==="round"?[]:[sqft,s.dimensionMode==="dimensions"?inches(s.length):null];
    case "counter":return r.faceAreas||[];
    case "kits":return [s.priceOneGallon,s.priceTwoQuart,s.priceTwoGallon];
    case "flake":return [r.recommendedLb];
    case "void":return [r.rawLiters*1000/(Number(s.count)||1)];
    case "film":return [r.wetMils,s.solidsPct,s.coats];
    case "ratio":return [s.ratioA,s.ratioB];
    case "floor":return [r.floorAreaSqFt,s.coats,s.wastePct,r.floorAreaSqFt*s.coats*3.785411784/r.rawLiters,s.kitSize?Number(s.kitSize)/(s.kitUnit==="liters"?3.785411784:1):null];
    case "area":return [sqft];
    case "coaster":return [r.rawLiters*1000/s.count,s.count];
    case "tray":return s.moldMethod==="capacity"?[s.capacityMl,s.moldCapacity2,s.moldCapacity3]:[];
    case "seal":return [r.rawLiters,r.areaSquareMeters];
    case "art":return [null,null,null,s.feePct,r.price];
    case "es":return s.coverageMethod==="thickness"?[null,s.thickness*({in:25.4,mm:1,mil:.0254}[s.thicknessUnit])]:[];
    case "fr":case "pt":{
      const kg=s.stockUnit==="kg"?s.stockQuantity:null;
      const density=s.stockDensity||s.density;
      return id==="fr"?[kg,density]:[kg,s.stockMethod==="wet"?s.stockThickness:null,density];
    }
    default:return [];
  }
}
form.addEventListener("estimate",event=>{
  const values=event.detail?extract(event.detail):[];
  const valid=x=>x!==""&&x!=null&&Number.isFinite(+x);
  live.hidden=!values.some(valid);
  live.onclick=()=>{
    const v=read();
    values.forEach((n,i)=>{if(valid(n)){const num=+n;v[i]=Number(num.toFixed(Math.abs(num)>0&&Math.abs(num)<1?3:2));}});
    apply(v);
    fields.forEach((field,i)=>field.classList.toggle("from-estimate",valid(values[i])));
    const [copied,hint]=transferText||[t[2],t[16]];
    note.textContent=copied+" · "+labels.filter((_,i)=>valid(values[i])).join(", ")+". "+(fields.every((_,i)=>valid(values[i]))?"":hint);
  };
});

for(const btn of root.querySelectorAll("[data-apply]")){
  btn.onclick=()=>{
    const {mixUnit,ratioA,ratioB,quantity}=form.elements;
    const [a,b]=btn.dataset.apply.split(":");
    const weight=["g","kg","oz","lb"].includes(mixUnit.value);
    if(weight!==(btn.dataset.basis==="weight")){
      mixUnit.value=weight?"mL":"g";
      mixUnit.dispatchEvent(new Event("change",{bubbles:true}));
    }
    ratioA.value=a;ratioB.value=b;
    form.querySelector("[data-basis-note]").hidden=true;
    ratioA.dispatchEvent(new Event("input",{bubbles:true}));
    form.querySelector("[data-current-product]").textContent=btn.closest("tr").querySelector("th").textContent+" · "+btn.dataset.basis;
    quantity.focus({preventScroll:true});
    quantity.scrollIntoView({block:"center"});
  };
}
if(id==="ratio"){
  const clearProduct=()=>{form.querySelector("[data-current-product]").textContent=""};
  for(const name of ["ratioA","ratioB","mixUnit"])form.elements[name].addEventListener("input",clearProduct);
  form.querySelectorAll("[data-mix]").forEach(button=>button.addEventListener("click",clearProduct));
}

const validValues=v=>Array.isArray(v)&&v.length===fields.length&&evaluateCheck(id,v);
for (const link of document.querySelectorAll("[data-check-values]")) {
  const values = link.dataset.checkValues.split(",").map(Number);
  if (validValues(values)) link.addEventListener("click", () => apply(values));
}
function saved(){
  const list=JSON.parse(localStorage.getItem(storageKey)||"[]");
  return list.filter(r=>validValues(r.values)&&(r.actual===null||Number.isFinite(r.actual))&&Number.isFinite(r.date));
}
function historyList(){
  const holder=el("[data-records]");
  holder.replaceChildren();
  const list=saved();
  el("[data-history]").disabled=!list.length;
  for(const record of list){
    const line=node("div","");
    const [name,n,u]=evaluateCheck(id,record.values)[0];
    const diff=record.actual==null?"":" · "+t[8]+" "+fmt(record.actual)+" · "+t[20]+" "+fmt(record.actual-n);
    const stamp=new Date(record.date).toLocaleDateString(document.documentElement.lang);
    const open=node("button",t[11]),remove=node("button",t[10]);
    open.onclick=()=>{apply(record.values,record.actual);root.scrollIntoView()};
    remove.onclick=()=>{
      try{
        localStorage.setItem(storageKey,JSON.stringify(saved().filter(r=>r.date!==record.date)));
        historyList();
      }catch{status.textContent=t[19]}
    };
    line.append(node("span",stamp+" · "+name+" "+fmt(n)+" "+u+diff),open,remove);
    holder.append(line);
  }
}
el("[data-save]").onclick=()=>{
  if(!results||!actual.reportValidity())return;
  try{
    const record={values:read(),actual:actual.value===""?null:actual.valueAsNumber,date:Date.now()};
    localStorage.setItem(storageKey,JSON.stringify([record,...saved()]));
    historyList();
    status.textContent=t[17];
  }catch{status.textContent=t[19]}
};
el("[data-history]").onclick=()=>{
  try{
    const records=saved();
    if(!records.length)return;
    const headings=evaluateCheck(id,records[0].values).map(([key,,u])=>key+" "+u);
    downloadRows("epoxy-"+id,[["Date",...labels,...headings,t[8],t[20]],...records.map(r=>{
      const rows=evaluateCheck(id,r.values);
      return [new Date(r.date).toISOString(),...r.values,...rows.map(row=>row[1]),r.actual,r.actual==null?"":r.actual-rows[0][1]];
    })]);
  }catch{status.textContent=t[19]}
};
el("[data-share]").onclick=async()=>{
  const url=location.origin+location.pathname+"#check="+read().join(",");
  try{await navigator.clipboard.writeText(url);status.textContent=t[18]}
  catch{
    const fallback=el("[data-url]");
    fallback.hidden=false;fallback.value=url;fallback.select();
    status.textContent=t[13];
  }
};
function loadFragment(){
  if(!location.hash.startsWith("#check=")||location.hash.length>600)return;
  const parts=location.hash.slice(7).split(",");
  const values=parts.map(Number);
  if(parts.every(Boolean)&&validValues(values)){
    apply(values);
    root.scrollIntoView();
  }
}
el("[data-print]").onclick=()=>{
  if(!results)return;
  const report=node("article","");
  report.id="project-report";
  report.append(node("strong","EPOXY PLANNER    /    "+new Date().toLocaleDateString(document.documentElement.lang)),
    node("h1",el("h2").textContent),node("p",location.origin+location.pathname),node("h2",t[0]));
  const table=node("table","");
  for(const [key,n,u] of [...read().map((n,i)=>[labels[i],n,""]),...results]){
    const row=node("tr","");
    row.append(node("td",key),node("td",fmt(n)+" "+u));table.append(row);
  }
  report.append(table);
  if(actual.value&&actual.validity.valid)report.append(node("p",t[8]+" · "+results[0][0]+" "+fmt(actual.valueAsNumber)+" "+results[0][2]+" · "+t[20]+" "+fmt(actual.valueAsNumber-results[0][1])));
  document.body.append(report);
  const clear=()=>report.remove();
  window.addEventListener("afterprint",clear,{once:true});
  try{window.print()}catch{clear()}
};
render();
try{historyList()}catch{el("[data-history]").disabled=true}
loadFragment();
window.addEventListener("hashchange",loadFragment);
