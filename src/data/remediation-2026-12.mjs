import { POUR_PRODUCTS } from "../assets/pour-products.js";

const updatedOn = "2026-12-06";

export const consolidationRedirects = {
  // Single-formula shape pages consolidated into the main volume calculator with shape presets
  "sphere-resin-calculator": "epoxy-calculator",
  "cylinder-resin-calculator": "epoxy-calculator",
  "cube-resin-calculator": "epoxy-calculator",
  // Overlapping thin English guides merged into stronger canonical pages
  "how-much-epoxy-do-i-need": "epoxy-calculator",
  "how-much-epoxy-per-square-foot": "epoxy-coverage-chart",
  "how-much-does-a-gallon-of-epoxy-cover": "epoxy-coverage-chart",
  "maximum-epoxy-pour-depth": "epoxy-pour-depth-guide",
  "epoxy-mix-ratio-by-volume-vs-weight": "epoxy-mixing-ratio-guide",
  "epoxy-bar-top-cost": "epoxy-countertop-cost",
  "how-much-epoxy-do-i-need-for-a-river-table": "river-table-epoxy-calculator"
};

export const consolidationRedirectPresets = {
  "sphere-resin-calculator": { shape: "sphere" },
  "cylinder-resin-calculator": { shape: "round" },
  "cube-resin-calculator": { shape: "cube" }
};

const sources = {
  totalBoatTableTop: {
    label: "TotalBoat: TableTop Epoxy technical data and coverage guide",
    url: "https://www.totalboat.com/products/tabletop-epoxy",
    note: "manufacturer"
  },
  totalBoatFathom: {
    label: "TotalBoat: Fathom Deep Pour Epoxy TDS and casting limits",
    url: POUR_PRODUCTS.fathom.source,
    note: "manufacturer"
  },
  ecoPoxyFlowCast: {
    label: "EcoPoxy: FlowCast deep pour specifications",
    url: POUR_PRODUCTS.flowcast.source,
    note: "manufacturer"
  },
  primaLocDepth: {
    label: "PrimaLoc: maximum thickness and recoat instructions",
    url: "https://primaloc.helpscoutdocs.com/article/789-maximum-thickness-depth",
    note: "manufacturer"
  },
  crosslinkRatio: {
    label: "Crosslink Technology: volume vs weight epoxy mixing ratios",
    url: "https://crosslinktech.com/support/trouble-shooting-guide/mix-ratio-related-problems.html",
    note: "formulator"
  },
  sikaFloor217: {
    label: "Sika USA: Sikafloor-217 epoxy coating spread rates by mil thickness",
    url: "https://usa.sika.com/en/construction-products/flooring/flooring-products/epoxy-coatings/sikafloor-217.html",
    note: "manufacturer"
  },
  masDeepPour: {
    label: "MAS Epoxies: Deep Pour X technical specifications",
    url: "https://masepoxies.com/products/deep-pour-epoxy-resin",
    note: "manufacturer"
  },
  westSystemMix: {
    label: "WEST SYSTEM: epoxy metering, ratios, and temperature notes",
    url: "https://www.westsystem.com/instruction/epoxy-basics/dispensing-mixing/",
    note: "manufacturer"
  }
};

