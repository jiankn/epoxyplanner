// One independent variable per comparison. Round only displayed quantities, never the purchase threshold.
export function addGuideComparison(page, byKey) {
  if (!page.comparisonColumn) return;
  const number = value => new Intl.NumberFormat(page.numberLocale || page.locale, {maximumFractionDigits:3}).format(value);
  const money = value => new Intl.NumberFormat(page.numberLocale || page.locale, {
    style:"currency", currency:page.currency, maximumFractionDigits:2
  }).format(value);
  const packs = (need,size,unit) => `${Math.ceil(need / size)} × ${size} ${unit}`;
  const row = (target, columns, values, compute) => {
    const destination = byKey.get(target);
    const [first,...rest] = page.sections;
    const rows = values.map(value => compute(value).map(cell => typeof cell === "number" ? number(cell) : cell));
    page.sections = [{
      ...first,
      table:{headers:[page.comparisonColumn,...columns],rows},
      actions:[{href:`/${destination.slug}/#calculator`,label:destination.h1}]
    }, ...rest];
  };
  switch(page.canonicalKey) {
    case "how-to-measure-a-river-table-for-epoxy":
      return row("river-table-epoxy-calculator",["cm","L"],[0,1,2],i=>{
        const width=[12,15,18][i];
        return [`${i*60}–${(i+1)*60} cm`,width,60*width*3.8/1000];
      });
    case "deep-pour-vs-table-top-epoxy":
      return row("deep-pour-epoxy-calculator",["mm","L"],[1.5,0.5,0.1],
        a=>[number(a)+" m²",3/a,3]);
    case "epoxy-waste-factor-guide":
      return row("epoxy-cost-calculator",["L","A+B"],[8,12,13.5,14,15],pct=>{
        const need = 8.8*(1+pct/100);
        return [number(pct)+" %",need,packs(need,5,"L")];
      });
    case "polyaspartic-vs-epoxy":
      return row("epoxy-flooring-cost-calculator",["2 × 0,20 × 25","0,20 × 25 + 0,15 × 40"],[18,36,54],
        a=>[a+" m²",money(a*10),money(a*11)]);
    case "epoxy-floor-pros-and-cons":
      return row("epoxy-floor-coverage-calculator",["kg","A+B"],[2,8,12,24],
        a=>[a+" m²",a*0.25,packs(a*0.25,2,"kg")]);
    case "how-to-epoxy-a-garage-floor":
      return row("garage-floor-epoxy-calculator",["m²","0,25 kg/m²","0,30 kg/m²"],[1,2,3,4],
        i=>[i,i*9,number(i*9*0.25)+" kg",number(i*9*0.30)+" kg"]);
    case "river-table-epoxy-cost":
      return row("river-table-epoxy-calculator",["L (+12 %)","A+B","30/L"],[13,14,15,16,17],w=>{
        const need = 180*w*3.8*1.12/1000;
        return [w+" cm",need,packs(need,4,"L"),money(120*Math.ceil(need/4))];
      });
    case "epoxy-countertop-cost":
      return row("countertop-epoxy-calculator",["L (+10 %)","A+B","28/L"],[1,2,3],mm=>{
        const need = 3*mm*1.1;
        return [mm+" mm",need,packs(need,4,"L"),money(112*Math.ceil(need/4))];
      });
    case "epoxy-pour-depth-guide":
      return row("deep-pour-epoxy-calculator",["15–25 mm","L × n"],[30,45,60,75,80],mm=>{
        const n=Math.ceil(mm/25);
        return [mm+" mm",`${n} × ${number(mm/n)} mm`,`${number(0.2*mm/n)} L × ${n}`];
      });
    case "seal-coat-vs-flood-coat":
      return row("epoxy-seal-coat-calculator",["L/m²","L (+10 %)","A+B"],[50,75,100,150],ml=>{
        const rate=ml/250;
        return [ml+" mL",rate,3*rate*1.1,packs(3*rate*1.1,1,"L")];
      });
    case "how-to-prevent-epoxy-leaks":
      return row("epoxy-calculator",["m²","+ L"],[0.5,1,1.5,2],
        mm=>[number(mm)+" mm",1.08,mm*1.08]);
    case "how-to-calculate-epoxy-pour":
      return row("epoxy-calculator",["cm³ = mL","L"],[2,5,10],
        mm=>[mm+" mm",80*40*mm/10,0.32*mm]);
    case "epoxy-kit-size-guide":
      return row("epoxy-unit-converter",["kg (+10 %)","A+B"],[1,1.1,1.15,1.2,1.47],
        density=>[number(density)+" kg/L",8.8*density,packs(8.8*density,5,"kg")]);
    default: throw new Error("Missing comparison for "+page.canonicalKey);
  }
}
