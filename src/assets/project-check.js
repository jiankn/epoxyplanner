import {evaluateCheck,repairQuote} from "./check-math.js";
import {downloadRows} from "./csv.js";
import {mountRecords} from "./project-records.js";

const root=document.querySelector("[data-check]");
const el=selector=>root.querySelector(selector);
const form=document.querySelector("form[data-calculator-type]");
mountRecords(form);
const id=root.dataset.check;
const t=JSON.parse(root.dataset.words);
const fixedFields=[...root.querySelectorAll(".check-fields > label input")];
const repairFields=[...root.querySelectorAll("[data-repairs] input")];
const lengthFields=[...fixedFields.slice(0,3),...repairFields];
const fixedLabels=fixedFields.map(input=>input.parentElement.textContent);
const lengthLabels=["Floor (ft², optional)","A all-in ($)","B base ($)",...repairFields.map(input=>input.parentElement.textContent)];
let fields=fixedFields,labels=fixedLabels;
const byLength=()=>fields===lengthFields;
const note=el(".check-note");
const transferText={
  en:["Copied from calculator","Check the other assumptions before using this result."],
  es:["Datos de la calculadora","Revisa los demás valores del ejemplo."],
  fr:["Valeurs du calculateur","Vérifiez les autres hypothèses."],
  pt:["Valores da calculadora","Confira as outras hipóteses."]
}[document.documentElement.lang.split("-")[0]];
function resetSource(){
  fields.forEach(field=>field.classList.remove("from-estimate"));
  note.textContent=byLength()?"Example in USD and feet. Leave unknowns blank. Enter 0 if none.":t[16];
}
const initial=fixedFields.map(input=>input.valueAsNumber);
const repairExample=lengthFields.map(input=>input.valueAsNumber);
const fmt=(n,u="")=>{
  const money=/USD|R\$|€/.test(u);
  const digits=money?2:Math.abs(n)>0&&Math.abs(n)<0.1?4:Math.abs(n)<1?3:2;
  return new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:digits}).format(n);
};
const decimal=n=>n.toLocaleString("en-US",{maximumFractionDigits:4});
const displayValue=(n,u)=>byLength()&&(!u||u==="ft")?decimal(n):fmt(n,u);
const read=()=>fields.map((input,i)=>byLength()&&i===0&&!input.validity.badInput&&input.value===""?null:input.valueAsNumber);
const actual=el("[data-actual]");
const status=el("[role=status]");
const live=el("[data-live]");
const storageKey="epoxy.check.v1."+id;
function node(tag,text){
  const child=document.createElement(tag);
  child.textContent=text;
  return child;
}

function setMode(length){
  fields=length?lengthFields:fixedFields;
  labels=length?lengthLabels:fixedLabels;
  for(const i of [0,1,2])fixedFields[i].parentElement.firstChild.textContent=labels[i];
  fixedFields[3].parentElement.hidden=el(".check-example").hidden=length;
  for(const selector of ["[data-repairs]","[data-repair-scope]",".repair-question",".repair-decision"]){
    el(selector).hidden=!length;
  }
  el(".check-plot").hidden=length;
  el("[data-live]").textContent=length?"Use my floor area":t[2];
  for(const button of root.querySelectorAll("[data-mode]")){
    button.setAttribute("aria-pressed",String((button.dataset.mode==="length")===length));
  }
}

function repairDecision(quote){
  if(quote.kind==="alwaysEqual")return ["Same total at every length","B’s extra rate is zero."];
  if(quote.kind==="alwaysB")return ["No break-even length","B starts lower and charges nothing extra."];
  if(quote.kind==="alwaysA")return ["No break-even length","B starts higher. A costs less at every length."];
  const ft=decimal(quote.tie)+" ft";
  if(quote.kind==="equalThrough")return [quote.tie?"Same price through "+ft:"Same price at 0 ft","A costs less once B starts charging for extra feet."];
  const approx=Number(quote.tie.toFixed(4))!==quote.tie;
  const length=approx&&quote.tie<0.0001?"< 0.0001 ft":(approx?"≈ ":"")+ft;
  return ["Break-even length · "+length,"B costs less below the break-even length. A costs less above it."];
}

