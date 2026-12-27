import test from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync,statSync} from "node:fs";
import {projects} from "../src/data/project-checks.mjs";
import {evaluateCheck as check,repairQuote} from "../src/assets/check-math.js";
import {labels} from "../src/data/label-library.mjs";
import {renderCheck} from "../src/templates/checks.mjs";
import {reservePlan} from "../src/assets/project-records.js";

test("garage repair length changes the completed bid at the quoted threshold",()=>{
  for(const [ft,total,label,gap] of [[10,2200,"B saves",100],[20,2300,"Same total · gap",0],[35,2450,"A saves",150]]){
    const values=[2300,2100,10,0,ft];
    const rows=check("garage",[400,...values]);
    assert.equal(repairQuote(values).tie,20);
    assert.deepEqual(rows.slice(0,3),[["A complete",2300,"USD"],["B complete",total,"USD"],[label,gap,"USD"]]);
    assert.equal(rows.at(-1)[1],total/400);
    assert.deepEqual(rows.slice(0,2),check("garage",[400,2300,2100,ft*10]).slice(0,2));
  }
  for(const ft of [0,2,5,5.25,25,35]){
    const quote=repairQuote([2300,2100,10,5,ft]);
    assert.equal(quote.tie,25);
    assert.equal(quote.billable,Math.max(0,ft-5));
    assert.equal(quote.total,2100+10*quote.billable);
  }
});

test("garage quotes distinguish missing terms, zero rates and ranges of equal prices",()=>{
  const values=[2300,2100,10,0,20];
  for(const index of [0,1,2,3,4]){
    for(const invalid of [NaN,null,"",-1,1e10,Infinity]){
      const changed=values.with(index,invalid);
      assert.equal(check("garage",[400,...changed]),null);
      assert.equal(repairQuote(changed)?.total,undefined);
      if(index<4)assert.equal(repairQuote(changed),null);
    }
  }
  assert.deepEqual(repairQuote(values.slice(0,4)),{kind:"cross",tie:20});
  assert.equal(repairQuote([100,110,5,2,0]).kind,"alwaysA");
  assert.equal(repairQuote([100,110,0,2,0]).kind,"alwaysA");
  assert.equal(repairQuote([100,90,0,2,100]).kind,"alwaysB");
  assert.equal(repairQuote([100,100,0,2,100]).kind,"alwaysEqual");
  assert.deepEqual(repairQuote([100,100,5,2,2]),{kind:"equalThrough",tie:2,billable:0,charge:0,total:100,difference:0});
  assert.equal(repairQuote([100,100,5,2,3]).difference,-5);
  assert.equal(repairQuote([0,0,1,0,0]).tie,0);
  assert.equal(check("garage",[400,2300,2100,10,5]),null);
  assert.equal(check("garage",[400,2300,2100,10,5,30,999]),null);
  assert.equal(check("garage",[null,2300,2100,10,0,35]).length,5);
  assert.equal(check("garage",[0,2300,2100,10,0,35]),null);
  assert.equal(check("garage",[null,2300,2100,350]),null);
});

test("repair charges round once to the cent and retain fractional feet",()=>{
  assert.equal(repairQuote([1.01,0,1.005,0,1]).difference,0);
  assert.equal(repairQuote([1,0,1.0049,0,1]).difference,0);
  assert.equal(repairQuote([1,0,100,4,4.0001]).charge,.01);
  assert.equal(repairQuote([100.02,100,.1,.1,.3]).tie,.3);
  assert.equal(repairQuote([100.02,100,.1,.1,.3]).difference,0);
  assert.equal(repairQuote([100.001,100,1,0,1]),null);
  assert.equal(repairQuote([100,100,.00001,0,1]),null);
  assert.equal(repairQuote([100,100,1e9,0,1e9]),null);
});
test("a small increase past a full pack changes the order",()=>{
  assert.equal(reservePlan(0.3,0.1).spare,0);
  assert.deepEqual(reservePlan(6,3).scenarios.map(row=>row[2]),[2,2,3,3]);
  assert.equal(reservePlan(6,0),null);
});