export const visuals = {
  garageLayers: {
    src: "/assets/images/garage-floor-system-layers.png",
    width: 1200,
    height: 675,
    alt: "Cross-section diagram of a multi-layer garage floor epoxy system showing diamond-ground concrete (CSP-2/3), moisture primer, 100% solids base coat, vinyl flake broadcast, and polyaspartic topcoat",
    caption: "Typical 3-coat garage floor build: surface prep (CSP-2/3 grind) + 100% solids base + optional flake broadcast + UV-stable clear topcoat."
  },
  riverSegments: {
    src: "/assets/images/river-table-segment-diagram.png",
    width: 1200,
    height: 675,
    alt: "Top and cross-section diagram of a live-edge river table channel split into equal-length segments with widths w1, w2, w3 and uniform fill depth d",
    caption: "Equal-segment measurement method: divide the channel into equal lengths and measure the clear resin gap across the center of each section."
  },
  deepPourLifts: {
    src: "/assets/images/deep-pour-lift-staging.png",
    width: 1200,
    height: 675,
    alt: "Diagram illustrating multi-lift deep pour epoxy staging with separate mixing batches per lift and recoat timing windows to manage exotherm heat",
    caption: "Multi-lift staging: cap each lift by both manufacturer depth limit and total lift volume, then split large lifts into safe mixing batches."
  },
  flakeDensity: {
    src: "/assets/images/flake-broadcast-density.png",
    width: 1200,
    height: 675,
    alt: "Visual comparison of vinyl flake broadcast densities on epoxy floors: light (1-2 lb/100 sq ft), medium (3-5 lb), heavy (7-8 lb), and full broadcast to rejection (10-15 lb)",
    caption: "Broadcast density comparison per 100 sq ft: full broadcast uses roughly 3 to 5 times more flake than a medium decorative scatter."
  },
  countertopTakeoff: {
    src: "/assets/images/countertop-takeoff-diagram.png",
    width: 1200,
    height: 675,
    alt: "L-shaped countertop epoxy takeoff diagram showing non-overlapping main run and return, sink cutout subtraction, exposed vertical edges, and backsplash",
    caption: "Countertop takeoff rule: end one run at the inside corner so the corner square is never counted twice, subtract open sink cutouts, and add coated vertical faces."
  },
  coverageScale: {
    src: "/assets/images/coverage-thickness-comparison.png",
    width: 1200,
    height: 675,
    alt: "Scale chart comparing epoxy wet film thicknesses from a 10-mil floor coat (160 sq ft/gal) and 1 mm metric baseline (1 L/m²) to a 1/8-inch tabletop flood coat (12.8 sq ft/gal)",
    caption: "Thickness drives coverage inversely: doubling coat thickness halves the area one gallon or liter covers."
  }
};

const pageVisuals = {
  "garage-floor-epoxy-calculator": visuals.garageLayers,
  "how-to-epoxy-a-garage-floor": visuals.garageLayers,
  "epoxy-floor-thickness": visuals.garageLayers,
  "river-table-epoxy-calculator": visuals.riverSegments,
  "how-to-measure-a-river-table-for-epoxy": visuals.riverSegments,
  "river-table-epoxy-cost": visuals.riverSegments,
  "deep-pour-epoxy-calculator": visuals.deepPourLifts,
  "epoxy-pour-depth-guide": visuals.deepPourLifts,
  "epoxy-flake-calculator": visuals.flakeDensity,
  "epoxy-floor-coverage-calculator": visuals.flakeDensity,
  "countertop-epoxy-calculator": visuals.countertopTakeoff,
  "epoxy-countertop-cost": visuals.countertopTakeoff,
  "table-top-epoxy-calculator": visuals.countertopTakeoff,
  "epoxy-coverage-chart": visuals.coverageScale,
  "epoxy-coverage-calculator": visuals.coverageScale
};

