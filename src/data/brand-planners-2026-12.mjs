import { FLOOR_COST_RATES, FLOOR_CONDITION, FLOOR_GRINDER_RENTAL, FLOOR_PRO_MINIMUM, floorCostRange } from "../assets/floor-cost-rates.js";
import { POUR_PRODUCTS } from "../assets/pour-products.js";
import { TOTALBOAT_TABLETOP_KITS } from "../assets/totalboat-tabletop-kits.js";
import {
  SYSTEM_THREE_COATING,
  SYSTEM_THREE_GLASS,
  SYSTEM_THREE_PRODUCTS,
  SYSTEM_THREE_RETRIEVED_LABEL,
  SYSTEM_THREE_SOFTWOOD_NOTE,
  SYSTEM_THREE_SOURCES,
  WEST_SOURCE,
  WEST_WEIGHT,
  describePackages,
  estimateSystemThree,
  estimateWest,
  formatQuantity,
  formatRange,
  westFamilies
} from "../assets/brand-coverage.js";

const retrieved = WEST_SOURCE.retrievedLabel;
const usd = (value) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  maximumFractionDigits: 2
}).format(value);
const rate = (key) => `${usd(FLOOR_COST_RATES[key].low)}–${usd(FLOOR_COST_RATES[key].high)}`;
const span = (low, high) => `${usd(low)}–${usd(high)}`;

const westSample = estimateWest({
  mode: "table", familyId: "205-206", areaSqFt: 100, saturationCoats: 1, buildupCoats: 0, wastePct: 0
});
const westKits = westFamilies()["205-206"];
const westLeast = describePackages(westSample.plans.leastLeftover, westKits, "gal");
const westFewest = describePackages(westSample.plans.fewestKits, westKits, "gal");
const westRows = ["A", "B", "C"].flatMap((group) => ["205-206", "207-209"].map((family) => westFamilies()[family].find((kit) => kit.group === group)));

const systemSample = estimateSystemThree({
  areaSqFt: 100, surface: "softwood", sealCoats: 1, buildCoats: 0, cloth: "none", wastePct: 0
});

const floorSources = [
  { label: "HomeGuide: Epoxy Flooring Cost", url: "https://homeguide.com/costs/epoxy-flooring-cost", note: "2026, as cited on this site October 3, 2026" },
  { label: "HomeGuide: Garage Floor Coating Cost", url: "https://homeguide.com/costs/garage-floor-coating-cost", note: "2026, as cited on this site October 3, 2026" },
  { label: "Angi: Epoxy Flooring Cost", url: "https://www.angi.com/articles/epoxy-flooring-costs-advantages-and-installation.htm", note: "updated Aug 3, 2026, as cited on this site October 3, 2026" },
  { label: "This Old House: Epoxy Floor Cost", url: "https://www.thisoldhouse.com/flooring/epoxy-floor-cost", note: "updated Mar 13, 2026, as cited on this site October 3, 2026" },
  { label: "Bob Vila: Epoxy Garage Floor Cost", url: "https://www.bobvila.com/articles/epoxy-garage-floor-cost/", note: "updated Apr 26, 2024, as cited on this site October 3, 2026" },
  { label: "Bob Vila: Polyaspartic Floor Coating Cost", url: "https://www.bobvila.com/articles/polyaspartic-floor-coating-cost/", note: "updated Jan 31, 2024, as cited on this site October 3, 2026" },
  { label: "Homewyse: Cost to Epoxy Coat Garage Floor", url: "https://www.homewyse.com/services/cost_to_epoxy_coat_garage_floor.html", note: "September 2026, as cited on this site October 3, 2026" },
  { label: "ArmorGarage: Epoxy Flooring Cost per Sq Ft", url: "https://armorgarage.com/blog/epoxy-flooring-cost-per-square-foot/", note: "kit seller, Sep 22, 2026, as cited on this site October 3, 2026" }
];

const totalBoatTableTop = "https://support.totalboat.com/hc/en-us/articles/42950167264923-TotalBoat-TableTop-Epoxy-Instruction-Sheet-and-TDS";
const priorBrandCheck = "November 17, 2026";
const priorPourCheck = "November 21, 2026";

