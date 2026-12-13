import test from "node:test";
import assert from "node:assert/strict";
import { quoteOption } from "../src/assets/material-plan.js";
import { csvText } from "../src/assets/csv.js";
import { calculate } from "../src/assets/calculator.js";

test("whole packs round once and distinguish missing prices from free items",()=>{
  assert.equal(quoteOption(0.1+0.2,0.3,0).count,1);
  assert.equal(quoteOption(5.35,3,210).total,420);
  assert.equal(quoteOption(5.35,3,null).total,null);
  for (const value of [-1,1.111,Infinity,NaN]) assert.equal(quoteOption(1,1,value),null);
  assert.equal(quoteOption(1,0,2),null);
});
test("quote exports escape formula prefixes and quoted text",()=>{
  assert.equal(csvText([['=SUM(1,2)','A"B',0.1+0.2]]),'"\'=SUM(1,2)","A""B","0.3"');
});
test("sphere and cube retain volume and whole kit count in metric",()=>{
  for(const [shape,field,l] of [["sphere","diameterSphere",0.549135],["cube","sideLength",1.04877]]){
    const inputs={shape,wastePct:8,kitUnit:"liters",kitSize:0.3};
    const a=calculate("general",{...inputs,unit:"imperial",[field]:4});
    const b=calculate("general",{...inputs,unit:"metric",[field]:10.16});
    assert.ok(Math.abs(a.rawLiters-l)<0.00001);
    assert.ok(Math.abs(a.recommendedLiters-b.recommendedLiters)<1e-9);
    assert.equal(a.kits,b.kits);
  }
});
test("36 square meters by label mass ties to liters and material cost",()=>{
  const inputs={dimensionMode:"area",surfaceArea:36,areaUnit:"sqm",coverageMethod:"mass",massRate:0.28,density:1.4,unit:"metric",coats:2,wastePct:10,edgePct:0,priceUnit:"liter",pricePerGallon:85};
  const plan=calculate("coating",inputs);
  assert.equal(plan.rawLiters.toFixed(2),"14.40");
  assert.equal(plan.recommendedLiters.toFixed(2),"15.84");
  assert.equal(plan.projectedCost.toFixed(2),"1346.40");
  for (const density of [0,"",-2]) assert.throws(()=>calculate("coating",{...inputs,density}));
});