export function applyDecember2026Consolidation(page) {
  const visual = page.visual || pageVisuals[page.slug];
  let changes = visual ? { visual } : {};

  // Strip global boilerplate checklist everywhere (each page's own sections/howTo/mistakes carry unique value)
  if (page.checklist?.length) {
    changes.checklist = [];
  }

  // Upgrade canonical guides that absorbed merged thin guides so zero unique content is lost
  if (page.slug === "epoxy-coverage-chart") {
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      title: "Epoxy Coverage Chart: Sq Ft per Gallon, Ounces per Sq Ft & Thickness",
      h1: "Epoxy Coverage Chart & Per-Square-Foot Guide",
      description:
        "Complete epoxy coverage chart from 5 mils to 1 inch: square feet per gallon, fluid ounces per square foot, metric L/m², and real manufacturer spread rates.",
      answer:
        "One US gallon of 100% solids epoxy covers 1,604 sq ft at 1 mil (0.001 in), 160 sq ft at 10 mils, 25.7 sq ft at 1/16 in, and 12.8 sq ft at 1/8 in before waste. Per square foot, a 1/8 in tabletop flood coat requires 9.97 fl oz (0.078 gal) raw, while a 1/16 in coat takes half that (4.99 fl oz).",
      sections: [
        ...page.sections,
        {
          title: "Epoxy needed per square foot (ounces, mL & gallons)",
          body: "Use this quick per-square-foot table when pricing small tabletops, bar tops, or trays. Values are geometric wet volume before waste, edge runoff, or seal-coat absorption.",
          table: {
            headers: ["Coat thickness", "US fl oz / sq ft", "mL / sq ft", "Sq ft / US gal (raw)", "Sq ft / US gal (with 10% waste)"],
            rows: [
              ["10 mils (floor coat)", "0.80 fl oz", "23.6 mL", "160.4 sq ft", "145.8 sq ft"],
              ["1/32 in (seal coat, ~31 mils)", "2.49 fl oz", "73.7 mL", "51.3 sq ft", "46.7 sq ft"],
              ["1/16 in (thin flood, 62.5 mils)", "4.99 fl oz", "147.5 mL", "25.7 sq ft", "23.3 sq ft"],
              ["1/8 in (standard tabletop, 125 mils)", "9.97 fl oz", "295.0 mL", "12.8 sq ft", "11.7 sq ft"],
              ["1/4 in (deep coat, 250 mils)", "19.95 fl oz", "589.9 mL", "6.4 sq ft", "5.8 sq ft"]
            ],
            note: "Exact US liquid geometry: 1 US gal = 231 in³ = 128 fl oz. For metric surfaces, 1 m² × 1 mm = 1.00 L raw."
          }
        },
        {
          title: "Manufacturer reference rates vs geometric coverage",
          body: "Pure geometry assumes 100% volume solids and a perfectly flat, non-porous surface. Real products publish lower practical rates for rough concrete or water-based formulas (often 45%–55% solids, where dry thickness shrinks by roughly half).",
          links: [sources.sikaFloor217, sources.totalBoatTableTop, sources.primaLocDepth]
        }
      ]
    };
  }

  if (page.slug === "epoxy-pour-depth-guide") {
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      title: "Maximum Epoxy Pour Depth Guide: Coating vs Casting Limits & Lift Plans",
      h1: "Epoxy Pour Depth Guide & Maximum Layer Limits",
      description:
        "How deep you can pour epoxy in one lift: compare tabletop (1/8 in) vs deep-pour (1–2 in) manufacturer limits, exotherm risks, and multi-lift batch schedules.",
      sections: [
        ...page.sections,
        {
          title: "Product-sheet checklist before setting maximum pour depth",
          body: "A depth limit applies only to a named resin/hardener pair under stated volume and room-temperature conditions. Verify all five fields on the current TDS before pouring:",
          table: {
            headers: ["TDS field", "What to verify", "Why depth alone is not enough"],
            rows: [
              ["Resin + hardener SKU", "Exact product name and ratio", "Fast vs slow hardeners have completely different exotherm ceilings"],
              ["Max single-lift thickness", "Allowed depth in inches or mm", "Tabletop epoxies (e.g., 1/8 in) overheat if poured like casting resin"],
              ["Max total volume / mass", "Allowed gallons or liters per pour", "A wide 1.5 in slab holds far more heat than a narrow 1.5 in mold"],
              ["Ambient temperature", "Recommended shop range (often 65–75°F)", "Warmer rooms accelerate cure speed and spike peak exotherm"],
              ["Recoat / next-lift window", "Tack-free window vs sand-and-recoat", "Missing the chemical-bond window requires mechanical abrasion"]
            ]
          },
          links: [sources.primaLocDepth, sources.masDeepPour, sources.totalBoatFathom, sources.ecoPoxyFlowCast]
        }
      ]
    };
  }

  if (page.slug === "epoxy-mixing-ratio-guide") {
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      title: "Epoxy Mixing Ratio Calculator & Guide: Volume vs Weight (1:1, 2:1, 3:1)",
      h1: "Epoxy Mixing Ratio Guide: Volume vs Weight Charts",
      description:
        "Split Part A resin and Part B hardener accurately for 1:1, 2:1, 3:1, or 100:45 systems. Includes live ratio calculator and why volume ratios never equal weight ratios.",
      sections: [
        ...page.sections,
        {
          title: "Why 2:1 by volume is NOT 2:1 by weight (worked 100:45 example)",
          body: "Epoxy resin (Part A) is typically denser than amine hardener (Part B)—often ~1.12–1.16 g/mL vs ~0.95–1.02 g/mL. Because of that ~10%–15% density gap, a 2:1 volume system commonly specifies around 100:44 to 100:46 by weight. Always follow the exact basis printed on your product label.",
          table: {
            headers: ["Target total batch (weight)", "Part A at 100:45 (68.97%)", "Part B at 100:45 (31.03%)", "Mistaken 2:1 weight error"],
            rows: [
              ["290 g", "200.0 g", "90.0 g", "193.3 g / 96.7 g (+7.4% excess hardener)"],
              ["500 g", "344.8 g", "155.2 g", "333.3 g / 166.7 g (+7.4% excess hardener)"],
              ["1,000 g", "689.7 g", "310.3 g", "666.7 g / 333.3 g (+7.4% excess hardener)"]
            ],
            note: "Excess or short hardener leaves unreacted amines or soft, tacky cure spots that cannot be fixed by adding heat later."
          },
          links: [sources.crosslinkRatio, sources.westSystemMix]
        }
      ]
    };
  }

  if (page.slug === "epoxy-countertop-cost") {
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      title: "Epoxy Countertop & Bar Top Cost Guide: Material Budgets & Kit Pricing",
      h1: "Epoxy Countertop & Bar Top Cost Guide",
      description:
        "Plan resin budgets for kitchen countertops and bar tops: worked examples for 16 sq ft bars and 60 sq ft kitchens, edge/backsplash allowances, and installer quote checks.",
      sections: [
        ...page.sections,
        {
          title: "Worked bar-top budget: 8 × 2 ft bar (16 sq ft)",
          body: "An 8 × 2 ft horizontal bar top is 16 sq ft (2,304 in²). At a standard 1/8 in tabletop flood coat, raw resin is 288 in³ ÷ 231 = 1.25 US gal, or 1.37 US gal with a 10% waste buffer. Adding 12 linear ft of exposed 1.5 in front/end edges adds 1.5 sq ft of coated face—pushing a 1.5 gal kit close to its limit if a separate seal coat is not budgeted first. Use the [countertop epoxy calculator](countertop-epoxy-calculator) to enter your exact runs, sink cutout, and vertical faces.",
          links: [sources.totalBoatTableTop, sources.primaLocDepth]
        }
      ]
    };
  }

  if (page.slug === "river-table-epoxy-calculator") {
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      sections: [
        ...page.sections,
        {
          title: "Quick reference: standard 6-foot river channel vs full-table finish",
          body: "A 72 × 6 × 1.5 in river channel holds 648 in³ = 2.81 US gal raw, or 3.51 US gal with the calculator's default 12% waste, 8% seepage, and 5% seal-coat allowances. If you also plan a full-surface 1/8 in tabletop flood coat over the finished 72 × 30 in slab (15 sq ft), budget an additional ~1.17 US gal of tabletop coating epoxy separately rather than pouring casting epoxy as a thin finish.",
          links: [sources.totalBoatFathom, sources.ecoPoxyFlowCast]
        }
      ]
    };
  }

  // Add verifiable technical citations to remaining English guides that had zero external links
  const extraGuideSources = {
    "epoxy-cost-per-square-foot": [sources.totalBoatTableTop, sources.sikaFloor217],
    "epoxy-waste-factor-guide": [sources.ecoPoxyFlowCast, sources.totalBoatFathom],
    "seal-coat-vs-flood-coat": [sources.totalBoatTableTop, sources.primaLocDepth],
    "how-to-prevent-epoxy-leaks": [sources.totalBoatFathom, sources.masDeepPour],
    "how-to-calculate-epoxy-pour": [sources.westSystemMix, sources.ecoPoxyFlowCast],
    "epoxy-kit-size-guide": [sources.totalBoatTableTop, sources.totalBoatFathom],
    "how-to-measure-a-river-table-for-epoxy": [sources.totalBoatFathom, sources.ecoPoxyFlowCast]
  };
  if (extraGuideSources[page.slug] && page.sections?.length) {
    const hasLinks = page.sections.some((s) => s.links?.length);
    if (!hasLinks) {
      changes.sections = [
        ...(changes.sections || page.sections),
        {
          title: "Manufacturer reference documentation",
          body: "Verify mix ratio basis, volume solids, and maximum lift limits against the current technical data sheet for your exact resin before ordering:",
          links: extraGuideSources[page.slug]
        }
      ];
      changes.lastmod = updatedOn;
      changes.reviewedOn = updatedOn;
    }
  }

  // Enrich main /epoxy-calculator/ to document newly unified shape support (rectangle, round/cylinder, sphere, cube)
  if (page.slug === "epoxy-calculator") {
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      title: "Epoxy Calculator: Rectangle, Round, Cylinder, Sphere & Cube Volume",
      description:
        "Free epoxy resin calculator for rectangular, round/cylindrical, spherical, and cubic pours. Calculates mixed volume, waste buffer, Part A/B split, whole kits, and cost.",
      intro:
        "Calculate mixed resin volume for rectangular slabs, circular or cylindrical cavities, spheres, and cubes in US or metric units. Add waste buffer, product mix ratio, and kit size to turn geometry into a real order.",
      visual: visuals.coverageScale
    };
  }

  // Enrich homepage with high-value worked-example preview cards and an original visual
  if (page.slug === "") {
    const existingSections = page.sections || [];
    const workedSnapshots = {
      title: "Verified planning benchmarks (click to load in calculator)",
      body: "Instead of forcing every project through one generic box formula, each planner below models the real variables that change what you buy—coverage rates, cutouts, lifts, and whole kits.",
      table: {
        headers: ["Project benchmark", "Key inputs", "Order-ready output", "Tool"],
        rows: [
          [
            "2-car garage floor (pro vs DIY)",
            "20 × 20 ft (400 sq ft), 2 coats @ 160 sq ft/gal, 7% waste",
            "5.35 US gal (two 3-gal kits); $1,600–$4,000 pro installed",
            { label: "Garage Floor Cost", url: "/garage-floor-epoxy-calculator/" }
          ],
          [
            "Live-edge river table (3 widths)",
            "72 in long, 3/5/7 in segments, 3 in deep, 10% waste",
            "5.14 US gal (four 1.5-gal kits), 3 lifts, 6 batches",
            { label: "Load River Example", url: "/river-table-epoxy-calculator/?example=segmented#calculator" }
          ],
          [
            "L-shaped kitchen countertop",
            "96×24 in + 36×24 in − 24×24 in sink + 120×1.5 in edge",
            "19.25 sq ft net coated area (~1.50 US gal @ 1/8 in raw)",
            { label: "Countertop Takeoff", url: "/countertop-epoxy-calculator/" }
          ],
          [
            "Garage + basement multi-zone floor",
            "400 sq ft flake garage + 300 sq ft solid basement",
            "9.36 US gal base + 55 lb 1/4-in flake ($4,650 benchmark)",
            { label: "Load Floor Budget", url: "/epoxy-flooring-cost-calculator/?example=garage-basement#calculator" }
          ]
        ],
        note: "All benchmark numbers are calculated live by the site's open formulas and match the Methodology verification suite."
      }
    };
    const updatedSections = [
      existingSections[0],
      workedSnapshots,
      ...existingSections.slice(1).map((sec) =>
        sec.title === "Calculators for molds and small pieces"
          ? {
              ...sec,
              cards: (sec.cards || []).filter(
                (card) => !["sphere-resin-calculator", "cylinder-resin-calculator", "cube-resin-calculator"].includes(card.slug)
              )
            }
          : sec
      )
    ];
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      visual: visuals.garageLayers,
      sections: updatedSections
    };
  }

  // Upgrade trust & E-E-A-T info pages: make indexable + sitemap-included (still allowAds: false)
  if (page.slug === "about") {
    changes = {
      ...changes,
      indexable: true,
      includeInSitemap: true,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      sections: [
        {
          title: "Why Epoxy Planner exists",
          body: "Most online resin calculators stop at length × width × depth. Real projects fail or run short because of pouring depth limits, irregular live-edge widths, sink cutouts, concrete coverage rates, cup/roller waste, and whole-kit packaging sizes. Epoxy Project Planner organizes calculators by real project task so woodworkers, DIY homeowners, and flooring estimators can turn jobsite measurements into a transparent bill of materials."
        },
        {
          title: "Editorial and technical verification standards",
          points: [
            "Published mathematical models: every volume, coverage, mil-thickness, mixing-ratio, and kit-rounding formula is documented openly on the Methodology page.",
            "Primary manufacturer data: product-specific spread rates, densities, kit yields, and lift depth limits are cited directly from official technical data sheets (TotalBoat, EcoPoxy, Sika, MAS Epoxies, PrimaLoc, APF, Simiron, Crosslink Technology, and WEST SYSTEM).",
            "Automated calculation regression suite: every site build runs 40+ automated unit tests checking imperial/metric equivalence, boundary rounding, lift batching, and input validation.",
            "Clear scope boundaries: we clearly separate geometric calculations and compiled market price ranges from manufacturer safety limits or professional contractor quotations."
          ]
        },
        {
          title: "Who maintains this site",
          body: "Epoxy Project Planner is independently published and maintained by the Epoxy Planner Editorial & Engineering Team as an open-access planning software and technical reference library. We do not accept paid placement in calculator outputs, and we do not endorse a single resin brand. See Authors & Verification for how corrections are reviewed and logged."
        },
        {
          title: "Advertising and editorial independence",
          body: "We integrate Google AdSense to help support hosting and ongoing maintenance once approved. Advertising never alters calculation logic, kit comparisons, or technical citations. Every calculator, CSV export, and guide remains free to use; see Privacy Policy for advertising disclosures and regional consent controls."
        }
      ]
    };
  }

  if (page.slug === "authors") {
    changes = {
      ...changes,
      indexable: true,
      includeInSitemap: true,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      title: "Editorial Team, Verification Process & TDS Sources",
      h1: "Editorial Standards, Verification & Technical Sources",
      intro:
        "Epoxy Project Planner is built and maintained by the Epoxy Planner Editorial & Engineering Team. This page documents how formulas are tested, which manufacturer data sheets we verify against, and how we handle reader corrections.",
      sections: [
        {
          title: "Publisher identity and editorial responsibility",
          body: "The Epoxy Planner Editorial & Engineering Team develops the interactive calculators, maintains the automated test suite, and audits technical references from primary manufacturer publications. We publish as a dedicated software and technical-reference resource—not as a resin retailer or licensed flooring contractor—so users always know where software estimation ends and product-specific TDS compliance begins."
        },
        {
          title: "Primary manufacturer data library",
          body: "Whenever a calculator preset or guide cites a coverage rate, density, mix ratio basis, kit size, or maximum pour depth, we link directly to the primary manufacturer or industry source and record the verification date:",
          links: [
            sources.totalBoatTableTop,
            sources.totalBoatFathom,
            sources.ecoPoxyFlowCast,
            sources.sikaFloor217,
            sources.primaLocDepth,
            sources.masDeepPour,
            sources.crosslinkRatio,
            sources.westSystemMix
          ]
        },
        {
          title: "How every calculation is verified",
          points: [
            "Imperial and metric parity checks confirm that converting inches to centimeters produces identical physical resin volumes and budgets.",
            "Multi-lift deep-pour and river-table schedules are tested against hand-calculated layer volumes and per-lift batch caps.",
            "Invalid inputs (negative waste, non-finite numbers, fractional counts, fee+margin >= 100%) are rejected cleanly without returning misleading estimates.",
            "Material calculation updates are dated and logged in Methodology so returning users can audit changes."
          ]
        },
        {
          title: "Corrections and source updates",
          body: "Manufacturers revise technical data sheets and kit packaging over time. If you spot a discontinued kit size, an updated TDS limit, or a calculation discrepancy, email the page URL, your inputs, and the manufacturer document link below. Verified fixes are prioritized and logged in Methodology.",
          contactEmail: "hello@epoxyplanner.com"
        }
      ]
    };
  }

  if (page.slug === "contact" || page.slug === "terms") {
    changes = {
      ...changes,
      indexable: true,
      includeInSitemap: true,
      lastmod: updatedOn,
      reviewedOn: updatedOn
    };
  }

  if (page.slug === "privacy") {
    changes = {
      ...changes,
      indexable: true,
      includeInSitemap: true,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      intro:
        "This policy explains contact information, hosting data, and Google advertising disclosures on Epoxy Project Planner. Last updated December 6, 2026. Calculator measurements are processed locally in your browser; our calculator code does not transmit your project dimensions to advertising services."
    };
  }

  if (page.slug === "methodology") {
    changes = {
      ...changes,
      lastmod: updatedOn,
      reviewedOn: updatedOn,
      sections: [
        ...page.sections,
        {
          title: "Calculation & library consolidation, 6 December 2026",
          body: "Consolidated single-shape calculators (sphere, cylinder, cube) into the primary Epoxy Volume Calculator via shape selectors so all solid geometry shares one verified calculation path. Merged overlapping coverage, depth, mix-ratio, and bar-top guides into comprehensive reference pages with primary manufacturer TDS links, and streamlined non-English support to fully localized metric m² planners in Brazilian Portuguese, Spanish, and French."
        }
      ]
    };
  }

  return Object.keys(changes).length ? { ...page, ...changes } : page;
}