function renderRepair(v){
  const box=el(".repair-decision");
  box.replaceChildren();
  for(const button of root.querySelectorAll("[data-feet]")){
    button.setAttribute("aria-pressed",String(v[5]===Number(button.dataset.feet)));
  }
  const invalid=fields.findIndex(input=>input.validity.badInput||input.validity.rangeUnderflow);
  const missing=fields.findIndex((input,i)=>i>0&&i<5&&input.value==="");
  const quote=repairQuote(v.slice(1));
  if(invalid>=0||missing>=0||!quote){
    box.textContent=invalid>=0?"Check "+labels[invalid]+". Enter a nonnegative number.":missing>=0?
      "Confirm "+labels[missing]+". Enter 0 only if confirmed.":
      "Check amounts and limits. Use nonnegative values, cents for bids and up to four decimals for rates and lengths.";
    return;
  }
  const [heading,detail]=repairDecision(quote);
  box.append(node("strong",heading),node("p",detail+(quote.tie==null?"":" The threshold is before rounding. Totals use cents.")));
  if(!results)box.append(node("p",fields[5].value===""?"Enter the measured length to compare totals.":
    quote.total==null?"Check the measured length. Use up to four decimals.":"Enter a valid floor area above zero in ft²."));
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
  if(byLength())renderRepair(v);
  if(!results){
    if(byLength())return;
    list.textContent=id==="garage"?"Confirm all costs first. Use 0 only for included work.":t[4];
    return;
  }
  if(!byLength())plot(v,results);
  for(const [name,n,unit] of results){
    const row=node("div","");
    const value=displayValue(n,unit);
    row.append(node("dt",name),node("dd",value+(unit?" "+unit:"")));
    list.append(row);
  }
  el("[data-actual-label]").textContent=t[8]+" · "+results[0][0]+" "+results[0][2];
}
function apply(values,observation=null){
  if(id==="garage")setMode(values.length===6);
  resetSource();
  fields.forEach((input,i)=>{input.value=Number.isFinite(values[i])?values[i]:""});
  actual.value=observation??"";
  render();
}
for(const input of [...fixedFields,...repairFields]){
  input.readOnly=false;
  input.oninput=()=>{resetSource(); actual.value=""; render()};
}
el(".check-actions").hidden=el("[data-reset]").hidden=false;
el("[data-reset]").onclick=()=>apply(byLength()?repairExample:initial);
if(id==="garage"){
  el(".quote-modes").hidden=false;
  for(const button of root.querySelectorAll("[data-mode]")){
    button.onclick=()=>{
      const length=button.dataset.mode==="length";
      if(length===byLength())return;
      setMode(length);
      resetSource();
      actual.value="";
      render();
    };
  }
  for(const button of root.querySelectorAll("[data-feet]")){
    button.onclick=()=>{
      fields[5].value=button.dataset.feet;
      fields[5].dispatchEvent(new Event("input"));
    };
  }
  el("[data-question]").onclick=async()=>{
    const question=el(".repair-question p"),message=el(".repair-question span");
    try{
      await navigator.clipboard.writeText(question.textContent);
      message.textContent="Question copied";
    }catch{
      const range=document.createRange();
      range.selectNodeContents(question);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      message.textContent="Select and copy the question above.";
    }
  };
  document.addEventListener("click",event=>{
    if(event.target.closest(".repair-link"))el('[data-mode="length"]').click();
  });
}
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

const validValues=v=>Array.isArray(v)&&(v.length===fixedFields.length||(id==="garage"&&v.length===6))&&evaluateCheck(id,v);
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
    const mode=id!=="garage"?"":record.values.length===6?record.values[5]+" ft · ":"Fixed extra · ";
    line.append(node("span",stamp+" · "+mode+name+" "+fmt(n)+" "+u+diff),open,remove);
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
    if(id==="garage"){
      const rows=records.map(({date,values,actual})=>{
        const length=values.length===6;
        const result=evaluateCheck(id,values);
        const quote=length?repairQuote(values.slice(1)):null;
        const [outcome,gap]=result[length?2:5];
        return [new Date(date).toISOString(),length?"Per linear foot":"Fixed extra",...values.slice(0,3),
          length?null:values[3],...(length?values.slice(3):[null,null,null]),quote?.billable,quote?.charge,
          result[0][1],result[1][1],result[length?5:2]?.[1],result[length?6:3]?.[1],length?null:result[4][1],
          quote?repairDecision(quote)[0]:null,outcome,gap,actual,actual==null?"":actual-result[0][1]];
      });
      downloadRows("epoxy-garage",[["Date","B pricing",...fixedLabels,...lengthLabels.slice(3),"Billable ft","Repair USD",
        "A complete USD","B complete USD","A per ft²","B per ft²","B extra to tie A USD","Break-even","Outcome","Gap USD",t[8],t[20]],...rows]);
      return;
    }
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
  if(id==="garage"&&location.hash==="#repair-length"){
    el('[data-mode="length"]').click();
    el(".quote-modes").scrollIntoView();
    return;
  }
  if(!location.hash.startsWith("#check=")||location.hash.length>600)return;
  const parts=location.hash.slice(7).split(",");
  const values=parts.map(part=>part.trim()?Number(part):null);
  if(validValues(values)){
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
    if(n===null)continue;
    const row=node("tr","");
    const value=displayValue(n,u);
    row.append(node("td",key),node("td",value+" "+u));table.append(row);
  }
  report.append(table);
  if(byLength()){
    report.append(node("h2",el(".repair-decision strong").textContent),node("p",el(".repair-decision p").textContent),
      node("p",el("[data-repair-scope]").textContent),node("p",el(".repair-question p").textContent));
  }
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