export const westSystemKitCalculator = {
  slug: "west-system-105-kit-calculator",
  title: "WEST SYSTEM 105 Epoxy Kit Calculator",
  h1: "WEST SYSTEM 105 Coverage and Kit Planner",
  description: "Turn a coating area into WEST SYSTEM 105 Group A, B, and C kits from the published coating-quantity table. Raw quantity stays separate from your waste allowance.",
  intro: "Estimate mixed 105 resin and hardener from WEST SYSTEM's coating-quantity table, then see which Group A, B, and C packages cover that quantity. An independent cross-check. The technical data sheet and the instructions in the package win.",
  primaryKeyword: "west system 105 epoxy calculator",
  calculatorType: "west-kits",
  formDefaults: { surfaceArea: "100" },
  taskLinks: [
    { label: "WEST SYSTEM coating-quantity table", href: WEST_SOURCE.url },
    { label: "Methodology", href: "/methodology/" },
    { label: "Planning data sheet", href: "/epoxy-planning-data/" }
  ],
  ui: { calculatorHeading: "Enter the coating schedule", currentRecommendation: "Quantity to plan for" },
  resultEyebrow: "Planning quantity",
  statLabels: { raw: "Raw quantity, before your waste allowance" },
  note: "The technical data sheet and WEST SYSTEM's instructions win over this planner. The waste field is your allowance, not a number from the coating-quantity table.",
  calculationTable: {
    title: "Group-size packages for the planning quantity",
    headers: ["Purchase goal", "Packages", "Published mixed yield", "Compared with the planning quantity"]
  },
  answerHeading: "How much WEST SYSTEM 105 do you need?",
  answer: `For one saturation coat on 100 ft² with 205 or 206 hardener, the 105-B row implies ${formatRange(westSample.rawMore, westSample.rawLess, "gal")} of mixed epoxy before waste. This planner treats ${formatQuantity(westSample.planMore, "gal")} as the planning quantity until you add a waste allowance. ${westLeast.label} yields ${westLeast.yieldText}. ${westFewest.label} yields ${westFewest.yieldText}.`,
  sections: [
    {
      title: "Published coating-quantity table",
      body: `Retrieved ${retrieved} from WEST SYSTEM's coating-quantity page. Mixed quantity is resin plus hardener. Saturation coats are for porous surfaces. Buildup coats are for non-porous surfaces. Quart and liter labels are printed as published; this planner does not treat them as exact conversions of each other.`,
      table: {
        headers: ["Resin", "Hardener", "Mixed quantity", "Saturation coat", "Buildup coats"],
        rows: westRows.map((kit) => [kit.resin, kit.hardenerCell, kit.mixedCell, kit.saturationLabel, kit.buildupLabel]),
        note: "Group A, B, and C are the package sizes on that page. Coverage ranges are rounded there, so a Group A range does not scale to the Group B range by one exact factor."
      },
      links: [{ label: "WEST SYSTEM: Coating Quantity", url: WEST_SOURCE.url, note: `retrieved ${retrieved}` }]
    },
    {
      title: "How the planning quantity is calculated",
      body: "Raw mixed volume uses only the 105-B row: area × coats ÷ the published 105-B coverage × the published 105-B mixed quantity. The low coverage number produces more epoxy; the high coverage number produces less. Your waste allowance multiplies that raw quantity and is shown apart from it. Packages are then whole Group A, B, and C kits whose published mixed yields add up to at least the larger planning quantity.",
      points: [
        "A single saturation or buildup coat is also checked against each group's published range, without scaling.",
        "More than one coat multiplies the 105-B row. The table itself lists one coat of each type.",
        "Sealer estimates use 40 ft² per pound of mixed material. Flow-coat estimates use 0.75 lb per ft² for a coat about 1/8 in thick.",
        `The same page says a Group A 105/207 kit weighs ${WEST_WEIGHT.flowGroupA207Lb} lb in the flow-coat example. Package matching uses the mixed weights in the table, including 3.1 lb for that Group A kit.`
      ]
    },
    {
      title: "What this does not decide",
      body: "The coating-quantity page tells you to use the hardener label for the volume mix ratio, and it warns that a large batch has a shorter pot life and can exotherm. This planner does not choose a hardener, a pump speed, or a recoat time. For a river channel or a thick cast, use the [deep pour calculator](deep-pour-epoxy-calculator) with the limits for that resin.",
      links: [
        { label: "How this site calculates", url: "/methodology/" },
        { label: "Dated planning data", url: "/epoxy-planning-data/" }
      ]
    }
  ],
  faq: [
    {
      q: "Does WEST SYSTEM publish one square-foot-per-gallon rate?",
      a: "The coating-quantity page publishes coverage by package, as a range, plus a sealer rate of 40 ft² per pound and a flow-coat rate of 0.75 lb per ft². This planner's continuous volume uses the 105-B row so the arithmetic stays tied to one published mixed quantity and one published coverage range."
    },
    {
      q: "Which number should I buy against?",
      a: "Buy against the planning quantity, which is the low end of the published coverage range after your own waste allowance, then round up to whole packages. If a single package's published range already contains your area, read that row as well. The instructions for the resin and hardener you are holding win if the two views differ."
    }
  ],
  related: ["system-three-epoxy-kit-calculator", "epoxy-resin-calculators-by-brand", "epoxy-coverage-calculator", "table-top-epoxy-calculator", "epoxy-planning-data", "methodology"],
  nextStepLinks: [
    { label: "System Three planner", slug: "system-three-epoxy-kit-calculator" },
    { label: "See the source sheet", slug: "epoxy-planning-data" }
  ],
  lastmod: "2026-12-03",
  reviewedOn: "2026-12-03"
};

