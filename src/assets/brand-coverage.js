// Published coating quantities for the WEST SYSTEM 105 and System Three planners.
// Numbers are the manufacturers' figures. Do not replace a range with a midpoint.

export const WEST_SOURCE = {
  url: "https://www.westsystem.com/us/instruction/epoxy-basics/coating-quantity/",
  retrieved: "2026-12-03",
  retrievedLabel: "December 3, 2026 (Asia/Shanghai)"
};

export const SYSTEM_THREE_SOURCES = [
  {
    label: "System Three: How much epoxy do I need for my project?",
    url: "https://support.systemthree.com/hc/en-us/articles/360007204093-How-much-epoxy-do-I-need-for-my-project"
  },
  {
    label: "System Three Epoxy Files: 2018 Product Usage Estimations",
    url: "https://www.systemthree.com/blogs/epoxy-files/83506756-appendix-a-estimating-usage"
  }
];

export const SYSTEM_THREE_RETRIEVED = "2026-12-03";
export const SYSTEM_THREE_RETRIEVED_LABEL = "December 3, 2026 (Asia/Shanghai)";

export const WEST_WEIGHT = {
  sealerSqFtPerLb: 40,
  flowLbPerSqFt: 0.75,
  flowGroupA207Lb: 3.11
};

// galMilli is the published mixed volume in thousandths of a US gallon.
// 1.2 qt = 0.300 gal. 1.3 qt = 0.325 gal. Liter labels are kept as published and are not used as conversions.
const WEST_KITS = {
  "205-206": [
    pack("A", "205-A or 206-A", "105-A 1 qt (.94 L) 2.40 lb", "205-A or 206-A .43 pt (.20 L) .47 lb", "1.2 qt (1.15 L) 2.87 lb", "1.2 qt", "2.87 lb", 300, 2870, [90, 105], [120, 135], [8.5, 10], [11, 12.5], "90-105 ft² (8.5-10 m²)", "120-135 ft² (11-12.5 m²)"),
    pack("B", "205-B or 206-B", "105-B .98 gal (3.74 L) 9.50 lb", "205-B or 206-B .86 qt (.81 L) 1.86 lb", "1.2 gal (4.55 L) 11.36 lb", "1.2 gal", "11.36 lb", 1200, 11360, [350, 405], [462, 520], [32, 37], [43, 48], "350-405 ft² (32-37 m²)", "462-520 ft² (43-48 m²)"),
    pack("C", "205-C or 206-C", "105-C 4.35 gal (16.46 L) 41.82 lb", "205-C or 206-C .94 gal (3.58 L) 8.20 lb", "5.29 gal (20 L) 50.02 lb", "5.29 gal", "50.02 lb", 5290, 50020, [1530, 1785], [2040, 2300], [142, 165], [190, 213], "1,530-1,785 ft² (142-165 m²)", "2,040-2,300 ft² (190-213 m²)")
  ],
  "207-209": [
    pack("A", "207-A or 209-A", "105-A 1 qt (.94 L) 2.40 lb", "207-A or 209-A .66 pt (.31 L) .70 lb", "1.3 qt (1.26 L) 3.1 lb", "1.3 qt", "3.1 lb", 325, 3100, [90, 105], [120, 135], [9, 10], [11, 13], "90-105 ft² (9-10 m²)", "120-135 ft² (11-13 m²)"),
    pack("B", "207-B or 209-B", "105-B .98 gal (3.74 L) 9.50 lb", "207-B or 209-B 1.32 qt (1.24 L) 2.75 lb", "1.3 gal (4.98 L) 12.25 lb", "1.3 gal", "12.25 lb", 1300, 12250, [370, 430], [490, 550], [35, 40], [45, 50], "370-430 ft² (35-40 m²)", "490-550 ft² (45-50 m²)"),
    pack("C", "207-C or 209-C", "105-C 4.35 gal (16.46 L) 41.82 lb", "207-C or 209-C 1.45 gal (5.49 L) 12.0 lb", "5.8 gal (21.9 L) 53.82 lb", "5.8 gal", "53.82 lb", 5800, 53820, [1675, 1955], [2235, 2520], [155, 180], [207, 233], "1,675-1,955 ft² (155-180 m²)", "2,235-2,520 ft² (207-233 m²)")
  ]
};

