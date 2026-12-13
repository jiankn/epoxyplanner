import test from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../src/assets/calculator.js";
import { quoteOption, combinedPurchase } from "../src/assets/material-plan.js";
import { planTotalBoatKits } from "../src/assets/totalboat-tabletop-kits.js";

function near(actual, expected, tolerance = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * tolerance, actual + " vs " + expected);
}

test("all 36 US volume conversions preserve small amounts and absolute reference values", () => {
  // Exact mL equivalents, independent of the calculator's cubic-inch math.
  const ml = { gallons:3785.411784, quarts:946.352946, fluidOunces:29.5735295625,
    cubicInches:16.387064, liters:1000, milliliters:1 };
  for (const fromUnit in ml) for (const toUnit in ml) for (const quantity of [0.001,1,231]) {
    const r = calculate("converter", {fromUnit,toUnit,quantity});
    near(Number(r.primary.split(" ")[0].replaceAll(",","")), quantity * ml[fromUnit] / ml[toUnit], 5e-9);
  }
  assert.throws(() => calculate("converter",{fromUnit:"oz-weight",toUnit:"liters",quantity:4}));
});

test("per-piece dimensions lead to one total order, including the allowance once", () => {
  for (const type of ["general","coaster","mold"]) {
    const r = calculate(type, {shape:"rectangle", unit:"metric",length:10,width:10,depth:10,
      count:4,wastePct:10,kitSize:2,kitUnit:"liters",priceUnit:"liter",pricePerGallon:20});
    near(r.rawLiters,4);
    near(r.recommendedLiters,4.4);
    near(r.projectedCost,88);
    assert.equal(r.kits,3);
    assert.deepEqual(r.breakdown.filter(s=>s.includes("Recommended order")),["Recommended order: 4.4 L."]);
  }
});

test("volume alone limits each lift and a batch cannot span two lifts", () => {
  for(const type of ["deep-pour","river"]) {
    const data={unit:"metric",length:100,width:10,avgWidth:10,depth:10,maxDepth:"",maxLayerLiters:3,maxBatchLiters:2,wastePct:20};
    const r=calculate(type,data);
    near(r.rawLiters,10);
    near(r.recommendedLiters,12);
    assert.equal(r.liftCount,4);
    assert.equal(r.totalBatches,7);
    assert.deepEqual(r.detailRows.map(row=>row[3]),["2","2","2","1"]);
    assert.match(r.layersText,/Volume limit only/);
    assert.equal(calculate(type,{...data,maxDepth:2}).liftCount,5);
  }
});

test("coverage methods, inventory and whole-kit ceilings agree over a grid of areas",()=>{
  for(const area of [0.01,1,12.5,100,320]) for(const coats of [1,2,3]) for(const wastePct of [0,7,15]) {
    // 0.25 mm gives 4 m²/L, or 0.3 kg/m² at 1.2 kg/L.
    const expected = area * coats * (100+wastePct+3) / 400;
    for(const coverageMethod of ["thickness","label","mass"]){
      const r=calculate("coating",{dimensionMode:"area",areaUnit:"sqm",surfaceArea:area,coats,wastePct,edgePct:3,
        coverageMethod,thickness:0.25,thicknessUnit:"mm",coverageUnit:"sqm-liter",coverageRate:4,
        density:1.2,massRate:0.3,unit:"metric",kitSize:2,kitUnit:"liters",priceUnit:"liter",pricePerGallon:23});
      near(r.recommendedLiters,expected);
      near(r.projectedCost,expected*23);
      assert.equal(r.kits,Math.ceil(expected/2));
    }
    const reverse=calculate("coating",{coverageGoal:"stock",stockMethod:"wet",stockThickness:0.25,
      stockUnit:"kg",stockQuantity:expected*1.2,stockDensity:1.2,coats,wastePct,edgePct:3});
    near(reverse.areaSquareMeters,area);
  }
});

test("purchase plans agree with exhaustive small-order searches",()=>{
  for(let n=1;n<=40;n++) {
    const need=n/4;
    for (const [a,b] of [[5,11],[7,10],[4,4],[12,2]]) {
      let best=Infinity;
      for(let i=0;i<=10;i++) for(let j=0;j<=5;j++) if(i+2*j>=need) best=Math.min(best,i*a+j*b);
      const single=Math.min(quoteOption(need,1,a).total,quoteOption(need,2,b).total);
      assert.equal(combinedPurchase(need,[1,2],[a,b])?.total ?? single,best);
    }
    for(const [a,b,c] of [[13,21,38],[6,19,39],[8,12,40]]) {
      let best=Infinity;
      for(let i=0;i<=20;i++) for(let j=0;j<=10;j++) for(let k=0;k<=5;k++)
        if(i/2+j+2*k>=need) best=Math.min(best,i*a+j*b+k*c);
      const r=planTotalBoatKits(need,{priceTwoQuart:a,priceOneGallon:b,priceTwoGallon:c});
      assert.equal(r.lowestPrice.cents,best*100);
    }
  }
});

test("a real excess above one box is never silently dropped",()=>{
  const data={areaUnit:"sqft",broadcast:"custom",flakeRate:10,packageLb:40,packagePrice:50};
  assert.equal(calculate("flake",{...data,surfaceArea:400}).costText,"$50.00");
  assert.equal(calculate("flake",{...data,surfaceArea:400.0000001}).costText,"$100.00");
});