export const systemThreeKitCalculator = {
  slug: "system-three-epoxy-kit-calculator",
  title: "System Three Epoxy Coverage and Kit Calculator",
  h1: "System Three Coverage and Kit Planner",
  description: "Estimate System Three seal, build, and fiberglass coats in mixed gallons from the published usage chart. Raw gallons stay separate from your waste allowance.",
  intro: "Plan SilverTip, General Purpose, Cold Cure, Clear Coat, or SB-112 from System Three's seal, build, and fiberglass coverage chart. An independent cross-check of that chart, not a replacement for the technical data sheet.",
  primaryKeyword: "system three epoxy calculator",
  calculatorType: "system-three-kits",
  formDefaults: { surfaceArea: "100" },
  taskLinks: [
    { label: "System Three usage chart", href: SYSTEM_THREE_SOURCES[0].url },
    { label: "Methodology", href: "/methodology/" },
    { label: "Planning data sheet", href: "/epoxy-planning-data/" }
  ],
  ui: { calculatorHeading: "Enter the coating schedule", currentRecommendation: "Mixed gallons to plan for" },
  resultEyebrow: "Planning quantity",
  statLabels: { raw: "Raw quantity, before your waste allowance" },
  note: "The technical data sheet and System Three's instructions win over this planner. The waste field is your allowance, not a number from the usage chart.",
  calculationTable: {
    title: "Coverage schedule",
    headers: ["Step", "Published rate", "Raw mixed volume", "After your waste allowance"]
  },
  answerHeading: "How much System Three epoxy do you need?",
  answer: `One softwood seal coat on 100 ft² is ${formatRange(systemSample.rawMore, systemSample.rawLess, "gal")} of mixed epoxy before waste, using the chart's 200-250 ft² per gallon. The planning quantity uses ${formatQuantity(systemSample.planMore, "gal")} until you enter a waste allowance. The chart publishes mixed gallons, not retail kit SKUs.`,
  sections: [
    {
      title: "Published seal and build coverage",
      body: `Mixed resin and hardener, in square feet per gallon, for ${SYSTEM_THREE_PRODUCTS}. Retrieved ${SYSTEM_THREE_RETRIEVED_LABEL}. The same chart is on the System Three support article and in the Epoxy Files appendix.`,
      table: {
        headers: ["Surface", "Seal coat", "Build coats"],
        rows: [
          ["Softwood", "200-250", "400/4 mils"],
          ["Hardwood", "250-300", "400/4 mils"],
          ["Vertical surface", "200-250", "500/3 mils"]
        ],
        note: `${SYSTEM_THREE_SOFTWOOD_NOTE} Build-coat cells are the chart's own notation: square feet per gallon, then the mil thickness.`
      },
      links: SYSTEM_THREE_SOURCES.map((source) => ({ ...source, note: `retrieved ${SYSTEM_THREE_RETRIEVED_LABEL}` }))
    },
    {
      title: "Published fiberglass coverage",
      body: "The fiberglass rows use the same products and the same unit, square feet per mixed gallon. Wet-out and fill coats are separate rates.",
      table: {
        headers: ["Cloth", "Wet-out", "Fill coats"],
        rows: Object.values(SYSTEM_THREE_GLASS).map((cloth) => [cloth.label, String(cloth.wet), String(cloth.fill)]),
        note: "Square feet per gallon of mixed resin and hardener."
      }
    },
    {
      title: "How to turn the chart into a purchase",
      body: "Raw gallons are area × coats ÷ the published rate. Where the chart gives a range, both ends are kept. Your waste allowance multiplies the raw gallons and is not folded into the chart. The chart does not list bottle or kit sizes, so divide the planning gallons by the mixed yield on the container you buy.",
      points: [
        "A metric area is converted with 1 ft = 0.3048 m before the square-foot rates are applied. That conversion is this site's, not a second System Three table.",
        "One US gallon is shown as 4 US quarts only as a unit conversion.",
        "Adhesive, fillet, and fairing rows on the same chart are different products and are not part of this planner."
      ],
      links: [
        { label: "How this site calculates", url: "/methodology/" },
        { label: "Dated planning data", url: "/epoxy-planning-data/" }
      ]
    }
  ],
  faq: [
    {
      q: "Why doesn't this page recommend a System Three kit size?",
      a: "The usage article publishes square feet per mixed gallon. It does not publish the retail kit sizes. Using a kit size that is not in that chart would be a guess. Read the mixed yield on the kit and on its technical data sheet."
    },
    {
      q: "Does the 400/4 mils cell mean 400 square feet at 4 mils?",
      a: "Yes. The chart headers say mixed coverage in square feet per gallon, and the build-coat cells are written as coverage, then mil thickness. This planner uses 400 ft² per gallon for a 4 mil build coat and 500 ft² per gallon for a 3 mil vertical build coat."
    }
  ],
  related: ["west-system-105-kit-calculator", "epoxy-resin-calculators-by-brand", "epoxy-coverage-calculator", "epoxy-planning-data", "methodology"],
  nextStepLinks: [
    { label: "WEST SYSTEM 105 planner", slug: "west-system-105-kit-calculator" },
    { label: "See the source sheet", slug: "epoxy-planning-data" }
  ],
  lastmod: "2026-12-03",
  reviewedOn: "2026-12-03"
};