function pack(group, hardener, resin, hardenerCell, mixedCell, shortYield, shortWeight, galMilli, lbMilli, saturationFt, buildupFt, saturationM, buildupM, saturationLabel, buildupLabel) {
  return {
    group, hardener, resin, hardenerCell, mixedCell, shortYield, shortWeight, galMilli, lbMilli,
    saturationFt, buildupFt, saturationM, buildupM, saturationLabel, buildupLabel
  };
}

export function westFamilies() {
  return WEST_KITS;
}

export const SYSTEM_THREE_PRODUCTS = "SilverTip, General Purpose, Cold Cure, Clear Coat, and SB-112";

export const SYSTEM_THREE_COATING = {
  softwood: { seal: [200, 250], buildSqFt: 400, buildMils: 4 },
  hardwood: { seal: [250, 300], buildSqFt: 400, buildMils: 4 },
  vertical: { seal: [200, 250], buildSqFt: 500, buildMils: 3 }
};

export const SYSTEM_THREE_SOFTWOOD_NOTE = "Some soft wood materials will require 2 seal coats due to higher absorption.";

export const SYSTEM_THREE_GLASS = {
  "4": { label: "4 oz cloth", wet: 150, fill: 300 },
  "6": { label: "6 oz cloth", wet: 130, fill: 250 },
  "10": { label: "10 oz cloth", wet: 100, fill: 170 },
  "24": { label: "24 oz biaxial tape", wet: 32, fill: 40 }
};

const SQUARE_FEET_PER_SQUARE_METER = 1 / 0.3048 ** 2;

export function squareFeetFromSquareMeters(squareMeters) {
  return squareMeters * SQUARE_FEET_PER_SQUARE_METER;
}

export function formatQuantity(value, unit) {
  const abs = Math.abs(value);
  const digits = abs !== 0 && abs < 20 ? 3 : 2;
  const text = new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value);
  if (unit === "lb") return `${text} lb`;
  if (unit === "qt") return `${text} US qt`;
  return `${text} US gal`;
}

export function formatRange(more, less, unit) {
  const highUse = formatQuantity(more, unit);
  const lowUse = formatQuantity(less, unit);
  return highUse === lowUse ? highUse : `${highUse} – ${lowUse}`;
}

export function planPackages(requiredUnits, kits) {
  if (!Number.isSafeInteger(requiredUnits) || requiredUnits <= 0) {
    throw new Error("Enter a smaller area or fewer coats.");
  }
  const [small, medium, large] = kits;
  const maxLarge = Math.ceil(requiredUnits / large.units);
  if (maxLarge > 5000) throw new Error("Enter a smaller area or fewer coats.");

  let leastLeftover = null;
  let fewestKits = null;
  const consider = (counts) => {
    const units = counts[0] * small.units + counts[1] * medium.units + counts[2] * large.units;
    if (units < requiredUnits) return;
    const plan = { counts: [...counts], units, count: counts[0] + counts[1] + counts[2], leftover: units - requiredUnits };
    if (!leastLeftover || plan.leftover < leastLeftover.leftover || (plan.leftover === leastLeftover.leftover && plan.count < leastLeftover.count)) {
      leastLeftover = plan;
    }
    if (!fewestKits || plan.count < fewestKits.count || (plan.count === fewestKits.count && plan.leftover < fewestKits.leftover)) {
      fewestKits = plan;
    }
  };

  for (let largeCount = 0; largeCount <= maxLarge; largeCount++) {
    const afterLarge = requiredUnits - largeCount * large.units;
    const maxMedium = afterLarge > 0 ? Math.ceil(afterLarge / medium.units) : 0;
    for (let mediumCount = 0; mediumCount <= maxMedium; mediumCount++) {
      const afterMedium = afterLarge - mediumCount * medium.units;
      const smallCount = afterMedium > 0 ? Math.ceil(afterMedium / small.units) : 0;
      consider([smallCount, mediumCount, largeCount]);
    }
  }
  if (!leastLeftover) throw new Error("Enter a smaller area or fewer coats.");
  return { leastLeftover, fewestKits };
}

