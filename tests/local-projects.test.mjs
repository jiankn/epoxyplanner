import {searchTerms} from "../src/data/language-intents.mjs";
import {retainedLanguageAliases} from "../src/data/i18n/assemble.mjs";
import {NON_EN_LOCALES, ROUTE_MAP, getLocalizedSlug} from "../src/data/i18n/routes.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {calculate} from "../src/assets/calculator.js";
import {combinedPurchase} from "../src/assets/material-plan.js";
import {pages, redirects,redirectPresets} from "../src/data/site.mjs";
import {markets} from "../src/data/local-projects.mjs";

const stock={coverageGoal:"stock",stockQuantity:1,stockUnit:"kg",stockDensity:1.1,stockMethod:"wet",stockThickness:1,coats:1,wastePct:10,edgePct:0};
const reverse = data=>calculate("coating",{...stock,...data});
test("mixed stock uses density only across mass and volume",()=>{
  assert.ok(Math.abs(reverse({}).areaSquareMeters-1/1.21)<1e-9);
  assert.equal(reverse({stockRate:0.25,stockMethod:"mass",stockDensity:"",coats:2,wastePct:0}).areaSquareMeters,2);
  assert.equal(reverse({stockUnit:"L",stockQuantity:5,stockSpread:4,stockMethod:"label",stockDensity:"",coats:2,wastePct:0}).areaSquareMeters,10);
  assert.equal(reverse({stockUnit:"L",stockDensity:1.4,stockMethod:"mass",stockRate:.28,wastePct:0}).primary,"5 m²");
  for (const invalid of [{stockDensity:0},{stockQuantity:-1},{coats:1.25},{stockMethod:"mass",stockRate:0},{wastePct:101},{stockUnit:"x"},{stockThickness:Infinity}]) assert.throws(()=>reverse(invalid));
});
test("stock reverses area, coats, edge and waste for all three methods",()=>{
  for (const [coverageMethod,stockMethod] of [["thickness","wet"],["label","label"],["mass","mass"]]) {
    const data={unit:"metric",dimensionMode:"area",areaUnit:"sqm",surfaceArea:11,coats:2,wastePct:8,edgePct:3,coverageMethod,thicknessUnit:"mm",thickness:1.25,coverageUnit:"sqm-liter",coverageRate:6,massRate:.28,density:1.4};
    const forward=calculate("coating",data);
    const back=reverse({...data,stockMethod,stockQuantity:forward.recommendedLiters*1.4,stockDensity:1.4,stockThickness:1.25,stockSpread:6,stockRate:.28});
    assert.ok(Math.abs(back.areaSquareMeters-11)<1e-8);
  }
});
const job={locale:"de",numberLocale:"de-DE",currency:"EUR",surfaceArea:36,coats:2,wastePct:10,primerRate:.15,primerSize:5,finishRate:.25,finishSize:10};
test("primer and finish round independently, unpriced labor never becomes free",()=>{
  const raw=calculate("local-floor",job);
  assert.equal(raw.total,null);
  assert.equal(raw.primary,"4");
  assert.deepEqual(raw.layers.map(x=>x.packs),[2,2]);
  const priced={...job,primerPrice:60,finishPrice:125,laborRate:16,prepTotal:100};
  assert.equal(calculate("local-floor",priced).total,1046);
  assert.equal(calculate("local-floor",{...priced,laborRate:""}).total,null);
  assert.equal(calculate("local-floor",{...priced,primerRate:0,laborRate:0,prepTotal:0}).total,250);
  assert.equal(calculate("local-floor",{...priced,surfaceArea:20,wastePct:0}).layers[1].packs,1);
  for(const bad of [{finishSize:0},{finishRate:""},{prepTotal:-1},{coats:0},{primerRate:-2}]) assert.throws(()=>calculate("local-floor",{...priced,...bad}));
});
test("whole kits can beat either pack size alone",()=>{
  const best=combinedPurchase(6.2,[5,2],[50,23]);
  assert.deepEqual(best.counts,[1,1]);
  assert.equal(best.total,73);
  assert.equal(best.save,19);
  assert.equal(combinedPurchase(10,[5,2],[50,23]),null);
  assert.equal(combinedPurchase(10,[5,2],[null,2]),null);
});
test("all 235 localized pages have independent paths and reciprocal alternates for every indexable translation",()=>{
  const local=pages.filter(p=>p.locale && p.locale!=="en");
  assert.equal(local.length, Object.keys(ROUTE_MAP).length * NON_EN_LOCALES.length);
  const bySlug=new Map(pages.map(p=>[p.slug,p]));
  for(const enKey of Object.keys(ROUTE_MAP)){
    const enPage=bySlug.get(enKey);
    assert.ok(enPage, "missing EN page "+enKey);
    for(const code of NON_EN_LOCALES){
      const slug=getLocalizedSlug(enKey,code);
      const page=bySlug.get(slug);
      assert.ok(page, "missing localized page "+slug);
      assert.equal(page.locale,code);
      assert.ok(!redirects[slug]&&!redirectPresets[slug], "live page collides with redirect: "+slug);
      if(enPage.indexable!==false){
        assert.equal(page.alternates.en,enKey);
        assert.equal(page.alternates["x-default"],enKey);
        assert.equal(enPage.alternates[code],slug);
      } else {
        assert.equal(enKey, "faq");
        assert.deepEqual(page.alternates,Object.fromEntries(NON_EN_LOCALES.map(lang=>[lang,getLocalizedSlug("faq",lang)])));
      }
    }
  }
});

