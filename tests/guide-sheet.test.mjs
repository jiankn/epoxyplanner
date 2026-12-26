import test from "node:test";
import assert from "node:assert/strict";
import { evaluateGuide, worksheets } from "../src/assets/guide-math.js";
import { guideTypes, guideCopy } from "../src/data/i18n/guide-worksheets.mjs";
import { pages } from "../src/data/publication.mjs";
import { SUPPORTED_LOCALES } from "../src/data/i18n/routes.mjs";

const run = (key, values = {}, unit) => evaluateGuide(key, {...worksheets[key].defaults, ...values}, unit);

test("every worksheet has six independent pages with complete field and result labels", () => {
  assert.equal(Object.keys(guideTypes).length, 14);
  for (const [key,id] of Object.entries(guideTypes)) {
    const matches = pages.filter(p => (p.canonicalKey ?? p.slug) === key);
    assert.deepEqual(matches.map(p => p.locale || "en").sort(), [...SUPPORTED_LOCALES].sort());
    for (const p of matches) {
      const copy = guideCopy(id, p.locale);
      assert.ok(copy.prompt);
      const results = run(id);
      assert.ok(results);
      for (const name of [...Object.keys(worksheets[id].defaults),...Object.keys(results)]) assert.ok(copy.label(name)[0]);
    }
    for (const name of Object.keys(worksheets[id].defaults)) assert.equal(run(id,{[name]: NaN}),null);
  }
});

test("coverage distinguishes kg from L and applies allowance before rounding", () => {
  assert.equal(run("coverage").count,2);
  assert.equal(run("coverage",{area:4.2}).count,3);
  assert.equal(run("coverage",{density:NaN,size:20,thickness:1,extra:0},"L").usableArea,20);
  assert.equal(run("coverage",{density:0}),null);
  assert.equal(run("coverage",{area:10,density:1,size:11}).count,2);
  assert.equal(run("coverage",{area:10.00001,density:1,size:11}).count,3);
});

test("unequal sections, wet films, fixed losses and edges remain distinct",()=>{
  assert.deepEqual(run("channel"),{first:5.472,second:4.104,net:9.576,unweighted:10.26});
  assert.deepEqual(run("profile"),{film1:2,film2:30,relative:15});
  assert.equal(run("waste").count,2);
  assert.equal(run("waste",{batches:7}).count,2);
  assert.equal(run("waste",{batches:8}).count,3);
  assert.equal(run("waste",{batches:1.5}),null);
  assert.equal(run("river").perCm,0.76608);
  assert.deepEqual(run("counter"),{faces:0.2,needed:7.04,count:2,spare:0.96});
});

test("floor estimates keep traffic, repair scope and observed consumption separate",()=>{
  assert.deepEqual(run("downtime"),{premium:36,breakEven:36,benefit:14});
  assert.equal(run("downtime",{daily:10}).benefit,-26);
  assert.deepEqual(run("repair"),{partial:1,unused:1.5,complete:3,difference:120});
  assert.equal(run("repair",{patch:25}),null);
  assert.deepEqual(run("strip"),{actualRate:0.3,planned:9,forecast:10.8,remaining:8.1});
  assert.equal(run("strip",{trial:37}),null);
});

test("layer limits include minimum, maximum and volume, including infeasible splits",()=>{
  assert.deepEqual(run("layers"),{lifts:3,liftDepth:20,perLayer:4,net:12});
  assert.equal(run("layers",{limit:3}).lifts,4);
  assert.deepEqual(run("layers",{limit:2.9}),{impossible:12});
  assert.equal(run("layers",{min:26}),null);
  assert.deepEqual(run("primer"),{spread:0.4,primer:1.32,top:6.6});
  assert.equal(run("sag").residual,0.42);
  assert.equal(run("insert",{diameter:41}),null);
  assert.ok(Math.abs(run("insert").net-(1.6-Math.PI*0.05))<1e-10);
});

test("kit optimizer allows mixed purchases and chooses least waste on ties",()=>{
  assert.deepEqual(run("order"),{little:1,big:2,cost:335,unused:0.44});
  assert.deepEqual(run("order",{mass:4,price1:30,price2:120}),{little:4,big:0,cost:120,unused:0});
  assert.equal(run("order",{mass:0.3,small:0.1,large:0.5,price1:1,price2:4}).little,3);
  assert.equal(run("order",{small:6}),null);
  assert.equal(run("order",{mass:1e7}),null);
});