function assertWaste(wastePct) {
  if (!Number.isFinite(wastePct) || wastePct < 0 || wastePct > 100) {
    throw new Error("Enter a waste allowance from 0 to 100.");
  }
}

function assertArea(area) {
  if (!Number.isFinite(area) || area <= 0) throw new Error("Enter an area greater than zero.");
}

function demandGallons(area, coats, coverage, galMilli) {
  return coats * area / coverage * galMilli / 1000;
}

export function estimateWest({
  mode = "table",
  familyId = "205-206",
  areaSqFt,
  areaSqM,
  useSquareMeters = false,
  saturationCoats = 0,
  buildupCoats = 0,
  wastePct = 0
}) {
  const kits = WEST_KITS[familyId];
  if (!kits) throw new Error("Choose a hardener group from the coating-quantity table.");
  assertWaste(wastePct);
  const groupB = kits[1];
  const factor = 1 + wastePct / 100;
  const measuredSqFt = useSquareMeters ? null : areaSqFt;
  if (mode === "sealer" || mode === "flow") {
    assertArea(areaSqFt);
    const raw = mode === "sealer" ? areaSqFt / WEST_WEIGHT.sealerSqFtPerLb : areaSqFt * WEST_WEIGHT.flowLbPerSqFt;
    const planning = raw * factor;
    const required = Math.ceil(planning * 1000 - 1e-9);
    const plans = planPackages(required, kits.map((kit) => ({ units: kit.lbMilli })));
    return {
      mode,
      unit: "lb",
      unitScale: 1000,
      kits,
      rawMore: raw,
      rawLess: raw,
      planMore: planning,
      planLess: planning,
      ranged: false,
      plans,
      areaSqFt,
      rateNote: mode === "sealer"
        ? `${WEST_WEIGHT.sealerSqFtPerLb} ft² per pound of mixed epoxy, the sealer rate on the coating-quantity page.`
        : `${WEST_WEIGHT.flowLbPerSqFt} lb per ft² for a flow coat about 1/8 in thick, from the same page. The page also says a Group A 105/207 kit weighs ${WEST_WEIGHT.flowGroupA207Lb} lb; package matching below uses the mixed weights in the quantity table.`
    };
  }
  if (mode !== "table") throw new Error("Choose a coating estimate from the WEST SYSTEM page.");
  const area = useSquareMeters ? areaSqM : areaSqFt;
  assertArea(area);
  if (!saturationCoats && !buildupCoats) throw new Error("Enter at least one saturation or buildup coat.");
  const satCoverage = useSquareMeters ? groupB.saturationM : groupB.saturationFt;
  const buildCoverage = useSquareMeters ? groupB.buildupM : groupB.buildupFt;
  const rawMore = demandGallons(area, saturationCoats, satCoverage[0], groupB.galMilli) + demandGallons(area, buildupCoats, buildCoverage[0], groupB.galMilli);
  const rawLess = demandGallons(area, saturationCoats, satCoverage[1], groupB.galMilli) + demandGallons(area, buildupCoats, buildCoverage[1], groupB.galMilli);
  const planMore = rawMore * factor;
  const planLess = rawLess * factor;
  const required = Math.ceil(planMore * 1000 - 1e-9);
  const plans = planPackages(required, kits.map((kit) => ({ units: kit.galMilli })));
  const areaUnit = useSquareMeters ? "m²" : "ft²";
  return {
    mode,
    unit: "gal",
    unitScale: 1000,
    kits,
    rawMore,
    rawLess,
    planMore,
    planLess,
    ranged: formatQuantity(rawMore, "gal") !== formatQuantity(rawLess, "gal"),
    plans,
    areaSqFt: measuredSqFt ?? areaSqFt,
    areaSqM,
    useSquareMeters,
    rateNote: `Continuous volume uses the 105-B row only: ${groupB.shortYield} mixed covers ${useSquareMeters ? groupB.saturationLabel : `${groupB.saturationFt[0]}-${groupB.saturationFt[1]} ft²`} as a saturation coat and ${useSquareMeters ? groupB.buildupLabel : `${groupB.buildupFt[0]}-${groupB.buildupFt[1]} ft²`} as a buildup coat. Group A and Group C keep their own published ranges; those ranges are rounded and do not scale to Group B by one exact factor.`,
    coverageChecks: coverageChecks({ kits, area, areaUnit, saturationCoats, buildupCoats })
  };
}