const twoCar = floorCostRange(400, "pro-epoxy", "good", false);

export const epoxyPlanningData = {
  slug: "epoxy-planning-data",
  title: "Epoxy Planning Data: Floor Costs, Kit Yields, and Coverage",
  h1: "Epoxy Planning Data",
  description: "Dated source sheet for the U.S. epoxy floor cost ranges and the manufacturer kit yields, coverage rates, and pour limits used on Epoxy Planner.",
  intro: "Figures on this page are copied from the sources named here, with the date each one was recorded. It is a reference sheet for citation. It is not a quote, and it does not replace a technical data sheet.",
  primaryKeyword: "epoxy floor cost data",
  answer: "Cite the floor-cost block as Epoxy Planner's October 3, 2026 compilation of HomeGuide, Angi, This Old House, and Bob Vila. Cite WEST SYSTEM and System Three figures as retrieved December 3, 2026 (Asia/Shanghai). Cite TotalBoat and EcoPoxy figures as already published on this site on November 17 and November 21, 2026. The manufacturer's current instructions win over every number here.",
  takeaways: [
    "Floor prices are the ranges already used on this site, compiled October 3, 2026. This page does not add a newer cost survey.",
    "WEST SYSTEM package yields and System Three coverage were retrieved December 3, 2026 (Asia/Shanghai).",
    "TotalBoat and EcoPoxy yields and pour limits are the figures already used on this site, with the check dates already printed there.",
    "The technical data sheet and the manufacturer's instructions win over this page and over the planners that link to it."
  ],
  allowAds: false,
  generalFaq: [],
  sections: [
    {
      title: "How to cite this page",
      body: "Epoxy Project Planner, “Epoxy Planning Data,” https://epoxyplanner.com/epoxy-planning-data/. Name the block you are using and its date. Floor costs: compiled on this site October 3, 2026. WEST SYSTEM and System Three: retrieved December 3, 2026 (Asia/Shanghai). TotalBoat and EcoPoxy: recorded on this site November 17, 2026, with pour limits recorded November 21, 2026.",
      links: [{ label: "Methodology for the calculators that use these figures", url: "/methodology/" }]
    },
    {
      title: "U.S. epoxy floor cost ranges compiled October 3, 2026",
      body: "These are the per-square-foot ranges already used by the garage floor cost calculator. Where the cost guides disagree, the calculator uses the overlap of the guides named in the source note rather than the widest number. Seller pages are used only for kit list prices and grinder rental. No new cost figures were added for this page.",
      table: {
        headers: ["Item used on this site", "Range used", "How the October 3, 2026 compilation describes it"],
        rows: [
          ["Professional epoxy, solid color or flake", `${rate("pro-epoxy")} per ft²`, "HomeGuide 2026. Angi 2026 published $2–$12. This Old House 2026 published $3–$12. The calculator uses $4–$10."],
          ["Professional metallic epoxy", `${rate("pro-metallic")} per ft²`, "This Old House 2026 and Bob Vila 2024."],
          ["Professional polyaspartic or polyurea with flake", `${rate("pro-poly")} per ft²`, "HomeGuide 2026. Bob Vila 2024 published $4–$9. The calculator uses $5–$12."],
          ["DIY basic water-based kit", `${rate("diy-basic")} per ft²`, "HomeGuide kit totals converted per square foot on this site. ArmorGarage published $0.50–$1.00."],
          ["DIY 100% solids kit with flake", `${rate("diy-solids")} per ft²`, "ArmorGarage kit list prices, as recorded in the October 3, 2026 compilation."],
          ["Crack and chip patching", span(FLOOR_CONDITION.cracks.flat[0], FLOOR_CONDITION.cracks.flat[1]) + " per job", "Angi 2026 and This Old House 2026."],
          ["Vapor barrier for a damp slab", `${usd(FLOOR_CONDITION.moisture.perSqFt[0])} per ft²`, "Installer quoted by Bob Vila (2024)."],
          ["Resurfacing a badly damaged slab", `${usd(FLOOR_CONDITION.resurface.perSqFt[0])}–${usd(FLOOR_CONDITION.resurface.perSqFt[1])} per ft²`, "HomeGuide 2026."],
          ["Floor grinder rental, DIY, old coating or sealer", span(FLOOR_GRINDER_RENTAL[0], FLOOR_GRINDER_RENTAL[1]) + " per day", "ArmorGarage, as recorded in the October 3, 2026 compilation."],
          ["Contractor minimum", span(FLOOR_PRO_MINIMUM[0], FLOOR_PRO_MINIMUM[1]) + " per job", "Bob Vila 2024."]
        ],
        note: `A 400 ft² floor in good condition, professional epoxy, is ${usd(twoCar.low)}–${usd(twoCar.high)} before add-ons. That total is the per-square-foot range times 400, calculated on this site. Labor is roughly 33% to 60% of a professional job (Angi, 2026). HomeGuide (2026) rates epoxy floors at 3 to 20 years and polyurea or polyaspartic coatings at 10 to 20+ years.`
      },
      links: floorSources,
      cards: [
        { title: "Run the floor cost calculator", text: "The calculator applies these ranges to a floor size and slab condition.", slug: "garage-floor-epoxy-calculator" }
      ]
    },
    {
      title: "WEST SYSTEM 105 package yields and coverage",
      body: `Retrieved ${retrieved} from the coating-quantity page. The [WEST SYSTEM 105 planner](west-system-105-kit-calculator) uses the 105-B row for a continuous volume and the package yields below for whole kits. Sealer coverage on that page is ${WEST_WEIGHT.sealerSqFtPerLb} ft² per pound of mixed material. A flow coat about 1/8 in thick is ${WEST_WEIGHT.flowLbPerSqFt} lb per ft². The page's flow-coat example says a Group A 105/207 kit weighs ${WEST_WEIGHT.flowGroupA207Lb} lb.`,
      table: {
        headers: ["Package", "Mixed quantity as published", "Saturation coat", "Buildup coats"],
        rows: westRows.map((kit) => [`105 ${kit.group} + ${kit.hardener}`, kit.mixedCell, kit.saturationLabel, kit.buildupLabel])
      },
      links: [{ label: "WEST SYSTEM: Coating Quantity", url: WEST_SOURCE.url, note: `retrieved ${retrieved}` }]
    },
    {
      title: "System Three seal, build, and fiberglass coverage",
      body: `Retrieved ${SYSTEM_THREE_RETRIEVED_LABEL}. Mixed coverage is in square feet per gallon for ${SYSTEM_THREE_PRODUCTS}. ${SYSTEM_THREE_SOFTWOOD_NOTE} The support article does not publish retail kit sizes. The [System Three planner](system-three-epoxy-kit-calculator) stops at mixed gallons for that reason.`,
      table: {
        headers: ["Use", "Published coverage"],
        rows: [
          ["Softwood seal", `${SYSTEM_THREE_COATING.softwood.seal[0]}-${SYSTEM_THREE_COATING.softwood.seal[1]} ft²/gal`],
          ["Hardwood seal", `${SYSTEM_THREE_COATING.hardwood.seal[0]}-${SYSTEM_THREE_COATING.hardwood.seal[1]} ft²/gal`],
          ["Vertical seal", `${SYSTEM_THREE_COATING.vertical.seal[0]}-${SYSTEM_THREE_COATING.vertical.seal[1]} ft²/gal`],
          ["Softwood or hardwood build", `${SYSTEM_THREE_COATING.hardwood.buildSqFt}/${SYSTEM_THREE_COATING.hardwood.buildMils} mils`],
          ["Vertical build", `${SYSTEM_THREE_COATING.vertical.buildSqFt}/${SYSTEM_THREE_COATING.vertical.buildMils} mils`],
          ...Object.values(SYSTEM_THREE_GLASS).flatMap((cloth) => [
            [`${cloth.label} wet-out`, `${cloth.wet} ft²/gal`],
            [`${cloth.label} fill coat`, `${cloth.fill} ft²/gal`]
          ])
        ]
      },
      links: SYSTEM_THREE_SOURCES.map((source) => ({ ...source, note: `retrieved ${SYSTEM_THREE_RETRIEVED_LABEL}` }))
    },
    {
      title: "TotalBoat and EcoPoxy yields already used on this site",
      body: `These are the kit yields and pour limits already printed on the brand and pour-depth pages. The brand page records a manufacturer check on ${priorBrandCheck}. The pour-depth guide records a check on ${priorPourCheck}. This sheet repeats those figures so they can be cited in one place. It is not a new reading of the technical sheets.`,
      table: {
        headers: ["Product", "Published kits used on this site", "Application limit already used on this site"],
        rows: [
          ["TotalBoat TableTop", TOTALBOAT_TABLETOP_KITS.map((kit) => kit.label).join(", ") + " mixed", "Surface coats. Ratio used on this site: 1:1 by volume. Confirm film thickness on the technical sheet."],
          [POUR_PRODUCTS.fathom.label, POUR_PRODUCTS.fathom.sizes.map((size) => `${size} US gal`).join(", ") + " mixed", "Up to 2 in per lift for a river or slab. Up to 3 in for a small casting of up to 1 US gal. Application range used on this site: 60–80°F. Ratio used on this site: 2:1."],
          [POUR_PRODUCTS.flowcast.label, POUR_PRODUCTS.flowcast.sizes.map((size) => `${size} L`).join(", ") + " mixed", "13–38 mm per lift, up to 30 L per lift without added cooling. Temperature used on this site: 20–25°C for the resin, mold, and workspace. Ratio used on this site: 2:1."]
        ],
        note: `Recorded on this site ${priorBrandCheck} for kit yields and ratios, and ${priorPourCheck} for the pour limits. Confirm the current sheet before you buy.`
      },
      links: [
        { label: "TotalBoat TableTop instructions and technical data", url: totalBoatTableTop, note: `cited on this site ${priorBrandCheck}` },
        { label: "TotalBoat Fathom instruction sheet and technical data", url: POUR_PRODUCTS.fathom.source, note: `cited on this site ${priorPourCheck}` },
        { label: "EcoPoxy FlowCast specifications and technical data", url: POUR_PRODUCTS.flowcast.source, note: `cited on this site ${priorPourCheck}` }
      ],
      cards: [
        { title: "Compare the products already on this site", text: "Kit yields, ratios, and the river-volume example live on the brand page.", slug: "epoxy-resin-calculators-by-brand" }
      ]
    },
    {
      title: "What outranks this page",
      body: "The technical data sheet, the instructions shipped with the product, and the manufacturer's current coverage or cost guidance win over this compilation. Floor ranges are national planning bands, not a bid. Coverage ranges are purchase estimates, not permission to pour a given thickness.",
      points: [
        "If a current manufacturer page disagrees with a figure here, use the manufacturer page.",
        "If a contractor's itemized quote disagrees with the floor band, the quote is the price for that job.",
        "Report a mismatch, with the page URL and the source you checked, through Contact."
      ]
    }
  ],
  faq: [
    {
      q: "Can I cite the floor prices as HomeGuide's or Angi's number?",
      a: "Cite them as this site's October 3, 2026 compilation, and name the guide in the source column. The $4–$10 professional epoxy band is the overlap this site uses. Angi 2026 published $2–$12, and This Old House 2026 published $3–$12."
    },
    {
      q: "Are the WEST SYSTEM quart and liter labels exact conversions?",
      a: "No. The coating-quantity page prints both, and they are not exact conversions of each other. This site keeps both labels and calculates package volume from the US quart or gallon figure."
    }
  ],
  related: ["garage-floor-epoxy-calculator", "west-system-105-kit-calculator", "system-three-epoxy-kit-calculator", "epoxy-resin-calculators-by-brand", "methodology"],
  lastmod: "2026-12-03",
  publishedOn: "2026-12-03",
  reviewedOn: "2026-12-03"
};

