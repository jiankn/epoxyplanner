// Inputs are independent of the main form and always use the units on the worksheet.
const rounded = n => Number(n.toPrecision(15));
const packs = (q,size) => Math.ceil(rounded(q/size));
const whole = n => Math.floor(rounded(n));

// Prices are in cents. Rates and lengths accept four decimal places.
// Round the extended charge once, half up, even on a half-cent boundary.
export function repairQuote([a,b,rate,included,measured]) {
  const valid=(n,scale)=>Number.isFinite(n)&&n>=0&&n<=1e9&&Math.round(n*scale)/scale===n;
  if(!valid(a,100)||!valid(b,100)||!valid(rate,10000)||!valid(included,10000))return null;
  const gap=Math.round(a*100)-Math.round(b*100);
  const price=Math.round(rate*10000);
  const allowance=Math.round(included*10000);
  const kind=!price ? (gap===0?"alwaysEqual":gap>0?"alwaysB":"alwaysA")
    : gap<0?"alwaysA":gap===0?"equalThrough":"cross";
  const tie=kind==="cross"?rounded(included+gap*100/price):kind==="equalThrough"?included:null;
  const terms={kind,tie};
  if(!valid(measured,10000))return terms;
  const excess=Math.max(0,Math.round(measured*10000)-allowance);
  const cents=Number((BigInt(excess)*BigInt(price)+500000n)/1000000n);
  const total=Math.round(b*100)+cents;
  // Keep cents within the 15 significant digits used in result rows.
  if(total>=1e15)return null;
  return {...terms,billable:excess/10000,charge:cents/100,total:total/100,difference:(gap-cents)/100};
}