function coverageChecks({ kits, area, areaUnit, saturationCoats, buildupCoats }) {
  const singleSaturation = saturationCoats === 1 && buildupCoats === 0;
  const singleBuild = saturationCoats === 0 && buildupCoats === 1;
  if (!singleSaturation && !singleBuild) {
    return [`The quantity table lists coverage for one coat of each type. This schedule has ${saturationCoats} saturation coat${saturationCoats === 1 ? "" : "s"} and ${buildupCoats} buildup coat${buildupCoats === 1 ? "" : "s"}, so the planning volume multiplies the 105-B row.`];
  }
  const kind = singleSaturation ? "saturation" : "buildup";
  return kits.map((kit) => {
    const range = kind === "saturation"
      ? (areaUnit === "m²" ? kit.saturationM : kit.saturationFt)
      : (areaUnit === "m²" ? kit.buildupM : kit.buildupFt);
    const position = area < range[0] ? "below" : area > range[1] ? "above" : "inside";
    return `One Group ${kit.group} package lists ${range[0]}-${range[1]} ${areaUnit} for one ${kind} coat. ${formatArea(area)} ${areaUnit} is ${position} that published range.`;
  });
}

function formatArea(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}

export function describePackages(plan, kits, unit) {
  const bits = plan.counts.map((count, index) => count
    ? `${new Intl.NumberFormat("en-US").format(count)} × Group ${kits[index].group} (${unit === "lb" ? kits[index].shortWeight : kits[index].shortYield} mixed)`
    : "").filter(Boolean);
  const yieldQty = unit === "lb" ? plan.units / 1000 : plan.units / 1000;
  return { label: bits.join(" + "), yieldText: formatQuantity(yieldQty, unit) };
}

export function estimateSystemThree({
  areaSqFt,
  surface = "softwood",
  sealCoats = 0,
  buildCoats = 0,
  cloth = "none",
  wetCoats = 0,
  fillCoats = 0,
  wastePct = 0
}) {
  const coating = SYSTEM_THREE_COATING[surface];
  if (!coating) throw new Error("Choose softwood, hardwood, or a vertical surface.");
  assertArea(areaSqFt);
  assertWaste(wastePct);
  const glass = cloth && cloth !== "none" ? SYSTEM_THREE_GLASS[cloth] : null;
  if (cloth && cloth !== "none" && !glass) throw new Error("Choose a cloth weight from the fiberglass table.");
  const steps = [];
  if (sealCoats) {
    steps.push(step("Seal coat", `${coating.seal[0]}-${coating.seal[1]} ft²/gal`, sealCoats * areaSqFt / coating.seal[0], sealCoats * areaSqFt / coating.seal[1]));
  }
  if (buildCoats) {
    const gallons = buildCoats * areaSqFt / coating.buildSqFt;
    steps.push(step(`Build coat (${coating.buildMils} mils)`, `${coating.buildSqFt} ft²/gal`, gallons, gallons));
  }
  if (glass && wetCoats) {
    const gallons = wetCoats * areaSqFt / glass.wet;
    steps.push(step(`${glass.label} wet-out`, `${glass.wet} ft²/gal`, gallons, gallons));
  }
  if (glass && fillCoats) {
    const gallons = fillCoats * areaSqFt / glass.fill;
    steps.push(step(`${glass.label} fill coat`, `${glass.fill} ft²/gal`, gallons, gallons));
  }
  if (!steps.length) throw new Error("Enter at least one seal, build, wet-out, or fill coat.");
  const rawMore = steps.reduce((sum, item) => sum + item.more, 0);
  const rawLess = steps.reduce((sum, item) => sum + item.less, 0);
  const factor = 1 + wastePct / 100;
  return {
    steps,
    rawMore,
    rawLess,
    planMore: rawMore * factor,
    planLess: rawLess * factor,
    ranged: formatQuantity(rawMore, "gal") !== formatQuantity(rawLess, "gal"),
    softwoodSeal: surface === "softwood" && sealCoats > 0,
    products: SYSTEM_THREE_PRODUCTS
  };
}

function step(name, rate, more, less) {
  return { name, rate, more, less };
}