export const embedCalculatorGuide = {
  slug: "embed-epoxy-calculator",
  title: "Embed the Epoxy Garage Floor Cost Calculator",
  h1: "Embed the Garage Floor Cost Calculator",
  description: "Copy a free epoxy garage floor cost widget. The embed links to the calculator and the methodology page, and it states that manufacturer instructions win.",
  intro: "Place the garage floor cost calculator on your own page. The frame includes an attribution link to that calculator, a link to the methodology, and a short line that the manufacturer's instructions win.",
  primaryKeyword: "embed epoxy calculator",
  embedWidget: "garage-floor-epoxy-calculator",
  answer: "Use the snippet on this page. Leave the calculator link, the methodology link, and the manufacturer-instructions line in place. Those links are inside the frame, so they remain when the widget is shown on another site.",
  takeaways: [
    "The widget is the garage floor cost calculator: floor size, coating system, and slab condition.",
    "Attribution points at the garage floor cost calculator, not only the Epoxy Planner homepage.",
    "The methodology link and the manufacturer-instructions line ship inside the frame.",
    "The result is a planning range. It is not a quote, and the product instructions win."
  ],
  allowAds: false,
  generalFaq: [],
  sections: [
    {
      title: "Allowed use",
      points: [
        "You may paste the widget on a public web page, including a contractor, flooring, or home-improvement page.",
        "Keep the attribution link, the methodology link, and the line that manufacturer instructions win. Do not crop them out of the frame or out of the snippet.",
        "Present the result as Epoxy Planner's planning range. Do not present the widget as your own calculator or as a formal quote.",
        "The widget does not carry ads. The price bands update when this site updates the October 3, 2026 compilation.",
        "You may not sell the widget, scrape it into another tool, or imply that Epoxy Planner wrote a bid for a specific job."
      ]
    },
    {
      title: "Why this calculator is the widget",
      body: "The embed uses the garage floor cost calculator because its inputs are one floor size, a coating system, and the slab condition. The full calculator, the source list, and the dated compilation stay on the garage floor cost page. River-table volume, with segment widths and pour limits, stays on the river table calculator.",
      cards: [
        { title: "Open the full calculator", text: "Sources, garage sizes, and the cost breakdown live on the calculator page.", slug: "garage-floor-epoxy-calculator" },
        { title: "Read the methodology", text: "See how floor area, coating rate, repairs, and the contractor minimum are applied.", slug: "methodology" },
        { title: "Cite the price ranges", text: "The dated compilation lists HomeGuide, Angi, This Old House, and Bob Vila.", slug: "epoxy-planning-data" }
      ]
    }
  ],
  faq: [
    {
      q: "Does the attribution survive on my site?",
      a: "Yes. The frame itself links to the garage floor cost calculator and to the methodology page. The snippet under the frame repeats those links. Removing the paragraph under the frame does not remove the links inside it."
    },
    {
      q: "Can I embed the river table calculator the same way?",
      a: "Use the river table page for that estimate. This embed is the garage floor cost widget, which is the one packaged for a single frame."
    }
  ],
  related: ["garage-floor-epoxy-calculator", "epoxy-planning-data", "methodology", "epoxy-flooring-cost-calculator"],
  lastmod: "2026-12-03",
  publishedOn: "2026-12-03",
  reviewedOn: "2026-12-03"
};
