import test from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../src/assets/calculator.js";
import {
  SYSTEM_THREE_COATING,
  SYSTEM_THREE_GLASS,
  WEST_WEIGHT,
  estimateSystemThree,
  estimateWest,
  planPackages,
  westFamilies
} from "../src/assets/brand-coverage.js";

const westArea = { dimensionMode: "area", areaUnit: "sqft", surfaceArea: "100", unit: "imperial" };

test("WEST SYSTEM sizes one saturation coat from the 105-B row and keeps waste out of the raw quantity", () => {
  const result = calculate("west-kits", {
    ...westArea,
    westMode: "table",
    hardenerFamily: "205-206",
    saturationCoats: "1",
    buildupCoats: "0",
    wastePct: "0"
  });
  assert.equal(result.primary, "0.343 US gal");
  assert.equal(result.rawText, "0.343 US gal – 0.296 US gal before waste allowance");
  assert.deepEqual(result.detailRows[0].slice(0, 3), ["Least extra mixed material", "2 × Group A (1.2 qt mixed)", "0.6 US gal"]);
  assert.equal(result.detailRows[1][1], "1 × Group B (1.2 gal mixed)");
  assert.match(result.breakdown.join(" "), /90-105 ft²/);
  assert.match(result.detailNote, /technical data sheet/i);

  const withWaste = calculate("west-kits", { ...westArea, westMode: "table", hardenerFamily: "205-206", saturationCoats: "1", buildupCoats: "0", wastePct: "10" });
  assert.equal(withWaste.rawText, result.rawText);
  assert.equal(withWaste.primary, "0.377 US gal");
});

test("WEST SYSTEM square-meter entry uses the published square-meter range, and weight modes use the published pound rates", () => {
  const metric = estimateWest({
    mode: "table", familyId: "205-206", areaSqM: 32, useSquareMeters: true, saturationCoats: 1, buildupCoats: 0, wastePct: 0
  });
  assert.equal(metric.planMore, 1.2);
  assert.deepEqual(metric.plans.fewestKits.counts, [0, 1, 0]);

  const sealer = estimateWest({ mode: "sealer", familyId: "205-206", areaSqFt: 40, wastePct: 0 });
  assert.equal(sealer.rawMore, 1);
  assert.equal(sealer.plans.leastLeftover.counts[0], 1);

  const flow = estimateWest({ mode: "flow", familyId: "207-209", areaSqFt: 4, wastePct: 0 });
  assert.equal(flow.rawMore, 4 * WEST_WEIGHT.flowLbPerSqFt);
  assert.equal(flow.plans.leastLeftover.units >= 3000, true);
});

test("System Three adds published seal, build, and fiberglass rates and does not invent a kit SKU", () => {
  const seal = calculate("system-three-kits", {
    ...westArea,
    s3Surface: "softwood",
    sealCoats: "1",
    buildCoats: "0",
    cloth: "none",
    wastePct: "0"
  });
  assert.equal(seal.primary, "0.5 US gal");
  assert.equal(seal.rawText, "0.5 US gal – 0.4 US gal before waste allowance");
  assert.match(seal.breakdown.join(" "), /does not publish the retail kit sizes/);
  assert.deepEqual(seal.detailRows[0].slice(0, 2), ["Seal coat", "200-250 ft²/gal"]);

  const schedule = estimateSystemThree({
    areaSqFt: 150,
    surface: "hardwood",
    sealCoats: 0,
    buildCoats: 1,
    cloth: "4",
    wetCoats: 1,
    fillCoats: 0,
    wastePct: 0
  });
  assert.equal(schedule.rawMore, 150 / SYSTEM_THREE_COATING.hardwood.buildSqFt + 150 / SYSTEM_THREE_GLASS["4"].wet);
  assert.equal(schedule.ranged, false);
  assert.throws(() => estimateSystemThree({ areaSqFt: 10, surface: "softwood", sealCoats: 0, buildCoats: 0, cloth: "none" }));
});

test("package search covers the required yield with the least extra and the fewest packages", () => {
  const kits = westFamilies()["205-206"].map((kit) => ({ units: kit.galMilli }));
  const exact = planPackages(1200, kits);
  assert.deepEqual(exact.leastLeftover.counts, [0, 1, 0]);
  const flowKits = westFamilies()["205-206"].map((kit) => ({ units: kit.lbMilli }));
  const heavy = planPackages(75000, flowKits);
  assert.equal(heavy.fewestKits.counts[2], 2);
  assert.equal(heavy.fewestKits.units >= 75000, true);
});
