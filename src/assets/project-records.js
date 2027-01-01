import {downloadRows} from "./csv.js";

const translations = {
  en:["Project report","Print / save PDF","Save estimate","Saved on this browser only. Enter actual usage after the job to compare it with your estimate.","Project name (optional)","Actual use","Estimated","Difference","Restore","Delete","Download log","Saved","Storage unavailable or project changed.","Inputs","Calculation","Material options","Check your product sheet and replace example prices before ordering.","Saved projects","Edit","Observed"],
  es:["Informe del proyecto","Imprimir / PDF","Guardar cálculo","Solo en este navegador. Anota el consumo real al terminar para compararlo con la estimación.","Nombre del proyecto (opcional)","Consumo real","Estimación","Diferencia","Restaurar","Eliminar","Descargar registro","Guardado","Datos no disponibles o proyecto modificado.","Datos","Cálculo","Opciones de compra","Verifica la ficha técnica y los precios antes de comprar.","Proyectos guardados","Editar","Real"],
  pt:["Relatório do projeto","Imprimir / PDF","Salvar cálculo","Somente neste navegador. Informe o consumo real após a obra para comparar com a estimativa.","Nome do projeto (opcional)","Consumo real","Estimativa","Diferença","Restaurar","Excluir","Baixar registro","Salvo","Dados indisponíveis ou projeto alterado.","Dados","Cálculo","Opções de compra","Verifique a ficha técnica e os preços antes de comprar.","Projetos salvos","Editar","Real"],
  fr:["Rapport du projet","Imprimer / PDF","Enregistrer","Dans ce navigateur uniquement. Saisissez la consommation réelle après les travaux pour la comparer à votre estimation.","Nom du projet (facultatif)","Consommation réelle","Estimation","Écart","Restaurer","Supprimer","Exporter le journal","Enregistré","Données indisponibles ou projet modifié.","Données","Calcul","Options d’achat","Vérifiez la fiche technique et les prix avant de commander.","Projets enregistrés","Modifier","Mesure"]
};
const node=(tag,text="")=>Object.assign(document.createElement(tag),{textContent:text});
const clean=s=>s.replace(/\s+/g," ").trim();
const reserveCopy={
  en:["How much extra fits in the order?","Mixed yield per pack (L)","Packs","Spare at estimate","Scenario","Total"],
  pt:["Qual é a folga do pedido?","Volume misturado por kit (L)","Kits","Sobra prevista","Cenário","Total"],
  es:["¿Cuánto margen queda?","Mezcla por kit (L)","Kits","Sobrante estimado","Escenario","Total"],
  fr:["Quelle marge reste-t-il ?","Mélange par kit (L)","Kits","Reste prévu","Scénario","Total"]
};
export function reservePlan(liters,size){
  if(!(liters>0&&size>0))return null;
  const ceil=n=>Math.ceil(Number((n/size).toPrecision(15)));
  const scenarios=[.95,1,1.05,1.1].map(multiplier=>[Math.round(multiplier*100)-100,liters*multiplier,ceil(liters*multiplier)]);
  if(!scenarios.every(([,n,count])=>Number.isSafeInteger(count)&&count>0&&Number.isFinite(n)))return null;
  const spare=Math.max(0,scenarios[1][2]*size-liters);
  return {scenarios,spare:spare<1e-13*liters?0:spare};
}
const controls=parent=>[...parent.querySelectorAll("input,select,textarea")];
const key=el=>el.name||el.dataset.item||el.dataset.floor||el.type;
const readFields=parent=>controls(parent).map(el=>[key(el),el.type==="checkbox"?el.checked:el.value]);

