import test from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync,statSync} from "node:fs";
import {projects} from "../src/data/project-checks.mjs";
import {evaluateCheck as check} from "../src/assets/check-math.js";
import {labels} from "../src/data/label-library.mjs";
import {renderCheck} from "../src/templates/checks.mjs";
import {reservePlan} from "../src/assets/project-records.js";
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