test("every scenario has a distinct check, editable data and complete media",()=>{
  const ids=new Set();
  const lessons=JSON.parse(readFileSync("src/data/lessons.json","utf8"));
  for (const [slug,{id,fields,values,clip}] of Object.entries(projects)){
    assert.ok(!ids.has(id)); ids.add(id);
    assert.equal(fields.length,values.length);
    assert.ok(check(id,values)?.length>=2,slug);
    assert.match(renderCheck(slug),/data-check=/);
    assert.equal(check(id,values.map(()=>NaN)),null);
    if(clip){
      assert.equal(lessons[clip].length,5);
      for(const ext of ["webp","mp4"])assert.ok(existsSync("src/assets/lessons/"+clip+"."+ext));
    }
  }
  assert.equal(ids.size,27);
});
test("all video chapters refer to 32-second fast-start H.264 files",()=>{
  const lessons=JSON.parse(readFileSync("src/data/lessons.json","utf8"));
  const clips=new Set(Object.values(projects).map(p=>p.clip).filter(Boolean));
  assert.deepEqual(clips,new Set(Object.keys(lessons)));
  for(const clip of clips){
    const path="src/assets/lessons/"+clip;
    const file=readFileSync(path+".mp4");
    const movie=file.indexOf("moov");
    const timing=file.indexOf("mvhd");
    const video=file.indexOf("avc1",movie);
    assert.ok(movie>0&&movie<file.indexOf("mdat")&&video>0,clip);
    assert.equal(file.readUInt8(timing+4),0);
    assert.equal(file.readUInt32BE(timing+20)/file.readUInt32BE(timing+16),32);
    assert.equal(file.readUInt16BE(video+28),1920);
    assert.equal(file.readUInt16BE(video+30),1080);
    assert.ok(file.length<=6000000&&statSync(path+".webp").size<=250000,clip);
  }
});
test("rates, kits, layers and rounding are consistent at whole-pack boundaries",()=>{
  const nums=(k,v)=>check(k,v).map(row=>row[1]);
  assert.deepEqual(nums("stock",[.3,.1,3]).slice(0,3),[.3,.3,3]);
  assert.deepEqual(nums("garage",[400,2300,2100,350]).slice(-2),[200,150]);
  assert.equal(check("garage",[400,2300,2100,NaN]),null);
  assert.deepEqual(nums("floor",[400,2,7,160,3,2]).slice(0,5),[5.35,2,856/144,2,142.67].map(n=>+n.toPrecision(15)));
  assert.equal(nums("floor",[400,2,7,140,3,2])[1],3);
  assert.deepEqual(nums("deep",[18,3,1,4]),[3,1,2,6,3]);
  assert.deepEqual(nums("flake",[40,60,30,5]),[24,5,12,3,4,1,9,5]);
  assert.equal(check("flake",[40,80,30,5]),null);
  assert.deepEqual(nums("film",[10,70,2]),[10,7,14,.3556]);
  assert.deepEqual(nums("counter",[16,6,4,1.25]),[22,18,19.25]);
  assert.deepEqual(nums("ratio",[100,44,44]),[100,44,144]);
  assert.equal(nums("coaster",[35,6,21,1000])[1],4);
  assert.equal(nums("zones",[400,300,250,120])[2],120);
  assert.equal(nums("es",[1,1,.5,.45])[1],.9);
});
test("manufacturer presets require an explicit basis and origin",()=>{
  for(const p of labels){
    assert.equal(new URL(p.url).protocol,"https:");
    for(const val of [p.volume,p.weight])if(val)assert.ok(val.split(":").every(n=>Number(n)>0));
  }
  assert.equal(labels.find(p=>p.product.startsWith("WEST")).weight,null);
  assert.equal(labels.find(p=>p.product.includes("Fathom")).weight,"100:44");
});