function restoreFields(parent,values){
  const list=controls(parent);
  if(values.length!==list.length||list.some((el,i)=>key(el)!==values[i][0]))throw new Error("Schema changed");
  // Set conversion selectors first, then write the saved numbers in those units.
  for(const [i,el] of list.entries()){
    if(el.tagName!=="SELECT"&&el.type!=="hidden")continue;
    const value=values[i][1];
    if(el.value===value)continue;
    const toggle=el.closest("[data-pill-toggle]");
    if(toggle){
      const option=[...toggle.querySelectorAll("button")].find(btn=>btn.dataset.value===value);
      if(!option)throw new Error("Unknown option");
      option.click();
    }else if(el.tagName==="SELECT"){
      el.value=value;
      if(el.value!==value)throw new Error("Unknown option");
      el.dispatchEvent(new Event("change",{bubbles:true}));
    }
  }
  list.forEach((el,i)=>{
    const value=values[i][1];
    if(el.type==="checkbox")el.checked=value;
    else if(el.type!=="hidden")el.value=value;
  });
  parent.dispatchEvent(new Event(parent.tagName==="FORM"?"change":"input",{bubbles:true}));
}

function writeReport(form,panel,detail,w,name,usage){
  const {result:r}=detail;
  const report=node("article");
  report.id="project-report";
  const append=(tag,text)=>report.append(node(tag,text));
  append("strong","EPOXY PLANNER     /     "+new Date().toLocaleDateString(document.documentElement.lang));
  append("h1",name||clean(document.querySelector("h1").innerText));
  append("p",location.origin+location.pathname);
  append("h2",r.primary);
  append("p",r.secondary||"");
  const table=rows=>{
    const tab=node("table");
    const width=Math.max(...rows.map(cells=>cells.length));
    for(const cells of rows){
      const row=node("tr");
      for(const cell of cells)row.append(node("td",String(cell??"")));
      if(cells.length&&cells.length<width)row.lastElementChild.colSpan=width-cells.length+1;
      tab.append(row);
    }
    report.append(tab);
  };
  if(usage)table(usage);
  const sensitivity=document.querySelector(".project-records [data-limits]:not([hidden])");
  if(sensitivity&&sensitivity.querySelector("table")){
    append("h2",sensitivity.querySelector("summary").textContent);
    append("p",sensitivity.querySelector("label").textContent+" "+sensitivity.querySelector("input").value);
    table([...sensitivity.querySelector("table").rows].map(row=>[...row.cells].map(cell=>cell.textContent)));
  }
  append("h2",w[13]);
  const inputs=[];
  for(const field of controls(form)){
    if(field.disabled||!field.name||field.value==="")continue;
    const toggle=field.closest("[data-pill-toggle]");
    const label=field.closest(".field")?.querySelector("span")?.textContent||field.closest("label")?.textContent||field.name;
    const value=field.type==="checkbox"?(field.checked?"✓":"—"):
      field.selectedOptions?.[0]?.textContent||toggle?.querySelector('[aria-pressed="true"]')?.textContent||field.value;
    inputs.push([clean(label),value]);
  }
  table(inputs);
  append("h2",w[14]);
  for(const line of r.breakdown||[])append("p",line);
  if(r.worksheet){
    if(detail.type==="mix-ratio"){
      const [fields,values]=r.worksheet.rows;
      table(fields.map((label,i)=>[label,typeof values[i]==="number"?Number(values[i].toPrecision(10)):values[i]]));
      append("p",r.worksheet.note);
    }else table(r.worksheet.rows);
  }
  for(const selector of ["[data-calculation-table]","[data-kit-table]"]){
    if(detail.type==="floor-budget")continue;
    const source=document.querySelector(selector+":not([hidden]) table");
    if(source)table([...source.rows].map(row=>[...row.cells].map(cell=>cell.textContent)));
  }
  if(panel&&!panel.hidden){
    append("h2",w[15]);
    append("p",panel.querySelector(".plan-required").textContent);
    table([...panel.querySelectorAll(".pack")].map(pack=>[pack.querySelector("legend").textContent,
      ...[...pack.querySelectorAll("label")].map(label=>label.textContent.trim()+" "+(label.querySelector("input").value||"—")),
      [...pack.querySelectorAll(".pack-output div:not(.fill) > *")].map(el=>el.textContent).join(" · ")]));
    for(const el of panel.querySelectorAll("[data-combined]:not([hidden]),[data-sheet] summary"))append("p",clean(el.innerText));
  }
  append("p",w[16]);
  document.body.append(report);
  window.addEventListener("afterprint",()=>report.remove(),{once:true});
  try{window.print()}catch{report.remove()}
}