export function evaluateCheck(key, values) {
  const [a,b,c,d,e,f,g,h,i] = values;
  // Only the length-based comparison can omit floor area. It affects unit costs alone.
  const noArea=key==="garage"&&values.length===6&&a===null;
  if (!(noArea?values.slice(1):values).every(x=>Number.isFinite(x) && x>=0 && x<=1e9)) return null;
  const int = x => Number.isSafeInteger(x) && x>0;
  const rows=[];
  const add = (label,n,u="") => rows.push([label,rounded(n),u]);
  switch(key) {
    case "stock":
      if (!a||!b||!int(c)) return null;
      add("Planned",a,"L"); add("Available",b*c,"L"); add("Packs needed",packs(a,b));add(b*c>=a?"Surplus":"Shortfall",Math.abs(b*c-a),"L");break;
    case "cut":
      if(a*1000<=b) return null;
      add("Full cavity",a,"L");add("Net fill",a-b/1000,"L");add("With reserve",(a-b/1000)*(1+c/100),"L");break;
    case "pieces":
      if(!a) return null;
      add("Whole panels",whole(b/a));add("Remaining",Math.max(0,b-a*whole(b/a)),"L");add("For one more",a*(whole(b/a)+1)-b,"L");break;
    case "river": {
      if(!a||!b||!g||!(c+d+e))return null;
      const q=w=>a*b*w*(1+f/100)/231;
      const segmented=q((c+d+e)/3), extremes=q((Math.min(c,d,e)+Math.max(c,d,e))/2);
      add("Three sections",segmented,"US gal");add("Extremes only",extremes,"US gal");
      add("Section plan",packs(segmented,g),"kits");add("Extremes plan",packs(extremes,g),"kits");break;
    }
    case "deep": {
      if(!a||!b||!c||!d)return null;
      const n=packs(b,c), m=packs(a/n,d);
      add("Equal lifts",n);add("Depth per lift",b/n,"in");add("Batches per lift",m);add("Total batches",n*m);add("Per batch",a/n/m,"L");break;
    }
    case "edges":
      if(!a||!b||!c||!d)return null;
      for(const [name,length] of [["A",b],["B",c]]){
        const perimeter=2*(length+a*144/length);
        add(name+" perimeter",perimeter,"in");add(name+" edge area",perimeter*d/144,"ft²");
      }break;
    case "kits":
      if(!a||!b||!c)return null;
      add("1 gal + 2 qt",a+b,"USD");add("2 gal",c,"USD");add("Price gap",Math.abs(a+b-c),"USD");break;
    case "counter":
      if(a+b<=c)return null;
      add("Before cutout",a+b,"ft²");add("Net top",a+b-c,"ft²");add("With faces",a+b-c+d,"ft²");break;
    case "garage": {
      if(values.length===6){
        const quote=repairQuote([b,c,d,e,f]);
        if(a===0||quote?.total==null)return null;
        const {total,billable,charge,difference}=quote;
        add("A complete",b,"USD");add("B complete",total,"USD");
        add(difference>0?"B saves":difference<0?"A saves":"Same total · gap",Math.abs(difference),"USD");
        add("Billable repair",billable,"ft");add("B repair charge",charge,"USD");
        if(!noArea){add("A per ft²",b/a,"USD/ft²");add("B per ft²",total/a,"USD/ft²");}
        break;
      }
      if(values.length!==4)return null;
      if(!a||!b||!c)return null;
      const gap=Math.round(b*100)-Math.round(c*100)-Math.round(d*100);
      add("A complete",b,"USD");add("B complete",c+d,"USD");add("A per ft²",b/a,"USD/ft²");add("B per ft²",(c+d)/a,"USD/ft²");
      add("B extra to tie A",b-c,"USD");
      add(gap>0?"B saves":gap<0?"A saves":"Same total · gap",Math.abs(gap)/100,"USD");break;
    }
    case "zones": {
      if(!a||!c)return null;
      const split=packs(a,c)+packs(b,c), pooled=packs(a+b,c);
      add("Separate orders",split,"packs");add("Shared order",pooled,"packs");add("Potential savings",(split-pooled)*d,"USD");break;
    }
    case "flake": {
      if(!a||b+c>100||!d)return null;
      let count=0;
      for(const [name,pct] of [["Slate",b],["Silver",c],["Blue",rounded(100-(b+c))]]){
        const lb=a*pct/100,n=packs(lb,d); count+=n;
        add(name,lb,"lb");add(name+" bags",n);
      }
      add("Total bags",count);add("Unmixed reserve",Math.max(0,count*d-a),"lb");break;
    }
    case "void":
      if(!b||b>a)return null;
      add("Bounding box",a,"mL");add("Measured",b,"mL");add("Difference",a-b,"mL");add("Overestimate",(a/b-1)*100,"%");break;
    case "film":
      if(!a||!b||b>100||!int(c))return null;
      add("Wet per coat",a,"mil");add("Dry per coat",a*b/100,"mil");add("Total dry",a*b*c/100,"mil");add("Total dry",a*b*c*.000254,"mm");break;
    case "basement":
      if(!a||!b)return null;
      add("Base",b,"USD");add("With extras",b+c+d+e,"USD");add("Extra per ft²",(c+d+e)/a,"USD");break;
    case "ratio":
      if(!a||!b||!c)return null;
      add("Part A",c*a/b);add("Part B",c);add("Total",c*(1+a/b));break;
    case "price":
      if(!a||!b||!c)return null;
      add("Material used",a/b*c,"USD");add("Whole kits",packs(a,b));add("Checkout",packs(a,b)*c,"USD");add("Left over",Math.max(0,packs(a,b)*b-a),"L");break;
    case "ounce":
      if(!a||!b)return null;
      add("US fl oz",a*29.5735295625,"mL");add("Net wt oz",a*28.349523125/b,"mL");break;
    case "floor": {
      if(!a||!int(b)||!d||!e||!int(f))return null;
      const area=a*b*(1+c/100);
      for(const [label,rate] of [["Label",d],["−10%",d*.9]]){
        add(label,area/rate,"US gal");add(label+" packs",packs(area/rate,e));
      }
      add("Minimum rate",Math.ceil(rounded(area/(e*f)*100))/100,"ft²/gal");add("Maximum area",e*f*d/(b*(1+c/100)),"ft²");break;
    }
    case "seal":
      if(!a||!b||!c||!d)return null;
      add("Initial estimate",a,"L");add("Sample scaled up",b*d/c/1000,"L");add("Absolute gap",Math.abs(b*d/c/1000-a),"L");break;
    case "tray":
      if(!a||!b||!c||!int(d))return null;
      add("Sample mean",(a+b+c)/3,"mL");add("Tray at mean",(a+b+c)*d/3+e,"mL");add("Tray at maximum",Math.max(a,b,c)*d+e,"mL");break;
    case "coaster": {
      if(!a||!int(b))return null;
      const set=a*b+c, n=whole(d/set);
      add("Per set",set,"mL");add("Whole sets",n);add("Pieces",n*b);add("Remaining",Math.max(0,d-n*set),"mL");break;
    }
    case "dice": {
      if(!int(i)||values.slice(0,7).some(n=>!n))return null;
      const total=a+b+c+d+e+f+g;
      add("Seven dice",total,"mL");add("One set + inlets",total+h,"mL");add("Order",(total+h)*i,"mL");break;
    }
    case "art": {
      if(!int(a)||!int(b)||b>a||!c||d>=100||!e)return null;
      const net=e*(1-d/100);
      add("Cost per sale",c/b,"USD");add("Break-even price",Math.ceil(rounded(c/b/(1-d/100)*100))/100,"USD");
      add("Sales needed",packs(c,net));add("Run profit",b*net-c,"USD");break;
    }
    case "area":
      if(!a)return null;
      add("Original",b/a+c,"USD/ft²");add("Double area",b/(a*2)+c,"USD/ft²");add("Variable rate",c,"USD/ft²");break;
    case "pt":
      if(!a||!b||!c||!d)return null;
      add("A · volume",a/c,"L");add("B · volume",a/d,"L");add("A · área",a/c/b,"m²");add("B · área",a/d/b,"m²");add("A · custo",e*c*b/a,"R$/m²");add("B · custo",f*d*b/a,"R$/m²");break;
    case "es":
      if(!a||!b||!c||!d)return null;
      add("Área teórica",a/b,"m²");add("Según la prueba",a*d/c,"m²");add("Diferencia",(b*d/c-1)*100,"%");break;
    case "fr":
      if(!a||!b||!c)return null;
      add("Mélange A+B",a/b,"L");add("Si A seul",a/c,"L");add("Écart absolu",Math.abs(a/b-a/c)*1000,"mL");break;
    default:return null;
  }
  return rows.every(([,n])=>Number.isFinite(n)&&Math.abs(n)<Number.MAX_SAFE_INTEGER)?rows:null;
}