test("each language locks core GSC keywords and retains three pure-synonym single-hop aliases",()=>{
  assert.equal(Object.keys(retainedLanguageAliases).length,15);
  for(const [code,m] of Object.entries(markets)){
    const localePages=pages.filter(p=>p.locale===code);
    assert.equal(localePages.length,47);
    for(const coreKey of ["coverage","floor","price"]){
      const slug=m[coreKey];
      const p=pages.find(page=>page.slug===slug);
      assert.equal(p.primaryKeyword,searchTerms[slug][0]);
      assert.equal(p.localeRootSlug,m.root);
    }
    const aliases=Object.entries(retainedLanguageAliases).filter(([s])=>s.startsWith(m.root+"/"));
    assert.equal(aliases.length,3);
    for(const [s,target] of aliases){
      assert.ok(pages.some(p=>p.slug===target));
      assert.equal(redirects[s],target);
      assert.equal(redirectPresets[s],undefined);
    }
  }
});
test("unit costs separate comparable quotes, consumed amounts and fixed costs",()=>{
  const run=(changes={})=>calculate("local-price",{...job,surfaceArea:20,priceMethod:"spread",spreadRate:5,spreadPrice:25,
    wetRate:0.2,wetPrice:25,massRate:0.28,massPrice:18,laborRate:12,prepTotal:100,bidTotal:600,...changes});
  assert.equal(run().perArea,28);
  assert.equal(run().gap,40);
  assert.equal(run({priceMethod:"wet"}).total,560);
  assert.equal(run({surfaceArea:40}).perArea,25.5);
  assert.equal(run({bidTotal:""}).gap,null);
  assert.equal(run({bidTotal:540}).gap,-20);
  assert.ok(Math.abs(run({laborRate:0,prepTotal:0}).perArea-11)<1e-7);
  assert.ok(Math.abs(run({priceMethod:"mass"}).material-221.76)<1e-7);
  assert.ok(Math.abs(run({spreadPrice:85,prepTotal:250,laborRate:35}).perArea-84.9)<1e-7);
  for(const changes of [{spreadRate:0},{spreadPrice:""},{coats:1.5},{priceMethod:"bad"},{surfaceArea:0},{wastePct:101},{laborRate:""},{prepTotal:-1},{bidTotal:-1}]) assert.throws(()=>run(changes));
});

test("quick estimate uses US gallons regardless of the currency basis",()=>{
  const fields={shape:"floor",unit:"metric",length:6,width:6,coverageRate:14.86,coats:2,wastePct:7};
  for(const priceUnit of ["liter","gallon"]) {
    const result=calculate("instant",{...fields,priceUnit});
    assert.ok(Math.abs(result.recommendedLiters - 36*2*1.07*3.785411784/14.86)<1e-8);
  }
});

test("mass conversion, pack units, and extreme film inputs",()=>{
  const convert=(quantity,fromUnit,toUnit,density)=>calculate("converter",{quantity,fromUnit,toUnit,density}).primary;
  assert.match(convert(1.1,"kilograms","liters",1.1),/^1 L/);
  assert.match(convert(250,"cm3","grams",1.2),/^300 g/);
  assert.match(convert(500,"grams","kilograms"),/^0.5 kg/);
  assert.throws(()=>convert(1,"grams","liters",0));
  const input={locale:"fr",currency:"EUR",numberLocale:"fr-FR",areaUnit:"sqm",surfaceArea:36,broadcast:"full",flakeSize:"1/4",wastePct:10,packagePrice:40};
  for(const [packageUnit,packageLb] of [["kg",10],["lb",10/0.45359237]]) {
    const r=calculate("flake",{...input,packageUnit,packageLb});
    assert.match(r.layersText,/^3 ×/);
    assert.match(r.costText,/120,00.*€/);
  }
  assert.throws(()=>calculate("film-thickness",{...input,surfaceArea:1e308,solidsPct:100,coats:2,wetFilm:10}));
});

test("homepage estimates match the detailed tools across units, markets and shape changes",()=>{
  for (const locale of ["en",...NON_EN_LOCALES]) {
    for(const unit of ["metric","imperial"]) {
      for (const shape of ["floor","rectangle","round"]) {
        for (const size of [0.1,6,91.7]) {
          const fields = {locale,numberLocale:locale,unit,shape,
            priceUnit:locale==="en"?"gallon":"liter",
            length:size,width:6,diameter:size,depth:1.5,depthRound:0.5,coats:2,wastePct:7,
            coverageRate:unit==="metric"?14.86:160};
          const quick = calculate("instant",fields);
          const full = calculate(shape==="floor"?"garage-floor":"general",fields);
          assert.equal(quick.primary,full.primary);
          assert.ok(Math.abs(quick.recommendedLiters-full.recommendedLiters) < 1e-9);
        }
      }
    }
  }
});