export function mountRecords(form){
  if(form.dataset.calculatorType==="instant")return;
  const w=translations[document.documentElement.lang.split("-")[0]]||translations.en;
  const words=reserveCopy[document.documentElement.lang.split("-")[0]]||reserveCopy.en;
  const panel=document.querySelector("[data-material-plan]");
  const root=node("details");
  root.className="project-records";
  root.setAttribute("data-clarity-mask", "true");
  root.innerHTML=`<summary>${w[0]}</summary><p>${w[3]}</p>
    <div class="record-fields">
      <label>${w[4]}<input type="text" autocomplete="off" maxlength="70"></label>
      <label hidden><span></span><input type="number" step="any" min="0" max="1000000000" inputmode="decimal"></label>
    </div><output></output>
    <details data-limits hidden><summary>${words[0]}</summary><label>${words[1]}<input type="number" min="0" step="any" inputmode="decimal"></label><div></div></details>
    <div class="record-controls"><button data-project-print>${w[1]}</button><button data-project-save>${w[2]}</button>
    <button data-log hidden>${w[10]} ↓ CSV</button></div><p role="status"></p>
    <section hidden><strong>${w[17]}</strong><div></div></section>`;
  panel.after(root);
  const el=selector=>root.querySelector(selector);
  const title=el('input[type="text"]'), actual=el('input[type="number"]');
  const save=el("[data-project-save]"), print=el("[data-project-print]"), log=el("[data-log]");
  const packageSize=el("[data-limits] input");
  const sensitivity=()=>{
    const holder=el("[data-limits] div");
    holder.replaceChildren();
    const plan=reservePlan(baseline,packageSize.valueAsNumber);
    if(!plan||unit!=="L")return;
    const table=node("table");
    const header=table.insertRow();
    for(const word of [words[4],words[5]+" (L)",words[2]])header.append(node("th",word));
    for(const [pct,liters,count] of plan.scenarios){
      const row=table.insertRow();
      for(const value of [pct===0?w[6]:(pct>0?"+":"")+pct+"%",format(liters),count])row.insertCell().textContent=value;
    }
    holder.append(table,node("p",words[3]+" · "+format(plan.spare)+" L"));
  };
  packageSize.oninput=sensitivity;
  const storage="epoxy.projects.v1."+document.body.dataset.pageSlug+"."+form.dataset.currency;
  const format=n=>n.toLocaleString(document.documentElement.lang,{maximumSignificantDigits:7});
  let current,baseline,unit,editing;
  const guarded=fn=>(...args)=>{try{return fn(...args)}catch{el("[role=status]").textContent=w[12]}};
  const saved=()=>JSON.parse(localStorage.getItem(storage)||"[]");
  const deviation=(a,b)=>format(a-b)+(b>0?" ("+format((a/b-1)*100)+"%)":"");
  function usage(){
    if(!baseline)return null;
    const rows=[[w[6],format(baseline)+" "+unit]];
    if(actual.value!==""&&actual.validity.valid)rows.push([w[5],format(actual.valueAsNumber)+" "+unit],[w[7],deviation(actual.valueAsNumber,baseline)+" · "+unit]);
    return rows;
  }
  actual.oninput=()=>{el("output").textContent=(usage()||[]).map(row=>row.join(" ")).join("   /   ")};
  form.addEventListener("estimate",event=>{
    current=event.detail;
    editing=null;
    const r=current?.result;
    const previous=baseline,previousUnit=unit;
    baseline=r?.recommendedLiters||r?.recommendedGallons*3.785411784||r?.recommendedLb||null;
    unit=r?.recommendedLb?"lb":"L";
    if(previous!==baseline||previousUnit!==unit)actual.value="";
    actual.closest("label").hidden=!baseline;
    el("[data-limits]").hidden=!baseline||unit!=="L";
    const s=current?.data;
    if(s?.kitSize){
      const yieldL=Number(s.kitSize)*(s.kitUnit==="gallons"?3.785411784:1);
      packageSize.value=Number(yieldL.toPrecision(13));
    }else if(panel&&!panel.hidden&&panel.querySelector('[data-item="sizeA"]')){
      const qty=panel.querySelector('[data-item="sizeA"]').valueAsNumber;
      const factor=panel.querySelector("[data-pack-unit]").value==="gal"?3.785411784:1;
      packageSize.value=Number.isFinite(qty)?Number((qty*factor).toPrecision(13)):"";
    }else packageSize.value="";
    sensitivity();
    el("label span").textContent=w[5]+" ("+unit+")";
    save.disabled=print.disabled=!current;
    el("[role=status]").textContent="";
    actual.oninput();
  });
  function restore(record){
    const list=form.querySelector("[data-budget-zones]");
    if(list){
      if(!Number.isInteger(record.areas)||record.areas<1||record.areas>250)throw new Error("Areas");
      for(let i=list.children.length;i<record.areas;i++)form.querySelector("[data-add-budget-zone]").click();
      for(let i=list.children.length;i>record.areas;i--)list.lastElementChild.querySelector("[data-remove-budget-zone]").click();
    }
    const segments=form.querySelector("[data-segment-list]");
    if(segments){
      if(!Number.isInteger(record.segments)||record.segments<1||record.segments>500)throw new Error("Segments");
      for(let i=segments.children.length;i<record.segments;i++)form.querySelector("[data-add-segment]").click();
      for(let i=segments.children.length;i>record.segments;i--)segments.lastElementChild.remove();
    }
    restoreFields(form,record.inputs);
    if(record.plan&&panel&&!panel.hidden)restoreFields(panel,record.plan);
    if(!current)throw new Error("Invalid estimate");
    title.value=record.name;
    actual.value=record.actual??"";
    packageSize.value=record.packageSize??"";
    sensitivity();
    actual.oninput();
    editing=record.time;
    root.open=true;
    root.scrollIntoView({block:"center"});
  }
  function refresh(){
    const records=saved();
    const holder=el(":scope > section > div");
    el("section").hidden=log.hidden=!records.length;
    holder.replaceChildren();
    for(const r of records){
      const item=node("div");
      const when=new Date(r.time).toLocaleString(document.documentElement.lang);
      const use=r.actual==null?"":" · "+w[19]+" "+format(r.actual)+" "+r.unit+" · "+w[7]+" "+deviation(r.actual,r.estimate);
      const load=node("button",w[8]),remove=node("button",w[9]);
      load.onclick=guarded(()=>restore(r));
      remove.onclick=guarded(()=>{
        localStorage.setItem(storage,JSON.stringify(saved().filter(row=>row.time!==r.time)));
        if(editing===r.time)editing=null;
        refresh();
      });
      item.append(node("span",[r.name,when,r.primary+use].filter(Boolean).join(" · ")),load,remove);
      holder.append(item);
    }
  }
  title.oninput=()=>{editing=null};
  save.onclick=guarded(()=>{
    if(!current||!actual.reportValidity())return;
    const record={time:editing||Date.now(),name:title.value.trim(),inputs:readFields(form),primary:current.result.primary,
      plan:panel&&!panel.hidden?readFields(panel):null,areas:form.querySelectorAll("[data-budget-zone]").length,
      segments:form.querySelectorAll("[data-segment-list] .field--segment").length,
      estimate:baseline,unit:baseline?unit:null,packageSize:packageSize.value,actual:baseline&&actual.value!==""?actual.valueAsNumber:null};
    localStorage.setItem(storage,JSON.stringify([record,...saved().filter(r=>r.time!==editing)]));
    editing=record.time;
    refresh();
    el("[role=status]").textContent=w[11];
  });
  log.onclick=guarded(()=>downloadRows("epoxy-projects",[["Date",w[4],w[0],w[6],w[5],w[7],"%","Unit"],
    ...saved().map(r=>[new Date(r.time).toISOString(),r.name,r.primary,r.estimate,r.actual,
      r.actual==null?"":r.actual-r.estimate,r.actual==null?"":100*(r.actual/r.estimate-1),r.unit])]));
  print.onclick=()=>{if(current&&actual.reportValidity())writeReport(form,panel,current,w,title.value.trim(),usage())};
  guarded(refresh)();
}
