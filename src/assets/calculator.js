import { computeInstant, updateQuickLink } from "./instant.js";
import { formatNumber, roundForInput } from "./number-format.js";
import { toolText } from "./tool-text.js";
import { stockNeedsDensity, stockCoverage, floorEstimate, priceEstimate } from "./project-math.js";
import { downloadRows } from "./csv.js";
import { floorCoating, garage, kitchen, river } from "./examples.js";
import { updateMaterialPlan } from "./material-plan.js";
import { FLOOR_BUDGET_EXAMPLE, FLOOR_COST_RATES, FLOOR_PRO_MINIMUM, floorCostRange } from "./floor-cost-rates.js";
import { plannerText } from "./planner-text.js";
import { planTotalBoatKits, TOTALBOAT_TABLETOP_KITS } from "./totalboat-tabletop-kits.js";
import { POUR_PRODUCTS } from "./pour-products.js";

const CUBIC_INCHES_PER_GALLON = 231;
const CUBIC_INCHES_PER_LITER = 1000 / 2.54 ** 3;
const CUBIC_INCHES_PER_QUART = CUBIC_INCHES_PER_GALLON / 4;
const CUBIC_INCHES_PER_FLUID_OUNCE = CUBIC_INCHES_PER_GALLON / 128;
const CM_PER_INCH = 2.54;
const FEET_PER_METER = 1 / 0.3048;
const SQUARE_FEET_PER_SQUARE_METER = 1 / 0.3048 ** 2;
const COUNTERTOP_DIMENSIONS = {
  runLength: "Second run length", runWidth: "Second run width",
  cutoutLength: "Cutout length", cutoutWidth: "Cutout width",
  edgeLength: "Exposed edge length", edgeHeight: "Edge height",
  splashLength: "Backsplash length", splashHeight: "Backsplash height"
};

const NUMBER_FORMAT = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
});

function formatMoney(value, locale = "en-US", currency = "USD") {
  if (!Number.isFinite(value)) return "Add price / gallon";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(value);
}


function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function runtimeOptions(data) {
  return {
    locale: data.locale || "en",
    numberLocale: data.numberLocale || "en-US",
    currency: data.currency || "USD",
    priceUnit: data.priceUnit || "gallon",
    sourceData: data
  };
}

function toInches(value, unit) {
  return unit === "metric" ? value / CM_PER_INCH : value;
}

function gallonsFromCubicInches(value) {
  return value / CUBIC_INCHES_PER_GALLON;
}

function litersFromCubicInches(value) {
  return value / CUBIC_INCHES_PER_LITER;
}

function cubicInchesFromGallons(value) {
  return value * CUBIC_INCHES_PER_GALLON;
}

function cubicInchesFromLiters(value) {
  return value * CUBIC_INCHES_PER_LITER;
}

function volumeFromRectangle(length, width, depth) {
  return length * width * depth;
}

function volumeFromRound(diameter, depth) {
  const radius = diameter / 2;
  return Math.PI * radius * radius * depth;
}

function volumeFromSphere(diameter) {
  const radius = diameter / 2;
  return (4 / 3) * Math.PI * radius * radius * radius;
}

function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}

function displayVolume(valueCubicInches, unit) {
  if (unit === "metric") {
    return `${formatNumber(litersFromCubicInches(valueCubicInches))} L`;
  }

  return `${formatNumber(gallonsFromCubicInches(valueCubicInches))} gal`;
}

function displayVolumeDual(valueCubicInches) {
  return `${formatNumber(gallonsFromCubicInches(valueCubicInches))} gal / ${formatNumber(litersFromCubicInches(valueCubicInches))} L`;
}

function displayArea(value, unit, areaKind = "surface") {
  if (areaKind === "garage-floor") {
    return `${formatNumber(value)} ${unit === "metric" ? "sq m" : "sq ft"}`;
  }

  return `${formatNumber(value)} ${unit === "metric" ? "sq cm" : "sq in"}`;
}

function displayDepth(valueInches, unit) {
  if (unit === "metric") return `${formatNumber(valueInches * CM_PER_INCH)} cm`;
  return `${formatNumber(valueInches)} in`;
}

// 结果区动态文案。英文是默认值，其他语言缺少的键会回退到英文。
// 函数型条目接收参数对象 p，里面的数值和单位已经按语言格式化好。
// 覆盖全部计算器类型，多语言页目前用到的是 general、volume、coverage、garage-floor。
const RESULT_TEXT = {
  en: {
    secondaryDefault: (p) => `Recommended order quantity based on raw volume plus planning buffer. Equivalent to ${p.equivalent}.`,
    split: (p) => `${p.a} A / ${p.b} B (${p.ratio} example)`,
    splitUnknown: "Verify brand ratio",
    addPrice: (p) => p.priceUnit === "liter" ? "Add price / liter" : "Add price / US gallon",
    errGeneric: "Please check the form inputs.",
    errDiameterDepth: "Enter a positive diameter and depth.",
    errLengthWidthDepth: "Enter positive length, width, and depth.",
    errSurface: "Enter positive surface dimensions and coat thickness.",
    errFloor: "Enter positive floor dimensions and coverage rate.",
    shapeRectangle: "Rectangle geometry",
    shapeRound: "Round geometry",
    rawVolumeShape: (p) => `${p.shape}: ${p.dual} raw volume.`,
    wasteBuffer: (p) => `Waste buffer: +${p.pct}%.`,
    recommendedOrder: (p) => `Recommended order: ${p.volume}.`,
    conservativeNote: "Conservative scenario adds another 8% planning margin.",
    layerShallowPour: "Single coat / shallow pour",
    layerSingleLift: "Single lift if product allows",
    layerStagedLifts: (p) => `${p.n} staged lifts`,
    secondaryCoverage: (p) => `Surface estimate for ${p.area} at ${p.depth} target thickness.`,
    surfaceArea: (p) => `Surface area: ${p.area}.`,
    rawAtThickness: (p) => `Raw resin volume at target thickness: ${p.dual}.`,
    edgeSoak: (p) => `Edge soak and runoff allowance: +${p.pct}%.`,
    layerFloodCoat: "1 flood coat",
    layerThickCoat: "Thick coat, confirm product spec",
    volumeRound: (p) => `Round volume model at ${p.depth} depth.`,
    volumeRect: (p) => `Rectangular volume model at ${p.depth} depth.`,
    rawVolume: (p) => `Raw volume: ${p.dual}.`,
    coatsPlanned: (p) => `${p.n} ${pluralize(p.n, "coat")} planned`,
    secondaryFloor: (p) => `Coverage-based floor estimate for ${p.area} across ${p.n} coats.`,
    floorArea: (p) => `Floor area: ${p.area}.`,
    coverageRate: (p) => `Coverage rate: ${p.rate} ${p.areaUnit} per ${p.priceUnit === "liter" ? "L" : "gallon"}.`,
    coatsCount: (p) => `Coats planned: ${p.n}.`,
    errRiver: "Enter positive length and target depth.",
    errSegments: "Add at least one positive segment width for segment mode.",
    errAvgWidth: "Enter a positive average width or switch to segment mode.",
    riverSegmentMode: (p) => `Segment mode: ${p.n} widths across ${p.length} total length.`,
    riverQuickMode: (p) => `Quick mode uses an average river width of ${p.width}.`,
    layerOneLift: "1 lift if product allows",
    layerStagedLiftsMax: (p) => `${p.n} staged lifts at about ${p.max} max`,
    rawRiverVolume: (p) => `Raw river volume: ${p.dual}.`,
    seepage: (p) => `Seepage allowance: +${p.pct}%.`,
    sealCoat: (p) => `Seal-coat allowance: +${p.pct}%.`,
    errDeepPour: "Enter positive length, width, total depth, and max layer depth.",
    liftsAtMax: (p) => `${p.n} ${pluralize(p.n, "lift")} at about ${p.max} max`,
    rawCastingVolume: (p) => `Raw casting volume: ${p.dual}.`,
    plannedMaxLift: (p) => `Planned maximum lift depth: ${p.depth}.`,
    stagedPours: (p) => `Estimated staged pours: ${p.n}.`,
    errSurfaceCoat: "Enter positive length, width, and coat thickness.",
    layerMultipleThin: "May need multiple thin coats",
    secondarySurface: (p) => `Surface estimate for ${p.area} with a target thickness of ${p.depth}.`,
    rawCoatVolume: (p) => `Raw coat volume: ${p.dual}.`,
    edgeRunoff: (p) => `Edge and runoff allowance: +${p.pct}%.`,
    shallowVsDeep: "Shallow coating logic is different from deep-pour casting logic.",
    errVoid: "Enter positive void dimensions.",
    layerSingleFill: "Single fill if product allows",
    layerStagedFills: (p) => `${p.n} staged fills`,
    rawCavityVolume: (p) => `Raw cavity volume: ${p.dual}.`,
    sandingOverfill: (p) => `Sanding overfill allowance: +${p.pct}%.`,
    voidFillNote: "Void-fill work usually needs more cleanup margin than a simple formula suggests.",
    layerShallowFill: "Single coat / shallow fill",
    layerConfirmDepth: "Confirm product depth limit",
    roundVolume: (p) => `Round geometry volume: ${p.dual}.`,
    irregularEdgeNote: "Use the conservative scenario if the edge detail is irregular.",
    errSphere: "Enter a positive sphere diameter.",
    layerSingleCast: "Single cast if product allows",
    layerConfirmMass: "Confirm mass and depth limit",
    sphereDiameter: (p) => `Sphere diameter: ${p.depth}.`,
    rawSphereVolume: (p) => `Raw sphere volume: ${p.dual}.`,
    spruesMarginNote: "Use a conservative margin for sprues, trimming, and overflow.",
    errCylinder: "Enter a positive cylinder diameter and height.",
    layerStagedLiftsIfNeeded: (p) => `${p.n} staged lifts if needed`,
    cylinderDiameter: (p) => `Cylinder diameter: ${p.depth}.`,
    filledHeight: (p) => `Filled height: ${p.depth}.`,
    rawCylinderVolume: (p) => `Raw cylinder volume: ${p.dual}.`,
    errCube: "Enter a positive cube side length.",
    layerSingleCubeCast: "Single cube cast if product allows",
    cubeSide: (p) => `Cube side length: ${p.depth}.`,
    rawCubeVolume: (p) => `Raw cube volume: ${p.dual}.`,
    spruesBufferNote: "Use extra buffer for sprues, overflow, and trimming.",
    errQuantity: "Enter a positive quantity.",
    layerBudgetOnly: "Budget model only",
    budgetLiters: "Budget based on entered liters",
    budgetGallons: "Budget based on entered gallons",
    baseQuantity: (p) => `Base quantity: ${p.volume}.`,
    budgetQuantity: (p) => `Recommended budget quantity: ${p.volume}.`,
    kitSizesNote: "Compare real merchant kit sizes against the rounded recommendation.",
    errConvert: "Enter a positive value to convert.",
    converterSecondary: (p) => `${p.source} equals ${p.target}. Equivalent mixed volume: ${p.dual}.`,
    returnToCalculator: "Return to a project calculator",
    conversionOnly: "Conversion only",
    sourceValue: (p) => `Source value: ${p.source}.`,
    convertedTarget: (p) => `Converted target: ${p.target}.`,
    equivalentVolume: (p) => `Equivalent volume: ${p.dual}.`,
    converterNote: "Use the converted number inside the project calculator that matches your actual job."
  },
  de: {
    secondaryDefault: (p) => `Empfohlene Bestellmenge aus Rohvolumen plus Planungsreserve.${p.equivalent ? ` Entspricht ${p.equivalent}.` : ""}`,
    split: (p) => `${p.a} A / ${p.b} B (Beispiel ${p.ratio})`,
    splitUnknown: "Mischverhältnis laut Hersteller prüfen",
    addPrice: (p) => (p.priceUnit === "liter" ? "Preis pro Liter eingeben" : "Preis pro Gallone eingeben"),
    errGeneric: "Bitte prüfe die Eingaben.",
    errDiameterDepth: "Gib einen Durchmesser und eine Tiefe größer als 0 ein.",
    errLengthWidthDepth: "Gib Länge, Breite und Tiefe größer als 0 ein.",
    errSurface: "Gib Flächenmaße und eine Schichtdicke größer als 0 ein.",
    errFloor: "Gib Bodenmaße und eine Reichweite größer als 0 ein.",
    shapeRectangle: "Rechteck",
    shapeRound: "Kreisform",
    rawVolumeShape: (p) => `${p.shape}: ${p.dual} Rohvolumen.`,
    wasteBuffer: (p) => `Reserve: +${p.pct} %.`,
    recommendedOrder: (p) => `Empfohlene Bestellmenge: ${p.volume}.`,
    conservativeNote: "Das konservative Szenario rechnet weitere 8 % Reserve ein.",
    layerShallowPour: "Eine Schicht / flacher Guss",
    layerSingleLift: "In einem Guss, sofern das Produkt es zulässt",
    layerStagedLifts: (p) => `${p.n} Gussschichten nacheinander`,
    secondaryCoverage: (p) => `Flächenschätzung für ${p.area} bei ${p.depth} Schichtdicke.`,
    surfaceArea: (p) => `Fläche: ${p.area}.`,
    rawAtThickness: (p) => `Rohvolumen bei Zielschichtdicke: ${p.dual}.`,
    edgeSoak: (p) => `Zuschlag für Kanten und Ablaufverluste: +${p.pct} %.`,
    layerFloodCoat: "1 gegossene Deckschicht",
    layerThickCoat: "Dicke Schicht, Datenblatt prüfen",
    volumeRound: (p) => `Berechnet als runde Form mit ${p.depth} Tiefe.`,
    volumeRect: (p) => `Berechnet als Rechteck mit ${p.depth} Tiefe.`,
    rawVolume: (p) => `Rohvolumen: ${p.dual}.`,
    coatsPlanned: (p) => `${p.n} ${p.n === 1 ? "Schicht" : "Schichten"} geplant`,
    secondaryFloor: (p) => `Schätzung anhand der Reichweite für ${p.area} Bodenfläche mit ${p.n} ${p.n === 1 ? "Schicht" : "Schichten"}.`,
    floorArea: (p) => `Bodenfläche: ${p.area}.`,
    coverageRate: (p) => `Reichweite: ${p.rate} ${p.areaUnit} pro ${p.priceUnit === "liter" ? "Liter" : "Gallone"}.`,
    coatsCount: (p) => `Geplante Schichten: ${p.n}.`,
    errRiver: "Gib eine Länge und eine Zieltiefe größer als 0 ein.",
    errSegments: "Gib im Segmentmodus mindestens eine Segmentbreite größer als 0 ein.",
    errAvgWidth: "Gib eine Durchschnittsbreite größer als 0 ein oder wechsle in den Segmentmodus.",
    riverSegmentMode: (p) => `Segmentmodus: ${p.n} Breiten über ${p.length} Gesamtlänge.`,
    riverQuickMode: (p) => `Schnellmodus mit einer durchschnittlichen Flussbreite von ${p.width}.`,
    layerOneLift: "In einem Guss, sofern das Produkt es zulässt",
    layerStagedLiftsMax: (p) => `${p.n} Gussschichten zu je max. ca. ${p.max}`,
    rawRiverVolume: (p) => `Rohvolumen des Flusses: ${p.dual}.`,
    seepage: (p) => `Zuschlag für Einsickern und Leckagen: +${p.pct} %.`,
    sealCoat: (p) => `Zuschlag für die Versiegelungsschicht: +${p.pct} %.`,
    errDeepPour: "Gib Länge, Breite, Gesamttiefe und maximale Schichtdicke größer als 0 ein.",
    liftsAtMax: (p) => `${p.n} ${p.n === 1 ? "Gussschicht" : "Gussschichten"} zu je max. ca. ${p.max}`,
    rawCastingVolume: (p) => `Rohvolumen des Gusses: ${p.dual}.`,
    plannedMaxLift: (p) => `Geplante maximale Schichtdicke pro Guss: ${p.depth}.`,
    stagedPours: (p) => `Geschätzte Anzahl Güsse: ${p.n}.`,
    errSurfaceCoat: "Gib Länge, Breite und Schichtdicke größer als 0 ein.",
    layerMultipleThin: "Eventuell mehrere dünne Schichten nötig",
    secondarySurface: (p) => `Flächenschätzung für ${p.area} mit einer Zielschichtdicke von ${p.depth}.`,
    rawCoatVolume: (p) => `Rohvolumen der Beschichtung: ${p.dual}.`,
    edgeRunoff: (p) => `Zuschlag für Kanten und Ablaufverluste: +${p.pct} %.`,
    shallowVsDeep: "Dünne Beschichtungen folgen einer anderen Logik als dicke Gießharz-Güsse.",
    errVoid: "Gib Maße der Fehlstelle größer als 0 ein.",
    layerSingleFill: "In einem Durchgang füllen, sofern das Produkt es zulässt",
    layerStagedFills: (p) => `${p.n} Füllungen nacheinander`,
    rawCavityVolume: (p) => `Rohvolumen der Fehlstelle: ${p.dual}.`,
    sandingOverfill: (p) => `Zuschlag fürs Überfüllen und Abschleifen: +${p.pct} %.`,
    voidFillNote: "Beim Füllen von Rissen und Astlöchern geht meist mehr Material verloren, als die Formel zeigt.",
    layerShallowFill: "Eine Schicht / flache Füllung",
    layerConfirmDepth: "Maximale Schichtdicke des Produkts prüfen",
    roundVolume: (p) => `Volumen der runden Form: ${p.dual}.`,
    irregularEdgeNote: "Nutze das konservative Szenario, wenn der Rand unregelmäßig ist.",
    errSphere: "Gib einen Kugeldurchmesser größer als 0 ein.",
    layerSingleCast: "In einem Guss, sofern das Produkt es zulässt",
    layerConfirmMass: "Masse und maximale Gießtiefe prüfen",
    sphereDiameter: (p) => `Kugeldurchmesser: ${p.depth}.`,
    rawSphereVolume: (p) => `Rohvolumen der Kugel: ${p.dual}.`,
    spruesMarginNote: "Plane eine großzügige Reserve für Angüsse, Nacharbeit und Überlauf ein.",
    errCylinder: "Gib Durchmesser und Höhe des Zylinders größer als 0 ein.",
    layerStagedLiftsIfNeeded: (p) => `Bei Bedarf ${p.n} Gussschichten nacheinander`,
    cylinderDiameter: (p) => `Zylinderdurchmesser: ${p.depth}.`,
    filledHeight: (p) => `Füllhöhe: ${p.depth}.`,
    rawCylinderVolume: (p) => `Rohvolumen des Zylinders: ${p.dual}.`,
    errCube: "Gib eine Kantenlänge größer als 0 ein.",
    layerSingleCubeCast: "Würfel in einem Guss, sofern das Produkt es zulässt",
    cubeSide: (p) => `Kantenlänge des Würfels: ${p.depth}.`,
    rawCubeVolume: (p) => `Rohvolumen des Würfels: ${p.dual}.`,
    spruesBufferNote: "Plane zusätzliche Reserve für Angüsse, Überlauf und Nacharbeit ein.",
    errQuantity: "Gib eine Menge größer als 0 ein.",
    layerBudgetOnly: "Nur Budgetrechnung",
    budgetLiters: "Budget auf Basis der eingegebenen Liter",
    budgetGallons: "Budget auf Basis der eingegebenen Gallonen",
    baseQuantity: (p) => `Ausgangsmenge: ${p.volume}.`,
    budgetQuantity: (p) => `Empfohlene Menge fürs Budget: ${p.volume}.`,
    kitSizesNote: "Vergleiche echte Gebindegrößen im Handel mit der gerundeten Empfehlung.",
    errConvert: "Gib einen Wert größer als 0 zum Umrechnen ein.",
    converterSecondary: (p) => `${p.source} entsprechen ${p.target}. Mischvolumen: ${p.dual}.`,
    returnToCalculator: "Zurück zu einem Projektrechner",
    conversionOnly: "Nur Umrechnung",
    sourceValue: (p) => `Ausgangswert: ${p.source}.`,
    convertedTarget: (p) => `Umgerechnet: ${p.target}.`,
    equivalentVolume: (p) => `Entsprechendes Volumen: ${p.dual}.`,
    converterNote: "Nutze den umgerechneten Wert im Projektrechner, der zu deinem Vorhaben passt."
  },
  fr: {
    secondaryDefault: (p) => `Quantité à commander : volume brut plus marge de sécurité.${p.equivalent ? ` Soit ${p.equivalent}.` : ""}`,
    split: (p) => `${p.a} A / ${p.b} B (exemple ${p.ratio})`,
    splitUnknown: "Vérifiez le rapport de mélange du fabricant",
    addPrice: (p) => (p.priceUnit === "liter" ? "Indiquez le prix par litre" : "Indiquez le prix par gallon"),
    errGeneric: "Vérifiez les valeurs saisies.",
    errDiameterDepth: "Saisissez un diamètre et une profondeur supérieurs à 0.",
    errLengthWidthDepth: "Saisissez une longueur, une largeur et une profondeur supérieures à 0.",
    errSurface: "Saisissez des dimensions de surface et une épaisseur supérieures à 0.",
    errFloor: "Saisissez des dimensions de sol et un rendement supérieurs à 0.",
    shapeRectangle: "Forme rectangulaire",
    shapeRound: "Forme ronde",
    rawVolumeShape: (p) => `${p.shape} : ${p.dual} de volume brut.`,
    wasteBuffer: (p) => `Marge : +${p.pct} %.`,
    recommendedOrder: (p) => `Quantité recommandée : ${p.volume}.`,
    conservativeNote: "Le scénario prudent ajoute encore 8 % de marge.",
    layerShallowPour: "Une couche / coulée peu épaisse",
    layerSingleLift: "Une seule coulée si le produit le permet",
    layerStagedLifts: (p) => `${p.n} coulées successives`,
    secondaryCoverage: (p) => `Estimation pour ${p.area} à ${p.depth} d’épaisseur.`,
    surfaceArea: (p) => `Surface : ${p.area}.`,
    rawAtThickness: (p) => `Volume brut à l’épaisseur visée : ${p.dual}.`,
    edgeSoak: (p) => `Marge pour bords et coulures : +${p.pct} %.`,
    layerFloodCoat: "1 couche de finition coulée",
    layerThickCoat: "Couche épaisse, vérifiez la fiche technique",
    volumeRound: (p) => `Calcul pour une forme ronde de ${p.depth} de profondeur.`,
    volumeRect: (p) => `Calcul pour une forme rectangulaire de ${p.depth} de profondeur.`,
    rawVolume: (p) => `Volume brut : ${p.dual}.`,
    coatsPlanned: (p) => (p.n === 1 ? "1 couche prévue" : `${p.n} couches prévues`),
    secondaryFloor: (p) => `Estimation du sol selon le rendement pour ${p.area} en ${p.n} ${p.n === 1 ? "couche" : "couches"}.`,
    floorArea: (p) => `Surface du sol : ${p.area}.`,
    coverageRate: (p) => `Rendement : ${p.rate} ${p.areaUnit} par ${p.priceUnit === "liter" ? "litre" : "gallon"}.`,
    coatsCount: (p) => `Couches prévues : ${p.n}.`,
    errRiver: "Saisissez une longueur et une profondeur cible supérieures à 0.",
    errSegments: "En mode segments, ajoutez au moins une largeur supérieure à 0.",
    errAvgWidth: "Saisissez une largeur moyenne supérieure à 0 ou passez en mode segments.",
    riverSegmentMode: (p) => `Mode segments : ${p.n} largeurs sur ${p.length} de longueur totale.`,
    riverQuickMode: (p) => `Le mode rapide utilise une largeur moyenne de rivière de ${p.width}.`,
    layerOneLift: "1 coulée si le produit le permet",
    layerStagedLiftsMax: (p) => `${p.n} coulées successives (env. ${p.max} max. chacune)`,
    rawRiverVolume: (p) => `Volume brut de la rivière : ${p.dual}.`,
    seepage: (p) => `Marge pour l’absorption et les fuites : +${p.pct} %.`,
    sealCoat: (p) => `Marge pour la couche de bouche-pores : +${p.pct} %.`,
    errDeepPour: "Saisissez une longueur, une largeur, une profondeur totale et une épaisseur max. par couche supérieures à 0.",
    liftsAtMax: (p) => (p.n === 1 ? `1 coulée (env. ${p.max} max.)` : `${p.n} coulées (env. ${p.max} max. chacune)`),
    rawCastingVolume: (p) => `Volume brut de coulée : ${p.dual}.`,
    plannedMaxLift: (p) => `Épaisseur maximale prévue par coulée : ${p.depth}.`,
    stagedPours: (p) => `Nombre de coulées estimé : ${p.n}.`,
    errSurfaceCoat: "Saisissez une longueur, une largeur et une épaisseur supérieures à 0.",
    layerMultipleThin: "Plusieurs couches fines peuvent être nécessaires",
    secondarySurface: (p) => `Estimation pour ${p.area} avec une épaisseur cible de ${p.depth}.`,
    rawCoatVolume: (p) => `Volume brut de la couche : ${p.dual}.`,
    edgeRunoff: (p) => `Marge pour bords et coulures : +${p.pct} %.`,
    shallowVsDeep: "Une finition fine ne se calcule pas comme une coulée épaisse.",
    errVoid: "Saisissez des dimensions de cavité supérieures à 0.",
    layerSingleFill: "Un seul remplissage si le produit le permet",
    layerStagedFills: (p) => `${p.n} remplissages successifs`,
    rawCavityVolume: (p) => `Volume brut de la cavité : ${p.dual}.`,
    sandingOverfill: (p) => `Marge de surépaisseur pour le ponçage : +${p.pct} %.`,
    voidFillNote: "Le comblement de fissures et de nœuds demande souvent plus de marge que ne l’indique la formule.",
    layerShallowFill: "Une couche / remplissage peu épais",
    layerConfirmDepth: "Vérifiez l’épaisseur maximale du produit",
    roundVolume: (p) => `Volume de la forme ronde : ${p.dual}.`,
    irregularEdgeNote: "Utilisez le scénario prudent si le bord est irrégulier.",
    errSphere: "Saisissez un diamètre de sphère supérieur à 0.",
    layerSingleCast: "Une seule coulée si le produit le permet",
    layerConfirmMass: "Vérifiez la masse et l’épaisseur maximale",
    sphereDiameter: (p) => `Diamètre de la sphère : ${p.depth}.`,
    rawSphereVolume: (p) => `Volume brut de la sphère : ${p.dual}.`,
    spruesMarginNote: "Prévoyez une marge pour les canaux de coulée, l’ébavurage et le débordement.",
    errCylinder: "Saisissez un diamètre et une hauteur de cylindre supérieurs à 0.",
    layerStagedLiftsIfNeeded: (p) => `${p.n} coulées successives si nécessaire`,
    cylinderDiameter: (p) => `Diamètre du cylindre : ${p.depth}.`,
    filledHeight: (p) => `Hauteur de remplissage : ${p.depth}.`,
    rawCylinderVolume: (p) => `Volume brut du cylindre : ${p.dual}.`,
    errCube: "Saisissez un côté de cube supérieur à 0.",
    layerSingleCubeCast: "Cube en une seule coulée si le produit le permet",
    cubeSide: (p) => `Côté du cube : ${p.depth}.`,
    rawCubeVolume: (p) => `Volume brut du cube : ${p.dual}.`,
    spruesBufferNote: "Prévoyez une marge supplémentaire pour les canaux de coulée, le débordement et l’ébavurage.",
    errQuantity: "Saisissez une quantité supérieure à 0.",
    layerBudgetOnly: "Calcul de budget uniquement",
    budgetLiters: "Budget basé sur les litres saisis",
    budgetGallons: "Budget basé sur les gallons saisis",
    baseQuantity: (p) => `Quantité de base : ${p.volume}.`,
    budgetQuantity: (p) => `Quantité recommandée pour le budget : ${p.volume}.`,
    kitSizesNote: "Comparez les formats de kits réellement vendus avec la recommandation arrondie.",
    errConvert: "Saisissez une valeur supérieure à 0 à convertir.",
    converterSecondary: (p) => `${p.source} = ${p.target}. Volume de mélange équivalent : ${p.dual}.`,
    returnToCalculator: "Revenir à un calculateur de projet",
    conversionOnly: "Conversion uniquement",
    sourceValue: (p) => `Valeur de départ : ${p.source}.`,
    convertedTarget: (p) => `Valeur convertie : ${p.target}.`,
    equivalentVolume: (p) => `Volume équivalent : ${p.dual}.`,
    converterNote: "Utilisez la valeur convertie dans le calculateur adapté à votre projet."
  },
  "pt-BR": {
    secondaryDefault: (p) => `Quantidade recomendada para compra: volume bruto mais a sobra prevista.${p.equivalent ? ` Equivale a ${p.equivalent}.` : ""}`,
    split: (p) => `${p.a} A / ${p.b} B (exemplo ${p.ratio})`,
    splitUnknown: "Confira a proporção do fabricante",
    addPrice: (p) => (p.priceUnit === "liter" ? "Informe o preço por litro" : "Informe o preço por galão"),
    errGeneric: "Confira os valores informados.",
    errDiameterDepth: "Informe diâmetro e profundidade maiores que zero.",
    errLengthWidthDepth: "Informe comprimento, largura e profundidade maiores que zero.",
    errSurface: "Informe medidas da superfície e espessura maiores que zero.",
    errFloor: "Informe medidas do piso e rendimento maiores que zero.",
    shapeRectangle: "Formato retangular",
    shapeRound: "Formato redondo",
    rawVolumeShape: (p) => `${p.shape}: ${p.dual} de volume bruto.`,
    wasteBuffer: (p) => `Sobra: +${p.pct}%.`,
    recommendedOrder: (p) => `Quantidade recomendada: ${p.volume}.`,
    conservativeNote: "O cenário conservador soma mais 8% de sobra.",
    layerShallowPour: "Uma camada fina / aplicação rasa",
    layerSingleLift: "Uma única camada, se o produto permitir",
    layerStagedLifts: (p) => `${p.n} camadas em etapas`,
    secondaryCoverage: (p) => `Estimativa para ${p.area} com ${p.depth} de espessura.`,
    surfaceArea: (p) => `Área: ${p.area}.`,
    rawAtThickness: (p) => `Volume bruto na espessura desejada: ${p.dual}.`,
    edgeSoak: (p) => `Sobra para bordas e escorrimento: +${p.pct}%.`,
    layerFloodCoat: "1 camada de cobertura",
    layerThickCoat: "Camada grossa, confira a ficha técnica",
    volumeRound: (p) => `Cálculo para formato redondo com ${p.depth} de profundidade.`,
    volumeRect: (p) => `Cálculo para formato retangular com ${p.depth} de profundidade.`,
    rawVolume: (p) => `Volume bruto: ${p.dual}.`,
    coatsPlanned: (p) => (p.n === 1 ? "1 demão prevista" : `${p.n} demãos previstas`),
    secondaryFloor: (p) => `Estimativa do piso pelo rendimento para ${p.area} em ${p.n} ${p.n === 1 ? "demão" : "demãos"}.`,
    floorArea: (p) => `Área do piso: ${p.area}.`,
    coverageRate: (p) => `Rendimento: ${p.rate} ${p.areaUnit} por ${p.priceUnit === "liter" ? "litro" : "galão"}.`,
    coatsCount: (p) => `Demãos previstas: ${p.n}.`,
    errRiver: "Informe comprimento e profundidade alvo maiores que zero.",
    errSegments: "No modo por segmentos, informe pelo menos uma largura maior que zero.",
    errAvgWidth: "Informe uma largura média maior que zero ou mude para o modo por segmentos.",
    riverSegmentMode: (p) => `Modo por segmentos: ${p.n} larguras ao longo de ${p.length} de comprimento total.`,
    riverQuickMode: (p) => `O modo rápido usa uma largura média do rio de ${p.width}.`,
    layerOneLift: "1 camada, se o produto permitir",
    layerStagedLiftsMax: (p) => `${p.n} camadas em etapas de até cerca de ${p.max}`,
    rawRiverVolume: (p) => `Volume bruto do rio: ${p.dual}.`,
    seepage: (p) => `Sobra para absorção e vazamentos: +${p.pct}%.`,
    sealCoat: (p) => `Sobra para a camada seladora: +${p.pct}%.`,
    errDeepPour: "Informe comprimento, largura, profundidade total e camada máxima maiores que zero.",
    liftsAtMax: (p) => `${p.n} ${p.n === 1 ? "camada" : "camadas"} de até cerca de ${p.max}`,
    rawCastingVolume: (p) => `Volume bruto da peça: ${p.dual}.`,
    plannedMaxLift: (p) => `Espessura máxima planejada por camada: ${p.depth}.`,
    stagedPours: (p) => `Camadas estimadas: ${p.n}.`,
    errSurfaceCoat: "Informe comprimento, largura e espessura maiores que zero.",
    layerMultipleThin: "Pode exigir várias camadas finas",
    secondarySurface: (p) => `Estimativa para ${p.area} com espessura alvo de ${p.depth}.`,
    rawCoatVolume: (p) => `Volume bruto da camada: ${p.dual}.`,
    edgeRunoff: (p) => `Sobra para bordas e escorrimento: +${p.pct}%.`,
    shallowVsDeep: "Revestimento fino segue uma lógica diferente da resina de alta espessura.",
    errVoid: "Informe medidas da cavidade maiores que zero.",
    layerSingleFill: "Um único preenchimento, se o produto permitir",
    layerStagedFills: (p) => `${p.n} preenchimentos em etapas`,
    rawCavityVolume: (p) => `Volume bruto da cavidade: ${p.dual}.`,
    sandingOverfill: (p) => `Sobra para o excesso a ser lixado: +${p.pct}%.`,
    voidFillNote: "Preencher falhas e nós costuma exigir mais sobra do que a fórmula indica.",
    layerShallowFill: "Uma camada / preenchimento raso",
    layerConfirmDepth: "Confira a espessura máxima do produto",
    roundVolume: (p) => `Volume da peça redonda: ${p.dual}.`,
    irregularEdgeNote: "Use o cenário conservador se a borda for irregular.",
    errSphere: "Informe um diâmetro da esfera maior que zero.",
    layerSingleCast: "Em uma única etapa, se o produto permitir",
    layerConfirmMass: "Confira a massa e a espessura máxima",
    sphereDiameter: (p) => `Diâmetro da esfera: ${p.depth}.`,
    rawSphereVolume: (p) => `Volume bruto da esfera: ${p.dual}.`,
    spruesMarginNote: "Use uma margem conservadora para canais de alimentação, acabamento e transbordo.",
    errCylinder: "Informe diâmetro e altura do cilindro maiores que zero.",
    layerStagedLiftsIfNeeded: (p) => `${p.n} camadas em etapas, se necessário`,
    cylinderDiameter: (p) => `Diâmetro do cilindro: ${p.depth}.`,
    filledHeight: (p) => `Altura de preenchimento: ${p.depth}.`,
    rawCylinderVolume: (p) => `Volume bruto do cilindro: ${p.dual}.`,
    errCube: "Informe um lado do cubo maior que zero.",
    layerSingleCubeCast: "Cubo em uma única etapa, se o produto permitir",
    cubeSide: (p) => `Lado do cubo: ${p.depth}.`,
    rawCubeVolume: (p) => `Volume bruto do cubo: ${p.dual}.`,
    spruesBufferNote: "Some sobra extra para canais de alimentação, transbordo e acabamento.",
    errQuantity: "Informe uma quantidade maior que zero.",
    layerBudgetOnly: "Apenas orçamento",
    budgetLiters: "Orçamento com base nos litros informados",
    budgetGallons: "Orçamento com base nos galões informados",
    baseQuantity: (p) => `Quantidade base: ${p.volume}.`,
    budgetQuantity: (p) => `Quantidade recomendada para o orçamento: ${p.volume}.`,
    kitSizesNote: "Compare os tamanhos reais de kit à venda com a recomendação arredondada.",
    errConvert: "Informe um valor maior que zero para converter.",
    converterSecondary: (p) => `${p.source} equivalem a ${p.target}. Volume da mistura equivalente: ${p.dual}.`,
    returnToCalculator: "Voltar para uma calculadora de projeto",
    conversionOnly: "Apenas conversão",
    sourceValue: (p) => `Valor de origem: ${p.source}.`,
    convertedTarget: (p) => `Valor convertido: ${p.target}.`,
    equivalentVolume: (p) => `Volume equivalente: ${p.dual}.`,
    converterNote: "Use o valor convertido na calculadora que corresponde ao seu projeto."
  },
  es: {
    secondaryDefault: (p) => `Cantidad recomendada para comprar: volumen bruto más margen de seguridad.${p.equivalent ? ` Equivale a ${p.equivalent}.` : ""}`,
    split: (p) => `${p.a} A / ${p.b} B (ejemplo ${p.ratio})`,
    splitUnknown: "Comprueba la proporción de mezcla del fabricante",
    addPrice: (p) => (p.priceUnit === "liter" ? "Indica el precio por litro" : "Indica el precio por galón"),
    errGeneric: "Revisa los valores introducidos.",
    errDiameterDepth: "Introduce un diámetro y una profundidad mayores que cero.",
    errLengthWidthDepth: "Introduce largo, ancho y profundidad mayores que cero.",
    errSurface: "Introduce medidas de superficie y espesor mayores que cero.",
    errFloor: "Introduce medidas del suelo y un rendimiento mayores que cero.",
    shapeRectangle: "Forma rectangular",
    shapeRound: "Forma redonda",
    rawVolumeShape: (p) => `${p.shape}: ${p.dual} de volumen bruto.`,
    wasteBuffer: (p) => `Margen: +${p.pct} %.`,
    recommendedOrder: (p) => `Cantidad recomendada: ${p.volume}.`,
    conservativeNote: "El escenario conservador añade otro 8 % de margen.",
    layerShallowPour: "Una capa / vertido poco profundo",
    layerSingleLift: "Un solo vertido si el producto lo permite",
    layerStagedLifts: (p) => `${p.n} vertidos en capas sucesivas`,
    secondaryCoverage: (p) => `Estimación para ${p.area} con ${p.depth} de espesor.`,
    surfaceArea: (p) => `Superficie: ${p.area}.`,
    rawAtThickness: (p) => `Volumen bruto con el espesor previsto: ${p.dual}.`,
    edgeSoak: (p) => `Margen para bordes y goteos: +${p.pct} %.`,
    layerFloodCoat: "1 capa de recubrimiento",
    layerThickCoat: "Capa gruesa, revisa la ficha técnica",
    volumeRound: (p) => `Cálculo para forma redonda de ${p.depth} de profundidad.`,
    volumeRect: (p) => `Cálculo para forma rectangular de ${p.depth} de profundidad.`,
    rawVolume: (p) => `Volumen bruto: ${p.dual}.`,
    coatsPlanned: (p) => (p.n === 1 ? "1 capa prevista" : `${p.n} capas previstas`),
    secondaryFloor: (p) => `Estimación del suelo según rendimiento para ${p.area} en ${p.n} ${p.n === 1 ? "capa" : "capas"}.`,
    floorArea: (p) => `Superficie del suelo: ${p.area}.`,
    coverageRate: (p) => `Rendimiento: ${p.rate} ${p.areaUnit} por ${p.priceUnit === "liter" ? "litro" : "galón"}.`,
    coatsCount: (p) => `Capas previstas: ${p.n}.`,
    errRiver: "Introduce un largo y una profundidad objetivo mayores que cero.",
    errSegments: "En el modo por segmentos, añade al menos un ancho mayor que cero.",
    errAvgWidth: "Introduce un ancho medio mayor que cero o cambia al modo por segmentos.",
    riverSegmentMode: (p) => `Modo por segmentos: ${p.n} anchos a lo largo de ${p.length} de largo total.`,
    riverQuickMode: (p) => `El modo rápido usa un ancho medio del río de ${p.width}.`,
    layerOneLift: "1 vertido si el producto lo permite",
    layerStagedLiftsMax: (p) => `${p.n} vertidos sucesivos de unos ${p.max} como máximo`,
    rawRiverVolume: (p) => `Volumen bruto del río: ${p.dual}.`,
    seepage: (p) => `Margen por absorción y fugas: +${p.pct} %.`,
    sealCoat: (p) => `Margen para la capa de sellado: +${p.pct} %.`,
    errDeepPour: "Introduce largo, ancho, profundidad total y capa máxima mayores que cero.",
    liftsAtMax: (p) => `${p.n} ${p.n === 1 ? "vertido" : "vertidos"} de unos ${p.max} como máximo`,
    rawCastingVolume: (p) => `Volumen bruto de colada: ${p.dual}.`,
    plannedMaxLift: (p) => `Espesor máximo previsto por vertido: ${p.depth}.`,
    stagedPours: (p) => `Vertidos estimados: ${p.n}.`,
    errSurfaceCoat: "Introduce largo, ancho y espesor mayores que cero.",
    layerMultipleThin: "Puede requerir varias capas finas",
    secondarySurface: (p) => `Estimación para ${p.area} con un espesor objetivo de ${p.depth}.`,
    rawCoatVolume: (p) => `Volumen bruto de la capa: ${p.dual}.`,
    edgeRunoff: (p) => `Margen para bordes y goteos: +${p.pct} %.`,
    shallowVsDeep: "Un recubrimiento fino se calcula de forma distinta a una colada gruesa.",
    errVoid: "Introduce medidas del hueco mayores que cero.",
    layerSingleFill: "Un solo relleno si el producto lo permite",
    layerStagedFills: (p) => `${p.n} rellenos por capas`,
    rawCavityVolume: (p) => `Volumen bruto del hueco: ${p.dual}.`,
    sandingOverfill: (p) => `Margen de exceso para lijar: +${p.pct} %.`,
    voidFillNote: "Rellenar grietas y nudos suele necesitar más margen del que indica la fórmula.",
    layerShallowFill: "Una capa / relleno poco profundo",
    layerConfirmDepth: "Comprueba el espesor máximo del producto",
    roundVolume: (p) => `Volumen de la pieza redonda: ${p.dual}.`,
    irregularEdgeNote: "Usa el escenario conservador si el borde es irregular.",
    errSphere: "Introduce un diámetro de esfera mayor que cero.",
    layerSingleCast: "Una sola colada si el producto lo permite",
    layerConfirmMass: "Comprueba la masa y el espesor máximo",
    sphereDiameter: (p) => `Diámetro de la esfera: ${p.depth}.`,
    rawSphereVolume: (p) => `Volumen bruto de la esfera: ${p.dual}.`,
    spruesMarginNote: "Usa un margen conservador para bebederos, recortes y rebose.",
    errCylinder: "Introduce un diámetro y una altura del cilindro mayores que cero.",
    layerStagedLiftsIfNeeded: (p) => `${p.n} vertidos sucesivos si hace falta`,
    cylinderDiameter: (p) => `Diámetro del cilindro: ${p.depth}.`,
    filledHeight: (p) => `Altura de llenado: ${p.depth}.`,
    rawCylinderVolume: (p) => `Volumen bruto del cilindro: ${p.dual}.`,
    errCube: "Introduce un lado del cubo mayor que cero.",
    layerSingleCubeCast: "Cubo en una sola colada si el producto lo permite",
    cubeSide: (p) => `Lado del cubo: ${p.depth}.`,
    rawCubeVolume: (p) => `Volumen bruto del cubo: ${p.dual}.`,
    spruesBufferNote: "Añade margen extra para bebederos, rebose y recortes.",
    errQuantity: "Introduce una cantidad mayor que cero.",
    layerBudgetOnly: "Solo presupuesto",
    budgetLiters: "Presupuesto según los litros introducidos",
    budgetGallons: "Presupuesto según los galones introducidos",
    baseQuantity: (p) => `Cantidad base: ${p.volume}.`,
    budgetQuantity: (p) => `Cantidad recomendada para el presupuesto: ${p.volume}.`,
    kitSizesNote: "Compara los tamaños reales de kit a la venta con la recomendación redondeada.",
    errConvert: "Introduce un valor mayor que cero para convertir.",
    converterSecondary: (p) => `${p.source} equivalen a ${p.target}. Volumen de mezcla equivalente: ${p.dual}.`,
    returnToCalculator: "Volver a una calculadora de proyecto",
    conversionOnly: "Solo conversión",
    sourceValue: (p) => `Valor de origen: ${p.source}.`,
    convertedTarget: (p) => `Valor convertido: ${p.target}.`,
    equivalentVolume: (p) => `Volumen equivalente: ${p.dual}.`,
    converterNote: "Usa el valor convertido en la calculadora que corresponda a tu proyecto."
  },
  it: {
    secondaryDefault: (p) => `Quantità consigliata da ordinare: volume grezzo più margine di sicurezza.${p.equivalent ? ` Equivale a ${p.equivalent}.` : ""}`,
    split: (p) => `${p.a} A / ${p.b} B (esempio ${p.ratio})`,
    splitUnknown: "Verifica il rapporto di miscelazione del produttore",
    addPrice: (p) => (p.priceUnit === "liter" ? "Inserisci il prezzo al litro" : "Inserisci il prezzo al gallone"),
    errGeneric: "Controlla i valori inseriti.",
    errDiameterDepth: "Inserisci diametro e profondità maggiori di zero.",
    errLengthWidthDepth: "Inserisci lunghezza, larghezza e profondità maggiori di zero.",
    errSurface: "Inserisci dimensioni della superficie e spessore maggiori di zero.",
    errFloor: "Inserisci dimensioni del pavimento e resa maggiori di zero.",
    shapeRectangle: "Forma rettangolare",
    shapeRound: "Forma rotonda",
    rawVolumeShape: (p) => `${p.shape}: ${p.dual} di volume grezzo.`,
    wasteBuffer: (p) => `Margine: +${p.pct}%.`,
    recommendedOrder: (p) => `Quantità consigliata: ${p.volume}.`,
    conservativeNote: "Lo scenario prudente aggiunge un ulteriore 8% di margine.",
    layerShallowPour: "Uno strato / colata sottile",
    layerSingleLift: "Una sola colata se il prodotto lo consente",
    layerStagedLifts: (p) => `${p.n} colate successive`,
    secondaryCoverage: (p) => `Stima per ${p.area} con ${p.depth} di spessore.`,
    surfaceArea: (p) => `Superficie: ${p.area}.`,
    rawAtThickness: (p) => `Volume grezzo allo spessore previsto: ${p.dual}.`,
    edgeSoak: (p) => `Margine per bordi e colature: +${p.pct}%.`,
    layerFloodCoat: "1 strato di finitura colato",
    layerThickCoat: "Strato spesso, verifica la scheda tecnica",
    volumeRound: (p) => `Calcolo per forma rotonda con ${p.depth} di profondità.`,
    volumeRect: (p) => `Calcolo per forma rettangolare con ${p.depth} di profondità.`,
    rawVolume: (p) => `Volume grezzo: ${p.dual}.`,
    coatsPlanned: (p) => (p.n === 1 ? "1 strato previsto" : `${p.n} strati previsti`),
    secondaryFloor: (p) => `Stima del pavimento in base alla resa per ${p.area} in ${p.n} ${p.n === 1 ? "strato" : "strati"}.`,
    floorArea: (p) => `Superficie del pavimento: ${p.area}.`,
    coverageRate: (p) => `Resa: ${p.rate} ${p.areaUnit} per ${p.priceUnit === "liter" ? "litro" : "gallone"}.`,
    coatsCount: (p) => `Strati previsti: ${p.n}.`,
    errRiver: "Inserisci lunghezza e profondità target maggiori di zero.",
    errSegments: "In modalità segmenti inserisci almeno una larghezza maggiore di zero.",
    errAvgWidth: "Inserisci una larghezza media maggiore di zero o passa alla modalità segmenti.",
    riverSegmentMode: (p) => `Modalità segmenti: ${p.n} larghezze su ${p.length} di lunghezza totale.`,
    riverQuickMode: (p) => `La modalità rapida usa una larghezza media del fiume di ${p.width}.`,
    layerOneLift: "1 colata se il prodotto lo consente",
    layerStagedLiftsMax: (p) => `${p.n} colate successive da circa ${p.max} al massimo`,
    rawRiverVolume: (p) => `Volume grezzo del fiume: ${p.dual}.`,
    seepage: (p) => `Margine per assorbimento e perdite: +${p.pct}%.`,
    sealCoat: (p) => `Margine per lo strato sigillante: +${p.pct}%.`,
    errDeepPour: "Inserisci lunghezza, larghezza, profondità totale e strato massimo maggiori di zero.",
    liftsAtMax: (p) => `${p.n} ${p.n === 1 ? "colata" : "colate"} da circa ${p.max} al massimo`,
    rawCastingVolume: (p) => `Volume grezzo di colata: ${p.dual}.`,
    plannedMaxLift: (p) => `Spessore massimo previsto per colata: ${p.depth}.`,
    stagedPours: (p) => `Colate stimate: ${p.n}.`,
    errSurfaceCoat: "Inserisci lunghezza, larghezza e spessore maggiori di zero.",
    layerMultipleThin: "Potrebbero servire più strati sottili",
    secondarySurface: (p) => `Stima per ${p.area} con uno spessore target di ${p.depth}.`,
    rawCoatVolume: (p) => `Volume grezzo dello strato: ${p.dual}.`,
    edgeRunoff: (p) => `Margine per bordi e colature: +${p.pct}%.`,
    shallowVsDeep: "Un rivestimento sottile si calcola in modo diverso da una colata spessa.",
    errVoid: "Inserisci dimensioni della cavità maggiori di zero.",
    layerSingleFill: "Un solo riempimento se il prodotto lo consente",
    layerStagedFills: (p) => `${p.n} riempimenti a strati`,
    rawCavityVolume: (p) => `Volume grezzo della cavità: ${p.dual}.`,
    sandingOverfill: (p) => `Margine di eccesso da levigare: +${p.pct}%.`,
    voidFillNote: "Riempire crepe e nodi richiede di solito più margine di quanto indichi la formula.",
    layerShallowFill: "Uno strato / riempimento sottile",
    layerConfirmDepth: "Verifica lo spessore massimo del prodotto",
    roundVolume: (p) => `Volume della forma rotonda: ${p.dual}.`,
    irregularEdgeNote: "Usa lo scenario prudente se il bordo è irregolare.",
    errSphere: "Inserisci un diametro della sfera maggiore di zero.",
    layerSingleCast: "Una sola colata se il prodotto lo consente",
    layerConfirmMass: "Verifica massa e spessore massimo",
    sphereDiameter: (p) => `Diametro della sfera: ${p.depth}.`,
    rawSphereVolume: (p) => `Volume grezzo della sfera: ${p.dual}.`,
    spruesMarginNote: "Usa un margine prudente per canali di colata, rifinitura e trabocco.",
    errCylinder: "Inserisci diametro e altezza del cilindro maggiori di zero.",
    layerStagedLiftsIfNeeded: (p) => `${p.n} colate successive se necessario`,
    cylinderDiameter: (p) => `Diametro del cilindro: ${p.depth}.`,
    filledHeight: (p) => `Altezza di riempimento: ${p.depth}.`,
    rawCylinderVolume: (p) => `Volume grezzo del cilindro: ${p.dual}.`,
    errCube: "Inserisci un lato del cubo maggiore di zero.",
    layerSingleCubeCast: "Cubo in una sola colata se il prodotto lo consente",
    cubeSide: (p) => `Lato del cubo: ${p.depth}.`,
    rawCubeVolume: (p) => `Volume grezzo del cubo: ${p.dual}.`,
    spruesBufferNote: "Aggiungi margine extra per canali di colata, trabocco e rifinitura.",
    errQuantity: "Inserisci una quantità maggiore di zero.",
    layerBudgetOnly: "Solo budget",
    budgetLiters: "Budget basato sui litri inseriti",
    budgetGallons: "Budget basato sui galloni inseriti",
    baseQuantity: (p) => `Quantità di base: ${p.volume}.`,
    budgetQuantity: (p) => `Quantità consigliata per il budget: ${p.volume}.`,
    kitSizesNote: "Confronta i formati di kit realmente in vendita con la raccomandazione arrotondata.",
    errConvert: "Inserisci un valore maggiore di zero da convertire.",
    converterSecondary: (p) => `${p.source} equivalgono a ${p.target}. Volume di miscela equivalente: ${p.dual}.`,
    returnToCalculator: "Torna a un calcolatore di progetto",
    conversionOnly: "Solo conversione",
    sourceValue: (p) => `Valore di partenza: ${p.source}.`,
    convertedTarget: (p) => `Valore convertito: ${p.target}.`,
    equivalentVolume: (p) => `Volume equivalente: ${p.dual}.`,
    converterNote: "Usa il valore convertito nel calcolatore adatto al tuo progetto."
  }
};

// 百分号前（德、法、西）和法语冒号前的空格换成不换行空格，避免符号单独折到下一行
function fixSpacing(value, locale) {
  const text = value.replace(/ %/g, "\u00a0%");
  return locale === "fr" ? text.replace(/ ([:;!?])/g, "\u00a0$1") : text;
}

// 按表单语言生成结果文案和数值格式。英文分支完全沿用原有格式函数，保证英文页输出不变；
// 其他语言用本地数字格式，并且以升为主：公制下只显示升，英制下显示“升 / 加仑”。
function createResultText({ locale = "en", numberLocale = "en-US", priceUnit = "gallon" } = {}) {
  const localized = locale !== "en" && Boolean(RESULT_TEXT[locale]);
  const table = localized ? RESULT_TEXT[locale] : RESULT_TEXT.en;
  const num = (value, digits = 2) => formatNumber(value, digits, localized ? numberLocale : "en-US");
  const plain = (value, digits) => new Intl.NumberFormat(numberLocale, { maximumFractionDigits: digits }).format(value);
  const liters = (cubicInches) => `${num(litersFromCubicInches(cubicInches))} L`;

  const t = (key, params = {}) => {
    const entry = table[key] ?? RESULT_TEXT.en[key];
    const value = typeof entry === "function" ? entry({ priceUnit, ...params }) : entry;
    return localized ? fixSpacing(value, locale) : value;
  };

  const volume = (cubicInches, unit) => {
    const ml = litersFromCubicInches(cubicInches) * 1000;
    if (ml > 0 && ml < 1000) return `${num(ml, ml < 0.1 ? 4 : 2)} mL`;
    if (!localized) return displayVolume(cubicInches, unit);
    return unit === "metric" ? liters(cubicInches) : `${num(gallonsFromCubicInches(cubicInches))} gal`;
  };

  const dual = (cubicInches, unit) => {
    const ml = litersFromCubicInches(cubicInches) * 1000;
    if (ml > 0 && ml < 1000) return `${volume(cubicInches, unit)} / ${num(cubicInches / CUBIC_INCHES_PER_FLUID_OUNCE)} US fl oz`;
    if (!localized) return displayVolumeDual(cubicInches);
    return unit === "metric" ? liters(cubicInches) : `${liters(cubicInches)} / ${num(gallonsFromCubicInches(cubicInches))} gal`;
  };

  return {
    localized,
    t,
    num,
    volume,
    dual,
    // 换算器的单位符号；本地化页面把 cu in 写成 in³
    unitLabel: (label) => (localized && label === "cu in" ? "in³" : label),
    // 主结果旁的换算值；公制的本地化页面主结果已经是升，不再重复
    equivalent: (cubicInches, unit) => {
      if (!localized) return dual(cubicInches, unit);
      return unit === "metric" ? "" : liters(cubicInches);
    },
    areaUnit: (unit, areaKind = "surface") => {
      if (!localized) return areaKind === "garage-floor" ? (unit === "metric" ? "sq m" : "sq ft") : unit === "metric" ? "sq cm" : "sq in";
      return areaKind === "garage-floor" ? (unit === "metric" ? "m²" : "ft²") : unit === "metric" ? "cm²" : "in²";
    },
    area(value, unit, areaKind = "surface") {
      if (!localized) return displayArea(value, unit, areaKind);
      return `${num(value)} ${this.areaUnit(unit, areaKind)}`;
    },
    // 公制下不足 1 cm 的厚度（多为涂层）按毫米显示，更符合欧洲用户的读法
    depth: (valueInches, unit) => {
      if (!localized) return displayDepth(valueInches, unit);
      if (unit !== "metric") return `${num(valueInches)} in`;
      const cm = valueInches * CM_PER_INCH;
      // 先按两位小数取整，避免 1 cm 因换算误差变成 0.99999 cm 而被显示成 10 mm
      return Number(cm.toFixed(2)) < 1 ? `${num(cm * 10)} mm` : `${num(cm)} cm`;
    },
    pct: (value) => (localized ? plain(value, 1) : formatNumber(value, 1)),
    rate: (value) => (localized ? plain(value, 2) : NUMBER_FORMAT.format(value)),
    money: (value, currency) => (Number.isFinite(value) ? formatMoney(value, numberLocale, currency) : t("addPrice")),
    split(recommendedCubicInches, unit, ratio) {
      if (!ratio) return t("splitUnknown");

      const totalParts = ratio.a + ratio.b;
      const partA = recommendedCubicInches * (ratio.a / totalParts);
      const partB = recommendedCubicInches * (ratio.b / totalParts);
      return t("split", { a: volume(partA, unit), b: volume(partB, unit), ratio: `${ratio.a}:${ratio.b}` });
    }
  };
}

function parseVolumeUnit(unit, density) {
  if (unit === "kilograms" || unit === "grams") {
    const massPerLiter = density * (unit === "grams" ? 1000 : 1);
    return {
      toCubicInches: n => cubicInchesFromLiters(n / massPerLiter),
      fromCubicInches: n => litersFromCubicInches(n) * massPerLiter,
      label: unit === "grams" ? "g" : "kg"
    };
  }
  switch (unit) {
    case "gallons":
      return {
        toCubicInches: (value) => cubicInchesFromGallons(value),
        fromCubicInches: (value) => gallonsFromCubicInches(value),
        label: "gal"
      };
    case "quarts":
      return {
        toCubicInches: (value) => value * CUBIC_INCHES_PER_QUART,
        fromCubicInches: (value) => value / CUBIC_INCHES_PER_QUART,
        label: "qt"
      };
    case "fluidOunces":
      return {
        toCubicInches: (value) => value * CUBIC_INCHES_PER_FLUID_OUNCE,
        fromCubicInches: (value) => value / CUBIC_INCHES_PER_FLUID_OUNCE,
        label: "fl oz"
      };
    case "liters":
      return {
        toCubicInches: (value) => cubicInchesFromLiters(value),
        fromCubicInches: (value) => litersFromCubicInches(value),
        label: "L"
      };
    case "cm3":
    case "milliliters":
      return {
        toCubicInches: (value) => cubicInchesFromLiters(value / 1000),
        fromCubicInches: (value) => litersFromCubicInches(value) * 1000,
        label: unit === "cm3" ? "cm³" : "mL"
      };
    case "cubicInches":
      return {
        toCubicInches: (value) => value,
        fromCubicInches: (value) => value,
        label: "cu in"
      };
    default:
      throw new Error("Choose a supported volume unit.");
  }
}

const FORM_TEXT_REPLACEMENTS = {
  de: {
    Length: "Länge",
    Width: "Breite",
    Depth: "Tiefe",
    Diameter: "Durchmesser",
    Thickness: "Schichtdicke",
    Height: "Höhe",
    "Side length": "Kantenlänge",
    "Target depth": "Zieltiefe",
    "Average width": "Durchschnittsbreite",
    "Max layer depth": "Max. Schichtdicke",
    "Total depth": "Gesamttiefe",
    "Coverage / gallon": "Reichweite pro L",
    "Segment": "Segment",
    "width": "Breite",
    "sq m": "m²",
    "sq ft": "sq ft"
  },
  fr: {
    Length: "Longueur",
    Width: "Largeur",
    Depth: "Profondeur",
    Diameter: "Diamètre",
    Thickness: "Épaisseur",
    Height: "Hauteur",
    "Side length": "Côté",
    "Target depth": "Profondeur cible",
    "Average width": "Largeur moyenne",
    "Max layer depth": "Épaisseur max.",
    "Total depth": "Profondeur totale",
    "Coverage / gallon": "Rendement par L",
    "Segment": "Segment",
    "width": "largeur",
    "sq m": "m²",
    "sq ft": "sq ft"
  },
  "pt-BR": {
    Length: "Comprimento",
    Width: "Largura",
    Depth: "Profundidade",
    Diameter: "Diâmetro",
    Thickness: "Espessura",
    Height: "Altura",
    "Side length": "Lado",
    "Target depth": "Profundidade alvo",
    "Average width": "Largura média",
    "Max layer depth": "Camada máxima",
    "Total depth": "Profundidade total",
    "Coverage / gallon": "Rendimento por L",
    "Segment": "Segmento",
    "width": "largura",
    "sq m": "m²",
    "sq ft": "sq ft"
  },
  es: {
    Length: "Largo",
    Width: "Ancho",
    Depth: "Profundidad",
    Diameter: "Diámetro",
    Thickness: "Espesor",
    Height: "Altura",
    "Side length": "Lado",
    "Target depth": "Profundidad objetivo",
    "Average width": "Ancho medio",
    "Max layer depth": "Capa máxima",
    "Total depth": "Profundidad total",
    "Coverage / gallon": "Rendimiento por L",
    "Segment": "Segmento",
    "width": "ancho",
    "sq m": "m²",
    "sq ft": "sq ft"
  },
  it: {
    Length: "Lunghezza",
    Width: "Larghezza",
    Depth: "Profondità",
    Diameter: "Diametro",
    Thickness: "Spessore",
    Height: "Altezza",
    "Side length": "Lato",
    "Target depth": "Profondità target",
    "Average width": "Larghezza media",
    "Max layer depth": "Strato massimo",
    "Total depth": "Profondità totale",
    "Coverage / gallon": "Resa per L",
    "Segment": "Segmento",
    "width": "larghezza",
    "sq m": "m²",
    "sq ft": "sq ft"
  }
};

function applyFormTranslations(form) {
  const replacements = FORM_TEXT_REPLACEMENTS[form.dataset.locale || "en"];
  if (!replacements) return;

  const ordered = Object.entries(replacements).sort((a, b) => b[0].length - a[0].length);
  form.querySelectorAll(".field span, .check span").forEach((node) => {
    let value = node.textContent || "";
    ordered.forEach(([source, target]) => {
      value = value.split(source).join(target);
    });
    node.textContent = value;
  });
}

function setFieldLabel(form, name, label) {
  const field = form.querySelector(`[name="${name}"]`)?.closest(".field");
  const span = field?.querySelector("span");
  if (span) span.textContent = label;
}

function setSegmentLabels(form, unit) {
  const suffix = unit === "metric" ? "cm" : "in";
  form.querySelectorAll(".field--segment span").forEach((label, index) => {
    label.textContent = form.dataset.locale === "en" ? `Segment ${index + 1} width (${suffix})` : `${toolText(form.dataset.locale,"Width")} ${index+1} (${suffix})`;
  });
}

function convertLinearInputs(form, toUnit) {
  const fields = ["length", "width", "depth", "depthRound", "diameter", "diameterSphere", "sideLength", "avgWidth", "maxDepth", ...Object.keys(COUNTERTOP_DIMENSIONS)];
  const factor = toUnit === "metric" ? CM_PER_INCH : 1 / CM_PER_INCH;

  fields.forEach((name) => {
    const input = form.querySelector(`[name="${name}"]`);
    if (!input || !input.value) return;
    input.value = roundForInput(toNumber(input.value) * factor);
  });

  form.querySelectorAll('input[name^="segmentWidth"]').forEach((input) => {
    if (!input.value) return;
    input.value = roundForInput(toNumber(input.value) * factor);
  });
}

function convertGarageFloorInputs(form, toUnit) {
  const linearFactor = toUnit === "metric" ? 1 / FEET_PER_METER : FEET_PER_METER;
  const areaFactor = toUnit === "metric" ? 1 / SQUARE_FEET_PER_SQUARE_METER : SQUARE_FEET_PER_SQUARE_METER;

  ["length", "width"].forEach((name) => {
    const input = form.querySelector(`[name="${name}"]`);
    if (!input || !input.value) return;
    input.value = roundForInput(toNumber(input.value) * linearFactor);
  });

  for (const name of ["coverageRate", "floorArea"]) {
    const input = form.querySelector(`[name="${name}"]`);
    if (input?.value) input.value = roundForInput(toNumber(input.value) * areaFactor);
  }
}

function updateUnitLabels(form) {
  const type = form.dataset.calculatorType;
  const unit = form.querySelector('[name="unit"]')?.value;
  const areaUnit = form.querySelector('[name="areaUnit"]')?.value;
  if (areaUnit) setFieldLabel(form, "otherCost", `${planningMessage({ locale: form.dataset.locale }, "otherCost")} (${areaUnit === "sqm" ? "m²" : "ft²"})`);

  if (!unit) return;

  if (type === "garage-floor") {
    const linearSuffix = unit === "metric" ? "m" : "ft";
    const areaSuffix = unit === "metric" ? "m²" : "ft²";
    const volumeSuffix = form.dataset.priceUnit === "liter" ? "L" : "US gal";
    setFieldLabel(form, "length", `Length (${linearSuffix})`);
    setFieldLabel(form, "width", `Width (${linearSuffix})`);
    setFieldLabel(form, "floorArea", `Floor area (${areaSuffix})`);
    setFieldLabel(form, "coverageRate", `${planningMessage({ locale: form.dataset.locale }, "coverage")} (${areaSuffix} / ${volumeSuffix})`);
    applyFormTranslations(form);
    return;
  }

  const linearSuffix = unit === "metric" ? "cm" : "in";
  const labelMaps = {
    coating: { length: "Length", width: "Width", diameter: "Diameter" },
    countertop: { length: "Length", width: "Width", diameter: "Diameter", ...COUNTERTOP_DIMENSIONS },
    "area-cost": { length: "Length", width: "Width", diameter: "Diameter" },
    coaster: { length: "Length", width: "Width", diameter: "Diameter", depth: "Depth" },
    mold: { length: "Length", width: "Width", diameter: "Diameter", depth: "Depth", depthRound: "Depth" },
    dice: { length: "Side length" },
    coverage: {
      length: "Length",
      width: "Width",
      depth: "Thickness"
    },
    river: {
      length: "Length",
      depth: "Target depth",
      avgWidth: "Average width"
    },
    "deep-pour": {
      length: "Length",
      width: "Width",
      depth: "Total depth",
      maxDepth: "Max layer depth"
    },
    surface: {
      length: "Length",
      width: "Width",
      depth: "Thickness"
    },
    round: {
      diameter: "Diameter",
      depth: "Depth"
    },
    sphere: {
      diameter: "Diameter"
    },
    cylinder: {
      diameter: "Diameter",
      depth: "Height"
    },
    cube: {
      length: "Side length"
    },
    default: {
      length: "Length",
      width: "Width",
      depth: "Depth",
      depthRound: "Depth",
      diameterSphere: "Diameter",
      sideLength: "Side length",
      diameter: "Diameter",
      avgWidth: "Average width",
      maxDepth: "Max layer depth"
    }
  };

  const labelMap = labelMaps[type] || labelMaps.default;
  Object.entries(labelMap).forEach(([name, baseLabel]) => {
    setFieldLabel(form, name, `${toolText(form.dataset.locale,baseLabel)} (${linearSuffix})`);
  });
  setFieldLabel(form, "maxDepth", `${planningMessage({ locale: form.dataset.locale }, "maxDepth")} (${linearSuffix})`);

  setSegmentLabels(form, unit);
  applyFormTranslations(form);
}

function serializeFields(container, data, { skipBudgetZones = false } = {}) {
  container.querySelectorAll("input, select, textarea").forEach((element) => {
    if (!element.name || element.disabled) return;
    if (skipBudgetZones && element.closest("[data-budget-zone]")) return;
    data.fieldLabels[element.name] = element.closest(".field")?.querySelector("span")?.textContent || element.closest(".instant-number")?.firstChild.textContent.trim() || element.name;
    if (element.type === "checkbox") {
      data[element.name] = element.checked;
      return;
    }

    data[element.name] = element.value;
  });
  return data;
}

function serializeForm(form) {
  const data = serializeFields(form, {
    locale: form.dataset.locale || "en",
    numberLocale: form.dataset.numberLocale || "en-US",
    currency: form.dataset.currency || "USD",
    priceUnit: form.dataset.priceUnit || "gallon",
    fieldLabels: {}
  }, { skipBudgetZones: form.dataset.calculatorType === "floor-budget" });
  const zones = form.querySelectorAll("[data-budget-zone]");
  if (zones.length) data.zones = [...zones].map((zone) => serializeFields(zone, { fieldLabels: {} }));
  return data;
}

function buildBreakdown(items) {
  return items.filter(Boolean);
}

const LOCAL_PRODUCT_COPY = {
  de: {
    coverage: ["Tisch- oder Beschichtungsharz", "Nutze ein Harz für dünne Beschichtungen", "Diese Schätzung passt zu einer flachen Beschichtung. Prüfe ein Produkt mit passender Reichweite, Topfzeit und Schichtdicke."],
    floor: ["Bodenbeschichtungssystem", "Nutze ein Bodenbeschichtungssystem", "Bodenprojekte hängen von Reichweite, Untergrund und Schichten ab. Vergleiche Systeme nach Herstellerangabe."],
    casting: ["Gießharz", "Nutze ein Gießharz", "Die Tiefe passt eher zu einem Guss. Prüfe maximale Schichtdicke und Wärmeentwicklung vor dem Kauf."],
    general: ["Allzweck- oder Beschichtungsharz", "Nutze ein passendes Epoxidharz", "Die Menge ist eine Einkaufsbasis. Entscheidend sind Produktklasse, Datenblatt und realistische Reserve."],
    cost: ["Budgetplanung", "Budget mit dieser Menge prüfen", "Übertrage die Menge in ein realistisches Budget. Vergleiche danach echte Gebindegrößen, Reichweitenangaben und Reserve mit dieser Schätzung."],
    converter: ["Zurück zu einem Projektrechner", "Erst umrechnen, dann zum Projektrechner", "Die Umrechnung ist nur ein Teil der Entscheidung. Wechsle danach zum passenden Rechner für Fläche, Guss oder Boden."]
  },
  fr: {
    coverage: ["Résine de revêtement", "Utiliser une résine de revêtement", "Cette estimation correspond à une application mince. Vérifiez le rendement, le temps de travail et l’épaisseur maximale."],
    floor: ["Système de sol époxy", "Utiliser un système pour sol", "Un sol dépend du rendement, du support et du nombre de couches. Comparez les systèmes avec les données fabricant."],
    casting: ["Résine de coulée", "Utiliser une résine de coulée", "La profondeur ressemble à une coulée. Vérifiez l’épaisseur maximale et le risque d’échauffement."],
    general: ["Résine époxy adaptée", "Choisir le bon type de résine", "La quantité est une base d’achat. Le produit, la fiche technique et la marge restent déterminants."],
    cost: ["Planification du budget", "Tester le budget avec cette quantité", "Transformez la quantité en budget réaliste. Comparez ensuite les formats de kits, les rendements annoncés et la marge avec cette estimation."],
    converter: ["Revenir à un calculateur de projet", "Convertir, puis revenir au calculateur", "La conversion n’est qu’une partie de la décision. Passez ensuite au calculateur adapté : surface, coulée ou sol."]
  },
  "pt-BR": {
    coverage: ["Resina de revestimento", "Use resina para camada fina", "A estimativa combina com revestimento fino. Confira rendimento, tempo de trabalho e espessura máxima."],
    floor: ["Sistema de piso epóxi", "Use sistema próprio para piso", "Piso depende de rendimento, preparo do concreto e demãos. Compare sistemas pela ficha do fabricante."],
    casting: ["Resina de alta espessura", "Use resina epóxi de alta espessura", "A profundidade pede resina de alta espessura. Confira a espessura máxima por camada e o aquecimento antes de comprar."],
    general: ["Resina epóxi adequada", "Escolha o tipo certo de resina", "A quantidade é base de compra. Produto, ficha técnica e sobra realista continuam essenciais."],
    cost: ["Planejamento de orçamento", "Teste o orçamento com esta quantidade", "Transforme a quantidade em um orçamento realista. Depois compare tamanhos reais de kit, rendimento informado e sobra com esta estimativa."],
    converter: ["Voltar para uma calculadora de projeto", "Converta e volte para a calculadora", "A conversão é só parte da decisão. Depois use a calculadora certa para revestimento, alta espessura ou piso."]
  },
  es: {
    coverage: ["Resina de recubrimiento", "Usa resina para capa fina", "La estimación encaja con recubrimiento fino. Revisa rendimiento, tiempo de trabajo y espesor máximo."],
    floor: ["Sistema de suelo epoxi", "Usa un sistema para suelo", "El suelo depende de rendimiento, soporte y capas. Compara sistemas con datos del fabricante."],
    casting: ["Resina de colada", "Usa resina de colada", "La profundidad parece una colada. Revisa espesor máximo y riesgo de calentamiento."],
    general: ["Resina epoxi adecuada", "Elige el tipo correcto de resina", "La cantidad es una base de compra. Producto, ficha técnica y margen siguen siendo clave."],
    cost: ["Planificación del presupuesto", "Comprueba el presupuesto con esta cantidad", "Convierte la cantidad en un presupuesto realista. Después compara tamaños reales de kit, rendimiento declarado y margen con esta estimación."],
    converter: ["Volver a una calculadora de proyecto", "Convierte y vuelve a la calculadora", "La conversión es solo una parte de la decisión. Después usa la calculadora adecuada para superficie, colada o suelo."]
  },
  it: {
    coverage: ["Resina da rivestimento", "Usa una resina per strato sottile", "La stima è adatta a un rivestimento sottile. Verifica resa, tempo di lavoro e spessore massimo."],
    floor: ["Sistema per pavimento epossidico", "Usa un sistema per pavimento", "Il pavimento dipende da resa, supporto e strati. Confronta i sistemi con i dati del produttore."],
    casting: ["Resina da colata", "Usa una resina da colata", "La profondità sembra una colata. Verifica spessore massimo e rischio di surriscaldamento."],
    general: ["Resina epossidica adatta", "Scegli il tipo corretto di resina", "La quantità è una base di acquisto. Prodotto, scheda tecnica e margine restano decisivi."],
    cost: ["Pianificazione del budget", "Verifica il budget con questa quantità", "Trasforma la quantità in un budget realistico. Poi confronta formati reali dei kit, rese dichiarate e margine con questa stima."],
    converter: ["Torna a un calcolatore di progetto", "Converti, poi torna al calcolatore", "La conversione è solo una parte della decisione. Poi usa il calcolatore adatto a superficie, colata o pavimento."]
  }
};

function localProductKey(type, depthInches) {
  if (type === "garage-floor") return "floor";
  if (["coverage", "surface", "round"].includes(type)) return "coverage";
  if (["sphere", "cylinder", "cube", "river", "deep-pour"].includes(type)) return "casting";
  if (type === "cost" || type === "converter") return type;
  if (type === "void-fill") return depthInches > 1 ? "casting" : "general";
  return depthInches > 0.75 ? "casting" : "general";
}

// 本地化页面用当地语言的产品文案，A/B 配比沿用英文规则，保证各语言的计算一致
function productRecommendation(type, depthInches, recommendedCubicInches, locale = "en") {
  const base = englishProductRecommendation(type, depthInches, recommendedCubicInches);
  const copy = LOCAL_PRODUCT_COPY[locale];
  if (!copy) return base;
  const [label, heading, body] = copy[localProductKey(type, depthInches)].map((text) => fixSpacing(text, locale));
  return { label, heading, copy: body, ratio: base.ratio };
}

function formatOrderAmount(totalGallons) {
  if (totalGallons < 0.25) {
    const ml = Math.round(totalGallons * 3785.411784);
    const flOz = formatNumber(totalGallons * 128, 1);
    return `${ml.toLocaleString("en-US")} mL (${flOz} fl oz)`;
  }
  return `${formatNumber(totalGallons)} gallons`;
}

function englishProductRecommendation(type, depthInches, recommendedCubicInches) {
  const totalGallons = gallonsFromCubicInches(recommendedCubicInches);
  const orderAmount = formatOrderAmount(totalGallons);

  switch (type) {
    case "coverage":
    case "surface":
    case "round":
      return {
        label: "Table-top / flood coat epoxy",
        heading: "Use a table-top or flood-coat epoxy",
        copy: `This estimate behaves like a shallow surface application. Start by comparing coating-style products that can realistically cover about ${orderAmount} mixed.`,
        ratio: { a: 1, b: 1 }
      };
    case "sphere":
    case "cylinder":
    case "cube":
      return {
        label: "Casting epoxy",
        heading: "Use a casting epoxy for mold work",
        copy: `This estimate behaves like a mold or casting project. Compare casting-friendly products around ${orderAmount} mixed and confirm the product depth and mass limits before pouring.`,
        ratio: depthInches > 1 ? { a: 2, b: 1 } : { a: 1, b: 1 }
      };
    case "river":
      if (depthInches > 0.5) {
        return {
          label: "Deep-pour casting epoxy",
          heading: "Use a deep-pour casting epoxy",
          copy: `The target depth and irregular geometry fit a casting workflow better than a flood coat. Compare deep-pour products around ${orderAmount} mixed and confirm the pour-depth limit before you choose one.`,
          ratio: { a: 2, b: 1 }
        };
      }

      return {
        label: "General casting epoxy",
        heading: "Use a casting epoxy for shallow river work",
        copy: `The shape is irregular, but the depth is still modest. A casting epoxy or low-exotherm resin is the safest starting point around ${orderAmount} mixed.`,
        ratio: { a: 1, b: 1 }
      };
    case "deep-pour":
      return {
        label: "Deep-pour casting epoxy",
        heading: "Use a deep-pour casting epoxy",
        copy: `This project needs a resin built for thick sections and staged lifts. Build around ${orderAmount} mixed and verify the maximum lift depth on the technical sheet.`,
        ratio: { a: 2, b: 1 }
      };
    case "garage-floor":
      return {
        label: "Floor coating system",
        heading: "Use a floor coating system, not a table-top resin",
        copy: "Floor jobs depend on coverage rate, substrate prep, and coat count more than cavity geometry. Compare floor-coating systems by published coverage and planned coat count.",
        ratio: null
      };
    case "void-fill":
      return {
        label: depthInches > 1 ? "Casting epoxy for void fills" : "Detail fill epoxy",
        heading: depthInches > 1 ? "Use a casting epoxy for deeper voids" : "Use a small-batch detail or fill epoxy",
        copy: "This estimate is for localized fill work. Plan a little extra if you expect to overfill and sand the surface flush.",
        ratio: depthInches > 1 ? { a: 2, b: 1 } : { a: 1, b: 1 }
      };
    case "cost":
      return {
        label: "Budget planning",
        heading: "Use this page to pressure-test the budget",
        copy: "Translate the volume plan into a realistic budget range. The next step is to compare actual kit sizes, coverage claims, and waste assumptions against this estimate.",
        ratio: null
      };
    case "converter":
      return {
        label: "Return to a scenario page",
        heading: "Use the conversion, then return to a project calculator",
        copy: "A clean conversion is only part of the decision. Move back to a river table, coverage, or deep-pour page once the units are clear.",
        ratio: null
      };
    case "general":
    case "volume":
    default:
      if (depthInches > 0.75) {
        return {
          label: "Casting epoxy",
          heading: "Use a casting epoxy for thicker pours",
          copy: "The estimated depth points toward a casting workflow rather than a simple surface coat. Confirm the resin can handle the depth you intend to pour.",
          ratio: { a: 2, b: 1 }
        };
      }

      return {
        label: "General-purpose epoxy",
        heading: "Use a general-purpose or table-top epoxy",
        copy: "The estimate fits a shallow pour or coating-style job. Start with surface-friendly products and compare the recommendation against real product limits.",
        ratio: { a: 1, b: 1 }
      };
  }
}

function planningMessage(data, key, values) {
  return plannerText(data.locale || "en", key, values);
}

const NUMERIC_FIELDS = new Set([
  "length", "width", "depth", "depthRound", "diameter", "diameterSphere", "sideLength", "avgWidth", "maxDepth", "maxBatchLiters", "maxLayerLiters",
  "wastePct", "edgePct", "seepagePct", "sealPct", "conservativePct", "pricePerGallon", "quantity",
  "coats", "count", "coverageRate", "surfaceArea", "thickness", "capacityMl", "kitSize", "ratioA", "ratioB",
  "resinMl", "resinPrice", "supplies", "packaging", "laborHours", "hourlyRate", "overhead", "failurePct",
  "feePct", "fixedFee", "marginPct", "otherCost", "flakeRate", "packageLb", "packagePrice", "wetFilm", "solidsPct",
  "kitsOnHand", "availableKitSize", "kitCoverageRate", "coatingQuote", "prepQuote", "jobMinimum", "floorArea",
  "moldCapacity2", "moldCapacity3", "moldCount2", "moldCount3", ...Object.keys(COUNTERTOP_DIMENSIONS)
]);

function validatePlanningInputs(data) {
  for (const [name, value] of Object.entries(data)) {
    if (!NUMERIC_FIELDS.has(name) && !/^segmentWidth\d+$/.test(name)) continue;
    const field = data.fieldLabels?.[name] || name;
    if (value === "" || value === undefined || value === null) {
      if (["count", "coats"].includes(name)) throw new Error(planningMessage(data, "invalidCount", { field }));
      continue;
    }
    const number = Number(value);
    if (!Number.isFinite(number) || number < 0) {
      throw new Error(planningMessage(data, "invalidNumber", { field }));
    }
    if (name.endsWith("Pct") && number > 100) {
      throw new Error(planningMessage(data, "invalidPercent", { field }));
    }
    if (["count", "coats", "kitsOnHand", "moldCount2", "moldCount3"].includes(name) && (!Number.isSafeInteger(number) || number < 1)) {
      throw new Error(planningMessage(data, "invalidCount", { field }));
    }
  }
}

function positiveInput(data, name) {
  const value = Number(data[name]);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(planningMessage(data, "positive", { field: data.fieldLabels?.[name] || name }));
  }
  return value;
}

function productLayerPlan(data, depthInches, rawCubicInches) {
  const parts = [];
  if (data.maxDepth !== "" && data.maxDepth !== undefined) {
    const limit = toInches(positiveInput(data, "maxDepth"), data.unit || "imperial");
    if (depthInches > 0) parts.push(planningMessage(data, "layers", { count: Math.max(1, Math.ceil(depthInches / limit - 1e-12)) }));
  }
  if (data.maxBatchLiters !== "" && data.maxBatchLiters !== undefined) {
    const limit = positiveInput(data, "maxBatchLiters");
    parts.push(planningMessage(data, "batches", { count: Math.max(1, Math.ceil(litersFromCubicInches(rawCubicInches) / limit - 1e-12)) }));
  }
  return parts.join(" · ") || planningMessage(data, "layersUnknown");
}

function splitRatio(quantity, a, b) {
  const scale = Math.max(a, b);
  const scaledA = a / scale;
  const scaledB = b / scale;
  const total = scaledA + scaledB;
  return [quantity * (scaledA / total), quantity * (scaledB / total)];
}

function productMixSplit(data, quantity, unit, text) {
  if (!data.mixRatio || data.mixRatio === "unknown") return planningMessage(data, "ratioUnknown");
  if (data.ratioBasis === "weight") return planningMessage(data, "weightRatio");
  let a, b;
  if (data.mixRatio === "custom") {
    a = positiveInput(data, "ratioA");
    b = positiveInput(data, "ratioB");
  } else {
    if (!["1:1", "2:1", "3:1"].includes(data.mixRatio)) throw new Error(planningMessage(data, "ratioUnknown"));
    [a, b] = data.mixRatio.split(":").map(Number);
  }
  const [partA, partB] = splitRatio(quantity, a, b);
  return planningMessage(data, "split", { a: text.volume(partA, unit), b: text.volume(partB, unit), ratio: `${a}:${b}` });
}

function roundUpCount(quantity, capacity) {
  return Math.max(1, Math.ceil(quantity / capacity - 1e-12));
}

function finalizeResult({
  type,
  unit,
  rawCubicInches,
  recommendedCubicInches,
  conservativeCubicInches,
  pricePerGallon,
  breakdown,
  depthInches,
  layersText,
  secondary,
  splitTextOverride,
  costTextOverride,
  compareStandard,
  compareConservative,
  compareProduct,
  locale = "en",
  numberLocale = "en-US",
  currency = "USD",
  priceUnit = "gallon",
  sourceData = {}
}) {
  const text = createResultText({ locale, numberLocale, priceUnit });
  const count = sourceData.count === undefined ? 1 : positiveInput(sourceData, "count");
  rawCubicInches *= count;
  recommendedCubicInches *= count;
  conservativeCubicInches *= count;
  if (![rawCubicInches, recommendedCubicInches, conservativeCubicInches].every(n => Number.isFinite(n) && n > 0)) {
    throw new Error(planningMessage(sourceData, "invalidNumber", { field: planningMessage(sourceData, "quantity") }));
  }
  if (count !== 1) breakdown.push(planningMessage(sourceData, "pieces", { count: text.num(count, 0) }));
  if (type === "general" || (type === "volume" && sourceData.moldMethod !== "capacity")) {
    breakdown.push(text.t("recommendedOrder", { volume: text.volume(recommendedCubicInches, unit) }));
  }
  const { ratio: unusedCategoryRatio, ...product } = productRecommendation(type, depthInches, recommendedCubicInches, locale);
  const projectedCost =
    Number.isFinite(pricePerGallon) && pricePerGallon > 0
      ? (priceUnit === "liter" ? litersFromCubicInches(recommendedCubicInches) : gallonsFromCubicInches(recommendedCubicInches)) * pricePerGallon
      : Number.NaN;

  let kitText = planningMessage(sourceData, "kitUnknown");
  let kits;
  if (sourceData.kitSize !== "" && sourceData.kitSize !== undefined) {
    const kitSize = positiveInput(sourceData, "kitSize");
    const kitVolume = sourceData.kitUnit === "gallons" ? cubicInchesFromGallons(kitSize) : cubicInchesFromLiters(kitSize);
    kits = roundUpCount(recommendedCubicInches, kitVolume);
    if (!Number.isSafeInteger(kits) || !Number.isFinite(kits * kitVolume)) throw new Error(planningMessage(sourceData, "invalidNumber", { field: planningMessage(sourceData, "kitCount") }));
    kitText = planningMessage(sourceData, "kitPlan", { count: text.num(kits), size: text.volume(kitVolume, unit), total: text.volume(kits * kitVolume, unit) });
  }
  return {
    rawLiters: litersFromCubicInches(rawCubicInches),
    recommendedLiters: litersFromCubicInches(recommendedCubicInches),
    projectedCost,
    kits,
    kitText,
    primary: text.volume(recommendedCubicInches, unit),
    secondary: secondary || text.t("secondaryDefault", { equivalent: text.equivalent(recommendedCubicInches, unit) }),
    rawText: text.dual(rawCubicInches, unit),
    splitText: splitTextOverride || productMixSplit(sourceData, recommendedCubicInches, unit, text),
    costText: costTextOverride || text.money(projectedCost, currency),
    layersText: ["cost", "garage-floor"].includes(type) ? layersText : productLayerPlan(sourceData, depthInches, rawCubicInches),
    breakdown,
    standardText: compareStandard || text.volume(recommendedCubicInches, unit),
    conservativeText: compareConservative || text.volume(conservativeCubicInches, unit),
    productText: compareProduct || product.label,
    product
  };
}

function requirePositive(fields, message) {
  if (fields.some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new Error(message);
  }
}

function measuredSegmentWidths(data) {
  return Object.entries(data)
    .filter(([key, value]) => /^segmentWidth\d+$/.test(key) && value != null && value !== "")
    .map(([, value]) => Number(value));
}

function computeGeneral(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const shape = data.shape || "rectangle";

  let rawCubicInches;
  let depthInches;
  let shapeCopy;

  if (shape === "round") {
    const diameter = toInches(toNumber(data.diameter), unit);
    depthInches = toInches(toNumber(data.depthRound), unit);
    requirePositive([diameter, depthInches], text.t("errDiameterDepth"));
    rawCubicInches = volumeFromRound(diameter, depthInches);
    shapeCopy = text.t("shapeRound");
  } else if (shape === "sphere") {
    const diameter = toInches(toNumber(data.diameterSphere), unit);
    depthInches = diameter;
    requirePositive([diameter], text.t("errSphere"));
    rawCubicInches = volumeFromSphere(diameter);
    shapeCopy = ({"pt-BR":"esfera",es:"esfera"})[data.locale] || "sphere";
  } else if (shape === "cube") {
    const side = toInches(toNumber(data.sideLength), unit);
    depthInches = side;
    requirePositive([side], text.t("errCube"));
    rawCubicInches = side ** 3;
    shapeCopy = ({"pt-BR":"cubo",es:"cubo"})[data.locale] || "cube";
  } else {
    const length = toInches(toNumber(data.length), unit);
    const width = toInches(toNumber(data.width), unit);
    depthInches = toInches(toNumber(data.depth), unit);
    requirePositive([length, width, depthInches], text.t("errLengthWidthDepth"));
    rawCubicInches = volumeFromRectangle(length, width, depthInches);
    shapeCopy = text.t("shapeRectangle");
  }

  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.08);
  const layersText =
    depthInches <= 0.25
      ? text.t("layerShallowPour")
      : depthInches <= 2
        ? text.t("layerSingleLift")
        : text.t("layerStagedLifts", { n: Math.ceil(depthInches / 2) });

  return finalizeResult({
    ...runtime,
    type: "general",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    layersText,
    breakdown: buildBreakdown([
      text.t("rawVolumeShape", { shape: shapeCopy, dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      text.t("conservativeNote")
    ])
  });
}

function computeCoverage(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const lengthInput = toNumber(data.length);
  const widthInput = toNumber(data.width);
  const depthInput = toNumber(data.depth);
  requirePositive([lengthInput, widthInput, depthInput], text.t("errSurface"));

  const lengthInches = toInches(lengthInput, unit);
  const widthInches = toInches(widthInput, unit);
  const depthInches = toInches(depthInput, unit);
  const area = lengthInput * widthInput;
  const edgeSoakPct = depthInches <= 0.125 ? 4 : 6;
  const rawCubicInches = volumeFromRectangle(lengthInches, widthInches, depthInches);
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100 + edgeSoakPct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + edgeSoakPct / 100 + 0.05);
  const layersText = depthInches <= 0.125 ? text.t("layerFloodCoat") : text.t("layerThickCoat");

  return finalizeResult({
    ...runtime,
    type: "coverage",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    layersText,
    secondary: text.t("secondaryCoverage", { area: text.area(area, unit), depth: text.depth(depthInches, unit) }),
    breakdown: buildBreakdown([
      text.t("surfaceArea", { area: text.area(area, unit) }),
      text.t("rawAtThickness", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      text.t("edgeSoak", { pct: edgeSoakPct })
    ])
  });
}

function computeVolume(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const shape = data.shape || "rectangle";

  let rawCubicInches;
  let depthInches;
  let detailLine;

  if (shape === "round") {
    const diameter = toInches(toNumber(data.diameter), unit);
    depthInches = toInches(toNumber(data.depthRound), unit);
    requirePositive([diameter, depthInches], text.t("errDiameterDepth"));
    rawCubicInches = volumeFromRound(diameter, depthInches);
    detailLine = text.t("volumeRound", { depth: text.depth(depthInches, unit) });
  } else {
    const length = toInches(toNumber(data.length), unit);
    const width = toInches(toNumber(data.width), unit);
    depthInches = toInches(toNumber(data.depth), unit);
    requirePositive([length, width, depthInches], text.t("errLengthWidthDepth"));
    rawCubicInches = volumeFromRectangle(length, width, depthInches);
    detailLine = text.t("volumeRect", { depth: text.depth(depthInches, unit) });
  }

  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.08);

  return finalizeResult({
    ...runtime,
    type: "volume",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    layersText: depthInches <= 2 ? text.t("layerSingleLift") : text.t("layerStagedLifts", { n: Math.ceil(depthInches / 2) }),
    breakdown: buildBreakdown([
      detailLine,
      text.t("rawVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) })
    ])
  });
}

function computeRiver(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const lengthInput = toNumber(data.length);
  const depthInput = toNumber(data.depth);
  requirePositive([lengthInput, depthInput], text.t("errRiver"));

  const lengthInches = toInches(lengthInput, unit);
  const depthInches = toInches(depthInput, unit);
  const mode = data.riverMode || "quick";
  const seepagePct = data.includeSeepage ? toNumber(data.seepagePct ?? 8) : 0;
  const sealPct = data.includeSeal ? toNumber(data.sealPct ?? 5) : 0;

  let rawCubicInches;
  let modeLine;

  if (mode === "segment") {
    const widths = measuredSegmentWidths(data).map(value => toInches(value, unit));
    if (!widths.some(width => width > 0)) throw new Error(text.t("errSegments"));
    const segmentLength = lengthInches / widths.length;
    rawCubicInches = widths.reduce(
      (sum, width) => sum + volumeFromRectangle(segmentLength, width, depthInches),
      0
    );
    modeLine = text.t("riverSegmentMode", { n: widths.length, length: text.depth(lengthInches, unit) });
  } else {
    const avgWidthInput = toNumber(data.avgWidth);
    requirePositive([avgWidthInput], text.t("errAvgWidth"));
    const avgWidthInches = toInches(avgWidthInput, unit);
    rawCubicInches = volumeFromRectangle(lengthInches, avgWidthInches, depthInches);
    modeLine = text.t("riverQuickMode", { width: text.depth(avgWidthInches, unit) });
  }

  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100 + seepagePct / 100 + sealPct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + seepagePct / 100 + sealPct / 100 + 0.08);
  const result = finalizeResult({
    ...runtime,
    type: "river",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    breakdown: buildBreakdown([
      modeLine,
      text.t("rawRiverVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      seepagePct ? text.t("seepage", { pct: seepagePct }) : "",
      sealPct ? text.t("sealCoat", { pct: sealPct }) : ""
    ])
  });
  return completePourPlan(result, data, depthInches, text);
}

function pourSchedule(data, depthInches, rawLiters, text) {
  const t = key => toolText(data.locale,key);
  const local = data.locale && data.locale !== "en";
  const note = t("Check layer and batch limits, minimums and recoat conditions.");
  const maxDepth = data.maxDepth == null || data.maxDepth === "" ? null : toInches(positiveInput(data, "maxDepth"), data.unit);
  const layerVolume = data.maxLayerLiters == null || data.maxLayerLiters === "" ? null : positiveInput(data, "maxLayerLiters");
  const batchLimit = data.maxBatchLiters == null || data.maxBatchLiters === "" ? null : positiveInput(data, "maxBatchLiters");
  if (maxDepth === null && layerVolume === null) {
    if (batchLimit === null) return {};
    const minimumBatches = roundUpCount(rawLiters, batchLimit);
    if (!Number.isSafeInteger(minimumBatches)) throw new Error("Enter a batch limit that fits this project size.");
    return { layersText: local ? `${t("Lower bound")} · ${t("Mixing batches")} ≥ ${text.num(minimumBatches,0)} · ${note}` : `At least ${text.num(minimumBatches, 0)} mixing batches by volume. Enter a layer limit to count them by lift.` };
  }
  const metric = data.unit === "metric";
  const limit = Math.min(depthInches, maxDepth ?? depthInches, layerVolume === null ? depthInches : depthInches * (layerVolume / rawLiters));
  const liftCount = roundUpCount(depthInches, limit);
  if (!Number.isSafeInteger(liftCount)) throw new Error("Enter a layer limit that fits this project size.");

  const fullLiftCount = liftCount - 1;
  const fullLiftLiters = rawLiters * (limit / depthInches);
  const lastDepth = depthInches - fullLiftCount * limit;
  const lastLiters = rawLiters * (lastDepth / depthInches);
  const batchCount = (liters) => roundUpCount(liters, batchLimit);
  const totalBatches = batchLimit ? (fullLiftCount ? fullLiftCount * batchCount(fullLiftLiters) : 0) + batchCount(lastLiters) : null;
  if (totalBatches !== null && !Number.isSafeInteger(totalBatches)) throw new Error("Enter a batch limit that fits this project size.");

  const row = (label, thickness, liters) => [
    label,
    `${text.num(metric ? thickness * CM_PER_INCH : thickness, 4)} ${metric ? "cm" : "in"}`,
    `${text.num(liters)} L`,
    batchLimit ? text.num(batchCount(liters), 0) : t("Enter limit")
  ];
  const fullRows = fullLiftCount > 50
    ? [row(`1–${text.num(fullLiftCount, 0)} (${t("each")})`, limit, fullLiftLiters)]
    : Array.from({ length: fullLiftCount }, (_, index) => row(String(index + 1), limit, fullLiftLiters));

  const depthNote = maxDepth === null ? " Volume limit only. Confirm the maximum layer thickness separately." : "";
  return {
    liftCount,
    totalBatches,
    layersText: local ? `${t("Lift")} × ${text.num(liftCount,0)} · ${t("Mixing batches")} · ${totalBatches === null ? t("Enter limit") : text.num(totalBatches,0)}` : (totalBatches === null
      ? `${text.num(liftCount, 0)} lifts from the entered limits. Enter the batch limit to split each lift.`
      : `${text.num(liftCount, 0)} lifts · ${text.num(totalBatches, 0)} mixing batches across these lifts`) + depthNote,
    detailRows: [...fullRows, row(text.num(liftCount, 0), lastDepth, lastLiters)],
    detailNote: local ? note : batchLimit
      ? "The batch count rounds up separately for each lift using the cavity volume. Check each lift against the product's minimums and recoat conditions."
      : "Lift volumes use the cavity dimensions. Enter the product's mixed batch limit to calculate batches per lift."
  };
}

function pourKitOptions(result, data, text) {
  const product = Object.hasOwn(POUR_PRODUCTS, data.pourProduct) ? POUR_PRODUCTS[data.pourProduct] : null;
  const sizes = product?.sizes || (result.kits ? [Number(data.kitSize)] : []);
  if (!sizes.length) return {};

  const gallons = (product?.kitUnit || data.kitUnit) === "gallons";
  const required = gallons ? gallonsFromCubicInches(cubicInchesFromLiters(result.recommendedLiters)) : result.recommendedLiters;
  const unit = gallons ? "US gal" : "L";
  const volumeFormat = new Intl.NumberFormat(data.numberLocale || "en-US", { maximumFractionDigits: 4 });
  const label = (value) => `${volumeFormat.format(value)} ${unit}`;
  const kitRows = sizes.map((size) => {
    const count = roundUpCount(required, size);
    if (!Number.isSafeInteger(count) || !Number.isFinite(count * size)) throw new Error("Enter a kit size that fits this project volume.");
    return [label(size), text.num(count, 0), label(count * size), label(Math.max(0, count * size - required))];
  });
  return {
    kitRows,
    kitNote: data.locale && data.locale !== "en" ? toolText(data.locale,"One size per row, spare after allowance.") : `${product?.label || "Your kit"} · Each row uses one package size. Spare volume is above the purchase allowance already included.`,
    kitSource: product?.source,
    ...(product ? { kitText: data.locale && data.locale !== "en" ? product.label : `See whole-kit options for ${product.label}` } : {})
  };
}

function completePourPlan(result, data, depthInches, text) {
  const schedule = pourSchedule(data, depthInches, result.rawLiters, text);
  return {
    ...result,
    ...schedule,
    ...pourKitOptions(result, data, text),
    splitText: productMixSplit(data, cubicInchesFromLiters(result.rawLiters), data.unit || "imperial", text),
    breakdown: schedule.layersText ? [...result.breakdown, schedule.layersText] : result.breakdown
  };
}

function computeDeepPour(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const lengthInches = toInches(toNumber(data.length), unit);
  const widthInches = toInches(toNumber(data.width), unit);
  const depthInches = toInches(toNumber(data.depth), unit);
  requirePositive([lengthInches, widthInches, depthInches], text.t("errDeepPour"));

  const rawCubicInches = volumeFromRectangle(lengthInches, widthInches, depthInches);
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.08);

  const result = finalizeResult({
    ...runtime,
    type: "deep-pour",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    breakdown: buildBreakdown([
      text.t("rawCastingVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) })
    ])
  });
  return completePourPlan(result, data, depthInches, text);
}

function computeSurface(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const lengthInput = toNumber(data.length);
  const widthInput = toNumber(data.width);
  const depthInput = toNumber(data.depth);
  requirePositive([lengthInput, widthInput, depthInput], text.t("errSurfaceCoat"));

  const lengthInches = toInches(lengthInput, unit);
  const widthInches = toInches(widthInput, unit);
  const depthInches = toInches(depthInput, unit);
  const rawCubicInches = volumeFromRectangle(lengthInches, widthInches, depthInches);
  const edgePct = 4;
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100 + edgePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + edgePct / 100 + 0.04);
  const area = lengthInput * widthInput;
  const layersText = depthInches <= 0.125 ? text.t("layerFloodCoat") : text.t("layerMultipleThin");

  return finalizeResult({
    ...runtime,
    type: "surface",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    layersText,
    secondary: text.t("secondarySurface", { area: text.area(area, unit), depth: text.depth(depthInches, unit) }),
    breakdown: buildBreakdown([
      text.t("rawCoatVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      text.t("edgeRunoff", { pct: edgePct }),
      text.t("shallowVsDeep")
    ])
  });
}

function computeGarageFloor(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const coats = positiveInput(data, "coats");
  const coverageRate = toNumber(data.coverageRate);
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const area = data.floorMeasure === "area"
    ? positiveInput(data, "floorArea")
    : positiveInput(data, "length") * positiveInput(data, "width");
  requirePositive([area, coverageRate], text.t("errFloor"));
  const rawCoverageVolume = (area * coats) / coverageRate;
  // The US garage planner uses area per US gallon, independent of material pricing.
  const rawCubicInches = cubicInchesFromGallons(rawCoverageVolume);
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.05);

  const result = finalizeResult({
    ...runtime,
    type: "garage-floor",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches: 0,
    layersText: text.t("coatsPlanned", { n: coats }),
    secondary: text.t("secondaryFloor", { area: text.area(area, unit, "garage-floor"), n: coats }),
    breakdown: buildBreakdown([
      text.t("floorArea", { area: text.area(area, unit, "garage-floor") }),
      text.t("coverageRate", { priceUnit: "gallon", rate: text.rate(coverageRate), areaUnit: text.areaUnit(unit, "garage-floor") }),
      text.t("coatsCount", { n: coats }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) })
    ])
  });
  return { ...result, floorAreaSqFt: unit === "metric" ? area * SQUARE_FEET_PER_SQUARE_METER : area };
}

function computeVoidFill(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const lengthInches = toInches(toNumber(data.length), unit);
  const widthInches = toInches(toNumber(data.width), unit);
  const depthInches = toInches(toNumber(data.depth), unit);
  requirePositive([lengthInches, widthInches, depthInches], text.t("errVoid"));

  const rawCubicInches = volumeFromRectangle(lengthInches, widthInches, depthInches);
  const overfillPct = data.includeSeal ? 8 : 0;
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100 + overfillPct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + overfillPct / 100 + 0.05);
  const layersText =
    depthInches <= 2 ? text.t("layerSingleFill") : text.t("layerStagedFills", { n: Math.ceil(depthInches / 2) });

  return finalizeResult({
    ...runtime,
    type: "void-fill",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    layersText,
    breakdown: buildBreakdown([
      text.t("rawCavityVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      overfillPct ? text.t("sandingOverfill", { pct: overfillPct }) : "",
      text.t("voidFillNote")
    ])
  });
}

function computeRound(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const diameterInches = toInches(toNumber(data.diameter), unit);
  const depthInches = toInches(toNumber(data.depth), unit);
  requirePositive([diameterInches, depthInches], text.t("errDiameterDepth"));

  const rawCubicInches = volumeFromRound(diameterInches, depthInches);
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.05);

  return finalizeResult({
    ...runtime,
    type: "round",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches,
    layersText: depthInches <= 0.25 ? text.t("layerShallowFill") : text.t("layerConfirmDepth"),
    breakdown: buildBreakdown([
      text.t("roundVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      text.t("irregularEdgeNote")
    ])
  });
}

function computeSphere(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const diameterInches = toInches(toNumber(data.diameter), unit);
  requirePositive([diameterInches], text.t("errSphere"));

  const rawCubicInches = volumeFromSphere(diameterInches);
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.08);

  return finalizeResult({
    ...runtime,
    type: "sphere",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches: diameterInches,
    layersText: diameterInches <= 2 ? text.t("layerSingleCast") : text.t("layerConfirmMass"),
    breakdown: buildBreakdown([
      text.t("sphereDiameter", { depth: text.depth(diameterInches, unit) }),
      text.t("rawSphereVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      text.t("spruesMarginNote")
    ])
  });
}

function computeCylinder(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const diameterInches = toInches(toNumber(data.diameter), unit);
  const heightInches = toInches(toNumber(data.depth), unit);
  requirePositive([diameterInches, heightInches], text.t("errCylinder"));

  const rawCubicInches = volumeFromRound(diameterInches, heightInches);
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.08);

  return finalizeResult({
    ...runtime,
    type: "cylinder",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches: heightInches,
    layersText: heightInches <= 2 ? text.t("layerSingleCast") : text.t("layerStagedLiftsIfNeeded", { n: Math.ceil(heightInches / 2) }),
    breakdown: buildBreakdown([
      text.t("cylinderDiameter", { depth: text.depth(diameterInches, unit) }),
      text.t("filledHeight", { depth: text.depth(heightInches, unit) }),
      text.t("rawCylinderVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) })
    ])
  });
}

function computeCube(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const unit = data.unit || "imperial";
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  const sideInches = toInches(toNumber(data.length), unit);
  requirePositive([sideInches], text.t("errCube"));

  const rawCubicInches = sideInches * sideInches * sideInches;
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.08);

  return finalizeResult({
    ...runtime,
    type: "cube",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches: sideInches,
    layersText: sideInches <= 2 ? text.t("layerSingleCubeCast") : text.t("layerStagedLiftsIfNeeded", { n: Math.ceil(sideInches / 2) }),
    breakdown: buildBreakdown([
      text.t("cubeSide", { depth: text.depth(sideInches, unit) }),
      text.t("rawCubeVolume", { dual: text.dual(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      text.t("spruesBufferNote")
    ])
  });
}

function computeCost(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const quantity = toNumber(data.quantity);
  const wastePct = toNumber(data.wastePct);
  const pricePerGallon = toNumber(data.pricePerGallon);
  requirePositive([quantity], text.t("errQuantity"));

  const usingLiters = data.costUnit === "liters";
  const unit = usingLiters ? "metric" : "imperial";
  const rawCubicInches = usingLiters ? cubicInchesFromLiters(quantity) : cubicInchesFromGallons(quantity);
  const recommendedCubicInches = rawCubicInches * (1 + wastePct / 100);
  const conservativeCubicInches = rawCubicInches * (1 + wastePct / 100 + 0.05);

  const result = finalizeResult({
    ...runtime,
    type: "cost",
    unit,
    rawCubicInches,
    recommendedCubicInches,
    conservativeCubicInches,
    pricePerGallon,
    depthInches: 0,
    layersText: text.t("layerBudgetOnly"),
    splitTextOverride: usingLiters ? text.t("budgetLiters") : text.t("budgetGallons"),
    breakdown: buildBreakdown([
      text.t("baseQuantity", { volume: text.volume(rawCubicInches, unit) }),
      text.t("wasteBuffer", { pct: text.pct(wastePct) }),
      text.t("budgetQuantity", { volume: text.volume(recommendedCubicInches, unit) }),
      text.t("kitSizesNote")
    ])
  });
  return {
    ...result,
    primary: result.costText,
    stickyCost: "",
    secondary: `${planningMessage(data, "purchase")}: ${result.standardText}.`,
    standardText: text.money((runtime.priceUnit === "liter" ? litersFromCubicInches(rawCubicInches) : gallonsFromCubicInches(rawCubicInches)) * pricePerGallon, runtime.currency),
    conservativeText: text.money((runtime.priceUnit === "liter" ? litersFromCubicInches(conservativeCubicInches) : gallonsFromCubicInches(conservativeCubicInches)) * pricePerGallon, runtime.currency),
    productText: result.standardText
  };
}

function coatingArea(data) {
  if (data.dimensionMode === "dimensions") {
    if (data.shape === "round") {
      return Math.PI * (toInches(positiveInput(data, "diameter"), data.unit) / 2) ** 2;
    }
    return toInches(positiveInput(data, "length"), data.unit) * toInches(positiveInput(data, "width"), data.unit);
  }
  const area = positiveInput(data, "surfaceArea");
  return data.areaUnit === "sqm" ? area * 10000 / CM_PER_INCH ** 2 : area * 144;
}

function computeCoating(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const areaInches = coatingArea(data);
  const coats = positiveInput(data, "coats");
  const waste = toNumber(data.wastePct);
  const edge = toNumber(data.edgePct);
  let rawCubicInches, thicknessInches = 0;
  const byMass = data.coverageMethod === "mass";
  if (byMass) {
    const rate = positiveInput(data, "massRate");
    const density = positiveInput(data, "density");
    rawCubicInches = cubicInchesFromLiters(areaInches * CM_PER_INCH ** 2 / 10000 * coats * rate / density);
  } else if (data.coverageMethod === "label" || (data.calculationKind === "seal-coat" && !data.coverageMethod)) {
    const rate = positiveInput(data, "coverageRate");
    rawCubicInches = data.coverageUnit === "sqm-liter"
      ? cubicInchesFromLiters(areaInches * CM_PER_INCH ** 2 / 10000 * coats / rate)
      : cubicInchesFromGallons(areaInches / 144 * coats / rate);
  } else {
    const thickness = positiveInput(data, "thickness");
    const factors = { mm: 1 / 25.4, in: 1, mil: 0.001 };
    if (!factors[data.thicknessUnit]) throw new Error(planningMessage(data, "positive", { field: planningMessage(data, "thicknessUnit") }));
    thicknessInches = thickness * factors[data.thicknessUnit];
    rawCubicInches = areaInches * thicknessInches * coats;
  }
  const result = finalizeResult({
    ...runtime,
    type: "coverage",
    unit: data.unit || "imperial",
    rawCubicInches,
    recommendedCubicInches: rawCubicInches * (1 + (waste + edge) / 100),
    conservativeCubicInches: rawCubicInches * (1 + (waste + edge + 5) / 100),
    pricePerGallon: toNumber(data.pricePerGallon),
    depthInches: thicknessInches,
    breakdown: [
      `${planningMessage(data, "area")}: ${text.num(areaInches / 144)} ft² / ${text.num(areaInches * CM_PER_INCH ** 2 / 10000)} m².`,
      `${planningMessage(data, "coats")}: ${text.num(coats)}.`,
      text.t("rawVolume", { dual: text.dual(rawCubicInches, data.unit) }),
      text.t("wasteBuffer", { pct: text.pct(waste) }),
      `${planningMessage(data, "edgePct")}: ${text.pct(edge)}%.`,
      planningMessage(data, "extraMargin", { pct: 5 })
    ]
  });
  const areaSquareMeters = areaInches * CM_PER_INCH ** 2 / 10000;
  if (byMass) {
    const ratio = data.density / data.massRate;
    const mass = result.recommendedLiters * data.density;
    result.secondary = `${text.num(ratio,3)} m²/L · ${text.num(mass,3)} kg`;
    result.breakdown.push(`${text.num(data.density)} kg/L ÷ ${text.num(data.massRate)} kg/m² = ${text.num(ratio,3)} m²/L`);
    result.massRows = [["m²", "kg/m²", "kg/L", "m²/L", planningMessage(data,"coats"), data.fieldLabels?.wastePct||"%", planningMessage(data,"edgePct"), text.t("rawVolume",{dual:"L"}), "kg", data.currency+"/L", data.currency],
      [areaSquareMeters,data.massRate,data.density,ratio,coats,waste,edge,result.rawLiters,mass,data.pricePerGallon,Number.isFinite(result.projectedCost) ? result.projectedCost : ""]];
  }
  if(data.priceUnit==="liter" && result.projectedCost>0) result.costText += " · "+text.money(result.projectedCost/areaSquareMeters,runtime.currency)+"/m²";
  return { ...result, areaSquareMeters };
}

function computeCountertop(data) {
  const t = key => toolText(data.locale,key);
  const primaryArea = coatingArea(data);
  const has = (name) => data[name] != null && data[name] !== "";
  const rectangle = (length, width) => has(length) || has(width)
    ? toInches(positiveInput(data, length), data.unit) * toInches(positiveInput(data, width), data.unit)
    : 0;
  const secondRun = rectangle("runLength", "runWidth");
  const cutout = rectangle("cutoutLength", "cutoutWidth");
  const edges = rectangle("edgeLength", "edgeHeight");
  const backsplash = rectangle("splashLength", "splashHeight");
  const netTop = primaryArea + secondRun - cutout;
  if (netTop <= 0) throw new Error(t("The cutout must be smaller than the combined top surface."));
  const total = netTop + edges + backsplash;
  const result = computeCoating({ ...data, dimensionMode: "area", areaUnit: "sqft", surfaceArea: total / 144 });
  const text = createResultText(runtimeOptions(data));
  const areaLabel = (area) => data.unit === "metric"
    ? `${text.num(area * CM_PER_INCH ** 2 / 10000, 4)} m²`
    : `${text.num(area / 144, 4)} ft²`;
  return {
    ...result,
    faceAreas: [primaryArea,secondRun,cutout,edges+backsplash].map(n=>n/144),
    detailRows: [
      [t("Main top"), areaLabel(primaryArea)], [t("Second run"), areaLabel(secondRun)], [t("Cutout deducted"), areaLabel(cutout)],
      [t("Net top"), areaLabel(netTop)], [t("Exposed edges"), areaLabel(edges)], [t("Backsplash"), areaLabel(backsplash)], [t("Total coated area"), areaLabel(total)]
    ],
    detailNote: data.locale && data.locale !== "en" ? t("Estimate different rates separately.") : "The total uses one rate or wet thickness for all listed surfaces. Estimate any surface with a different system or rate separately."
  };
}

function computeCoverageFromKits(data) {
  const count = positiveInput(data, "kitsOnHand");
  const kitSize = positiveInput(data, "availableKitSize");
  const rate = positiveInput(data, "kitCoverageRate");
  const coats = positiveInput(data, "coats");
  const allowance = toNumber(data.wastePct) + toNumber(data.edgePct);
  const volume = count * (data.availableKitUnit === "liters" ? cubicInchesFromLiters(kitSize) : cubicInchesFromGallons(kitSize));
  const isMetric = data.kitCoverageUnit === "sqm-liter";
  const volumeAtRate = isMetric ? litersFromCubicInches(volume) : gallonsFromCubicInches(volume);
  const maxArea = volumeAtRate / (1 + allowance / 100) / coats * rate;
  requirePositive([volume, maxArea], "Enter a kit quantity and coverage rate that fit this project size.");

  const unit = isMetric ? "m²" : "ft²";
  const areaSquareFeet = isMetric ? maxArea * SQUARE_FEET_PER_SQUARE_METER : maxArea;
  const areaSquareMeters = areaSquareFeet / SQUARE_FEET_PER_SQUARE_METER;
  requirePositive([areaSquareFeet, areaSquareMeters], "Enter a smaller area estimate.");
  const text = createResultText(runtimeOptions(data));
  return {
    areaSquareFeet,
    areaSquareMeters,
    primary: `${text.num(maxArea)} ${unit}`,
    primaryLabel: "Maximum coverage",
    secondary: `About ${text.num(isMetric ? areaSquareFeet : areaSquareMeters)} ${isMetric ? "ft²" : "m²"} with ${text.num(coats, 0)} ${coats === 1 ? "coat" : "coats"} and ${text.num(allowance)}% planning allowance.`,
    rawText: text.dual(volume, isMetric ? "metric" : "imperial"),
    product: { heading: "Check coverage on your surface", copy: "Use the rate for the exact product and substrate. Calculate primers and topcoats separately when their rates differ." },
    breakdown: [
      `${text.num(count, 0)} ${count === 1 ? "kit" : "kits"} on hand × ${text.num(kitSize)} ${data.availableKitUnit === "liters" ? "L" : "US gal"} of mixed resin per kit.`,
      `The product covers ${text.num(rate)} ${unit} per ${isMetric ? "liter" : "US gallon"}, per coat.`,
      `Available mixed volume ÷ ${text.num(coats, 0)} ${coats === 1 ? "coat" : "coats"} ÷ ${text.num(1 + allowance / 100, 4)} for the allowance × coverage rate.`
    ]
  };
}

function computeTotalBoatKits(data) {
  const coating = computeCoating({ ...data, coverageMethod: "thickness", coats: 1 });
  const gallons = gallonsFromCubicInches(cubicInchesFromLiters(coating.recommendedLiters));
  const plans = planTotalBoatKits(gallons, data);
  const t = key => toolText(data.locale,key);
  const local = data.locale && data.locale !== "en";
  const fmt = new Intl.NumberFormat(data.numberLocale || "en-US",{ maximumFractionDigits: 3 });
  const gal = (value) => `${(local ? fmt : NUMBER_FORMAT).format(value)} US gal`;
  const row = (label, plan) => [
    t(label),
    plan.counts.map((count, index) => count ? `${NUMBER_FORMAT.format(count)} × ${TOTALBOAT_TABLETOP_KITS[index].label}` : "").filter(Boolean).join(" + "),
    gal(plan.gallons),
    gal(plan.leftover),
    plan.cents === null ? t("Add prices") : formatMoney(plan.cents / 100,data.numberLocale,data.currency)
  ];
  const detailRows = [row("Least leftover", plans.leastLeftover), row("Fewest kits", plans.fewestKits)];
  if (plans.lowestPrice) detailRows.push(row(plans.allPricesEntered ? "Lowest total price" : "Lowest total from priced kits", plans.lowestPrice));

  if (local) {
    const note = t("Check layer and batch limits, minimums and recoat conditions.");
    return { ...plans, recommendedGallons:gallons, primary:gal(gallons), secondary:fmt.format(coating.recommendedLiters)+" L · A+B",
      rawText:gal(coating.rawLiters / 3.785411784),detailRows,detailNote:note,
      product:{heading:"TotalBoat TableTop",copy:note},
      breakdown:[fmt.format(coating.areaSquareMeters)+" m²", t("Waste (%)")+" · "+fmt.format(Number(data.wastePct)||0),
        t("Exposed edges")+" · "+fmt.format(Number(data.edgePct)||0)+" %", "2 qt · 1 US gal · 2 US gal"] };
  }
  return {
    ...plans,
    recommendedGallons: gallons,
    primary: gal(gallons),
    secondary: "Mixed resin including your waste and edge allowances. Compare the kit combinations below.",
    rawText: gal(gallonsFromCubicInches(cubicInchesFromLiters(coating.rawLiters))),
    detailRows,
    detailNote: "Kit sizes are the combined yield of Part A and Part B. Apply the manufacturer's instructions for how much to mix per batch.",
    product: { heading: "Check the TableTop technical data", copy: "Confirm the product name, coat thickness, site conditions and mixing instructions before buying or measuring a batch." },
    breakdown: [
      `${NUMBER_FORMAT.format(coating.areaSquareMeters * SQUARE_FEET_PER_SQUARE_METER)} ft² of top surface estimated for one coat.`,
      `${NUMBER_FORMAT.format(toNumber(data.wastePct))}% waste plus ${NUMBER_FORMAT.format(toNumber(data.edgePct))}% for edges and runoff.`,
      "Combinations use the published 2 qt, 1 gal and 2 gal mixed-yield kits."
    ]
  };
}

function computeAreaCost(data) {
  const result = computeCoating(data);
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const area = data.areaUnit === "sqm" ? result.areaSquareMeters : result.areaSquareMeters * SQUARE_FEET_PER_SQUARE_METER;
  const otherCost = toNumber(data.otherCost) * area;
  const budget = (Number.isFinite(result.projectedCost) ? result.projectedCost : 0) + otherCost;
  positiveInput(data, "pricePerGallon");
  return {
    ...result,
    primary: planningMessage(data, "perArea", { cost: text.money(budget / area, runtime.currency), unit: data.areaUnit === "sqm" ? "m²" : "ft²" }),
    secondary: planningMessage(data, "scope"),
    costText: text.money(budget, runtime.currency),
    budgetCost: budget,
    costPerArea: budget / area,
    breakdown: [...result.breakdown, `${planningMessage(data, "totalCost")}: ${text.money(budget, runtime.currency)} (${planningMessage(data, "otherCost")}: ${text.money(otherCost, runtime.currency)}).`]
  };
}

function computeMold(data) {
  if (data.moldMethod !== "capacity") return computeVolume(data);
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const groups = [{ size: positiveInput(data, "capacityMl"), count: data.count === undefined ? 1 : positiveInput(data, "count") }];
  for (const index of [2, 3]) {
    const size = `moldCapacity${index}`;
    const count = `moldCount${index}`;
    if ([size, count].some(name => data[name] != null && data[name] !== "")) groups.push({
      size: positiveInput(data, size),
      count: positiveInput(data, count)
    });
  }
  const raw = cubicInchesFromLiters(groups.reduce((sum, group) => sum + group.size * group.count, 0) / 1000);
  const waste = toNumber(data.wastePct);
  return finalizeResult({
    ...runtime, sourceData: { ...data, count: undefined }, type: "volume", unit: data.unit || "metric", rawCubicInches: raw,
    recommendedCubicInches: raw * (1 + waste / 100), conservativeCubicInches: raw * (1 + (waste + 5) / 100),
    pricePerGallon: toNumber(data.pricePerGallon), depthInches: 0,
    breakdown: [
      ...groups.map(({ size, count }, index) => `Group ${index + 1}: ${text.num(size, 4)} mL × ${text.num(count, 0)} = ${text.num(size * count, 4)} mL.`),
      text.t("wasteBuffer", { pct: text.pct(waste) })
    ]
  });
}

function computeDice(data) {
  return data.moldMethod === "capacity" ? computeMold(data) : computeCube(data);
}

function computePricing(data) {
  const runtime = runtimeOptions(data), text = createResultText(runtime);
  const resinMl = positiveInput(data, "resinMl");
  const resinPrice = positiveInput(data, "resinPrice");
  const failure = toNumber(data.failurePct) / 100;
  const fee = toNumber(data.feePct) / 100;
  const margin = toNumber(data.marginPct) / 100;
  const retainedPct = 100 - (toNumber(data.feePct) + toNumber(data.marginPct));
  if (failure >= 1) throw new Error(planningMessage(data, "invalidPercent", { field: data.fieldLabels?.failurePct || "failurePct" }));
  if (retainedPct <= 0) throw new Error(planningMessage(data, "combinedFees"));
  const labor = toNumber(data.laborHours) * toNumber(data.hourlyRate);
  const direct = resinMl / 1000 * resinPrice + toNumber(data.supplies) + toNumber(data.packaging) + labor + toNumber(data.overhead);
  const adjusted = direct / (1 - failure);
  const price = (adjusted + toNumber(data.fixedFee)) / (retainedPct / 100);
  if (!Number.isFinite(price)) throw new Error(planningMessage(data, "invalidNumber", { field: planningMessage(data, "revenue") }));
  const fees = price * fee + toNumber(data.fixedFee);
  const profit = price - fees - adjusted;
  return {
    price, directCost: direct, adjustedCost: adjusted, profit, sellingFees: fees,
    stickyCost: "",
    primary: text.money(price, runtime.currency), secondary: planningMessage(data, "pricingNote"),
    rawText: text.money(direct, runtime.currency), splitText: text.money(labor, runtime.currency),
    costText: text.money(fees, runtime.currency), layersText: text.money(profit, runtime.currency),
    standardText: text.money(adjusted, runtime.currency), conservativeText: text.money(price, runtime.currency),
    productText: `${text.num(margin * 100)}%`,
    breakdown: [planningMessage(data, "pricingBreakdown", { direct: text.money(direct, runtime.currency), adjusted: text.money(adjusted, runtime.currency), fees: text.money(fees, runtime.currency), profit: text.money(profit, runtime.currency) }), planningMessage(data, "pricingFormula")],
    product: {
      heading: runtime.locale === "en" ? "Verify resin volume before finalizing your price" : toolText(runtime.locale,"Price"),
      copy: runtime.locale !== "en" ? planningMessage(data, "pricingFormula") : "Confirm the exact milliliters per piece with the mold or coaster calculator, then compare this break-even and target price against comparable handmade listings."
    }
  };
}

export const MIX_RATIO_UNITS = {
  mL: { label: "Milliliters (mL)", basis: "volume" },
  L: { label: "Liters (L)", basis: "volume" },
  "fl oz": { label: "US fluid ounces (fl oz)", basis: "volume" },
  "US gal": { label: "US gallons", basis: "volume" },
  g: { label: "Grams (g)", basis: "weight" },
  kg: { label: "Kilograms (kg)", basis: "weight" },
  oz: { label: "Ounces (oz)", basis: "weight" },
  lb: { label: "Pounds (lb)", basis: "weight" }
};

function computeMixRatio(data) {
  const { mixUnit } = data;
  if (!Object.hasOwn(MIX_RATIO_UNITS, mixUnit)) throw new Error("Choose a unit for the total batch.");
  const quantity = positiveInput(data, "quantity");
  const a = positiveInput(data, "ratioA");
  const b = positiveInput(data, "ratioB");
  const [partA, partB] = splitRatio(quantity, a, b);
  if (!(partA > 0 && partB > 0)) throw new Error("Enter a total and ratio that give a measurable amount of each part.");
  const local = data.locale && data.locale !== "en";
  const t = key => toolText(data.locale,key);
  const fmt = new Intl.NumberFormat(data.numberLocale || "en-US",{maximumSignificantDigits:8});
  const display = value => `${local ? fmt.format(value) : Number(value.toPrecision(8))} ${mixUnit}`;
  const { basis } = MIX_RATIO_UNITS[mixUnit];
  const batches = Number(data.batchCount ?? 1);
  if (!Number.isSafeInteger(batches) || batches < 1 || Math.min(partA,partB)/batches <= 0)
    throw new Error("Enter a positive whole number of measurable batches.");
  const perA = partA / batches, perB = partB / batches;
  if (local) {
    const each = t("Each batch");
    const ratio = t("Check the basis on the product label");
    const note = `(${display(perA)} + ${display(perB)}) × ${fmt.format(batches)} ≈ ${display(quantity)} · A ÷ B ≈ ${fmt.format(a/b)}`;
    return {
      worksheet:{title:`${each} · ${display(perA)} A + ${display(perB)} B`,note,
        rows:[[t("Basis"),t("Unit"),"A","B",t("Equal batches"),each+" A",each+" B","Σ A","Σ B","Σ"],[t(basis),mixUnit,a,b,batches,perA,perB,partA,partB,quantity],[note]]},
      primary:`${display(partA)} + ${display(partB)}`,secondary:`A + B · ${t(basis)}`,rawText:display(quantity),
      breakdown:[`A = ${display(quantity)} × A ÷ (A + B) ≈ ${display(partA)}`,`B = ${display(quantity)} × B ÷ (A + B) ≈ ${display(partB)}`],
      product:{heading:ratio,copy:t("volume")+" ≠ "+t("weight")}
    };
  }
  const check = `(${display(perA)} + ${display(perB)}) × ${batches} ≈ ${display(quantity)}. A ÷ B ≈ ${Number((a/b).toPrecision(8))}. Display rounded to 8 significant digits. Calculations use unrounded amounts.`;

  return {
    worksheet: { title: `Each batch · ${display(perA)} A + ${display(perB)} B`, note: check,
      rows: [["Basis","Unit","A ratio","B ratio","Batch count","A per batch","B per batch","Total A","Total B","Total"],[basis,mixUnit,a,b,batches,perA,perB,partA,partB,quantity],[check]] },
    primary: `${display(partA)} + ${display(partB)}`,
    secondary: `Part A (resin) + Part B (hardener) by ${basis}.`,
    rawText: display(quantity),
    breakdown: [
      `Part A = total × A ÷ (A + B) = ${display(partA)}.`,
      `Part B = total × B ÷ (A + B) = ${display(partB)}.`
    ],
    product: {
      heading: "Check the basis on the product label",
      copy: "Use a scale for a weight ratio and a graduated measure for a volume ratio. Keep the same units for both parts."
    }
  };
}

function requiresDensity(from, to) {
  const isMass = unit => ["kilograms","grams"].includes(unit);
  return isMass(from) !== isMass(to);
}

function computeConverter(data) {
  const runtime = runtimeOptions(data);
  const text = createResultText(runtime);
  const quantity = toNumber(data.quantity);
  requirePositive([quantity], text.t("errConvert"));

  const needsDensity = requiresDensity(data.fromUnit, data.toUnit);
  const density = needsDensity ? positiveInput(data, "density") : 1;
  const from = parseVolumeUnit(data.fromUnit, density);
  const to = parseVolumeUnit(data.toUnit, density);
  const cubicInches = from.toCubicInches(quantity);
  const converted = to.fromCubicInches(cubicInches);
  requirePositive([cubicInches, converted], text.t("errConvert"));
  const precision = new Intl.NumberFormat(runtime.numberLocale, { maximumSignificantDigits: 9 });
  const sourceText = `${precision.format(quantity)} ${text.unitLabel(from.label)}`;
  const convertedText = `${precision.format(converted)} ${text.unitLabel(to.label)}`;
  const liters = litersFromCubicInches(cubicInches);
  const metric = liters < 1 ? `${precision.format(liters * 1000)} mL` : `${precision.format(liters)} L`;
  const us = `${precision.format(gallonsFromCubicInches(cubicInches))} US gal`;
  const dualText = ["kilograms","grams"].includes(data.fromUnit) && !needsDensity
    ? convertedText
    : data.unit === "metric" ? `${metric} / ${us}` : `${us} / ${metric}`;

  return {
    primary: convertedText,
    secondary: text.t("converterSecondary", { source: sourceText, target: convertedText, dual: dualText }),
    rawText: sourceText,
    splitText: dualText,
    costText: text.t("returnToCalculator"),
    layersText: text.t("conversionOnly"),
    breakdown: buildBreakdown([
      text.t("sourceValue", { source: sourceText }),
      text.t("convertedTarget", { target: convertedText }),
      needsDensity ? `ρ = ${precision.format(density)} kg/L` : dualText === convertedText ? "1 kg = 1 000 g" : text.t("equivalentVolume", { dual: dualText }),
      text.t("converterNote")
    ]),
    standardText: sourceText,
    conservativeText: convertedText,
    productText: text.t("returnToCalculator"),
    product: productRecommendation("converter", 0, cubicInches, runtime.locale)
  };
}

function usd(value) {
  return formatMoney(Math.round(value), "en-US", "USD");
}

function usdRange(low, high) {
  return Math.round(low) === Math.round(high) ? usd(low) : `${usd(low)} – ${usd(high)}`;
}

function perSqFt(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

function computeFloorBudget(data) {
  const zones = data.zones ?? [data];
  if (!zones.length) throw new Error("Add at least one floor area.");
  const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const money = (low, high) => {
    const lower = dollars.format(low);
    const upper = dollars.format(high);
    return lower === upper ? lower : `${lower} – ${upper}`;
  };
  const zoneEstimates = zones.map((zone, index) => {
    validatePlanningInputs(zone);
    const name = zone.zoneName?.trim() || `Area ${index + 1}`;
    const area = zone.budgetAreaMode === "dimensions"
      ? positiveInput(zone, "length") * positiveInput(zone, "width")
      : positiveInput(zone, "surfaceArea");
    const systemKey = Object.hasOwn(FLOOR_COST_RATES, zone.system) ? zone.system : "pro-epoxy";
    const { rate, coating, prep } = floorCostRange(area, systemKey, zone.condition);
    const systemLabel = zone.system === "pro-flake" ? "Professional flake epoxy" : systemKey === "pro-epoxy" ? "Professional solid-color epoxy" : rate.label;
    const withQuote = (estimate, quote) => quote === "" || quote == null ? estimate : [Number(quote), Number(quote)];
    const coatingCost = withQuote(coating, zone.coatingQuote);
    const prepCost = withQuote(prep, zone.prepQuote);
    const low = coatingCost[0] + prepCost[0];
    const high = coatingCost[1] + prepCost[1];
    if (![area, low, high].every(Number.isFinite)) throw new Error("Enter a smaller floor area or quote.");
    return { name, area, rate, systemLabel, coatingCost, prepCost, low, high };
  });

  let area = 0, proLow = 0, proHigh = 0, diyLow = 0, diyHigh = 0;
  for (const zone of zoneEstimates) {
    area += zone.area;
    if (zone.rate.pro) {
      proLow += zone.low;
      proHigh += zone.high;
    } else {
      diyLow += zone.low;
      diyHigh += zone.high;
    }
  }
  const hasPro = zoneEstimates.some((zone) => zone.rate.pro);
  const minimum = hasPro ? toNumber(data.jobMinimum) : 0;
  const addedLow = Math.max(0, minimum - proLow);
  const addedHigh = Math.max(0, minimum - proHigh);
  const low = proLow + diyLow + addedLow;
  const high = proHigh + diyHigh + addedHigh;
  if (![area, low, high, low / area, high / area].every(Number.isFinite)) throw new Error("Enter a smaller total floor area or quote.");
  const detailRows = zoneEstimates.map((zone) => [
    zone.name, `${NUMBER_FORMAT.format(zone.area)} ft²`, zone.systemLabel, money(...zone.coatingCost), money(...zone.prepCost), money(zone.low, zone.high)
  ]);
  const flake = zoneEstimates.reduce((sum, zone, i) =>
    sum + (["pro-flake","pro-poly","diy-solids"].includes(zones[i].system) ? zone.area : 0),0);
  const perArea = `${money(low / area, high / area)} / ft²`;
  return {
    area, low, high, addedLow, addedHigh, zoneAreas: zoneEstimates.map(z => z.area),
    worksheet: { title: `${NUMBER_FORMAT.format(area)} ft² floor · ${NUMBER_FORMAT.format(flake)} ft² with flakes`,
      note: "Coating covers every area. Flakes apply only to systems marked with flake. Quoted amounts are fixed per area.",
      links: [["Coating for all areas","epoxy-floor-coverage-calculator",area],["Flake areas only","epoxy-flake-calculator",flake]],
      rows: [["Area","Size","System","Coating","Preparation","Subtotal"], ...detailRows,
        ["Job minimum (USD)",minimum],["Total (USD)",money(low,high)],["Per ft²",perArea],["Floor (ft²)",area],["With flakes (ft²)",flake]] },
    primary: money(low, high),
    secondary: `${NUMBER_FORMAT.format(area)} ft² across ${zoneEstimates.length} ${zoneEstimates.length === 1 ? "area" : "areas"}.`,
    rawText: perArea,
    stickyCost: perArea,
    detailRows,
    detailNote: minimum ? `One ${formatMoney(minimum)} job minimum applies to the combined professional subtotal. The area rows show their costs before that adjustment.` : "The total adds up each area's coating and preparation costs.",
    product: { heading: "Compare the scope of your quotes", copy: "Check which preparation items, coatings and labor each quote includes. Use your local quote amounts for the planned work." },
    breakdown: [
      hasPro ? `Professional areas before the job minimum: ${money(proLow, proHigh)}.` : "",
      zoneEstimates.some((zone) => !zone.rate.pro) ? `DIY materials and entered preparation costs: ${money(diyLow, diyHigh)}.` : "",
      addedLow || addedHigh ? `The job minimum raises the low and high ends by ${formatMoney(addedLow)} and ${formatMoney(addedHigh)}, respectively.` : ""
    ].filter(Boolean)
  };
}

function computeFloorCost(data) {
  const length = toNumber(data.length);
  const width = toNumber(data.width);
  requirePositive([length, width], "Enter a positive length and width in feet.");

  const area = length * width;
  const systemKey = FLOOR_COST_RATES[data.system] ? data.system : "pro-epoxy";
  const result = floorCostRange(area, systemKey, data.condition, data.needsGrinding);
  const { rate, condition, coating, prep, grinding, low, high, minimumApplied } = result;
  const areaText = `${NUMBER_FORMAT.format(area)} sq ft`;
  const prepTotal = [prep[0] + grinding[0], prep[1] + grinding[1]];

  // 对照：请人做的换成 DIY 彩砂套装，DIY 的换成请人做环氧
  const altKey = rate.pro ? "diy-solids" : "pro-epoxy";
  const alt = floorCostRange(area, altKey, data.condition, data.needsGrinding);
  const otherProKey = systemKey === "pro-poly" ? "pro-epoxy" : "pro-poly";
  const otherPro = floorCostRange(area, otherProKey, data.condition, false);

  const breakdown = [
    `Floor area: ${areaText} (${NUMBER_FORMAT.format(length)} × ${NUMBER_FORMAT.format(width)} ft).`,
    `${rate.label}: ${perSqFt(rate.low)} – ${perSqFt(rate.high)} per sq ft = ${usdRange(coating[0], coating[1])}${rate.pro ? " installed" : " in materials"}.`,
    condition.flat[1] || condition.perSqFt[1]
      ? `${condition.label}: ${usdRange(prep[0], prep[1])}.`
      : "Floor prep: basic cleaning and etching is usually included in professional quotes and DIY kits.",
    grinding[1] ? `Grinder rental for old coating or sealer: ${usdRange(grinding[0], grinding[1])} per day.` : "",
    minimumApplied ? `Contractor minimum applied: many installers charge at least ${usdRange(FLOOR_PRO_MINIMUM[0], FLOOR_PRO_MINIMUM[1])} per job.` : "",
    rate.pro
      ? "Not included: moving items out, foundation repair, and premium topcoats beyond the standard system."
      : "Not included: tools you do not own, extra topcoat, and your time (plan 2–3 days including cure)."
  ];

  return {
    floorAreaSqFt: area,
    primary: usdRange(low, high),
    secondary: `${areaText}, ${rate.label}: about ${perSqFt(low / area)} – ${perSqFt(high / area)} per sq ft including prep.`,
    rawText: `${perSqFt(low / area)} – ${perSqFt(high / area)}`,
    stickyCost: `${perSqFt(low / area)} – ${perSqFt(high / area)} / sq ft`,
    splitText: usdRange(coating[0], coating[1]),
    costText: prepTotal[1] ? usdRange(prepTotal[0], prepTotal[1]) : "Included",
    layersText: `${rate.pro ? "DIY kit" : "Pro epoxy"}: ${usdRange(alt.low, alt.high)}`,
    breakdown: buildBreakdown(breakdown),
    standardText: usd(low),
    conservativeText: usd(high),
    productText: `${otherProKey === "pro-poly" ? "Polyaspartic" : "Pro epoxy"}: ${usdRange(otherPro.low, otherPro.high)}`,
    product: rate.pro
      ? {
          heading: "Compare two or three itemized quotes",
          copy: `A fair quote for this floor should land near ${usdRange(low, high)}. Ask each installer how they prep the concrete (diamond grinding or acid etch), how many coats and what topcoat they use, whether crack repair and a moisture test are included, and what the warranty covers.`
        }
      : {
          heading: "Check the slab before you buy a kit",
          copy: "DIY kits fail most often on damp slabs and on floors with an old sealer. Tape a plastic sheet to the floor for 24 hours to check for moisture, and plan a grinder rental if water beads on the surface instead of soaking in."
        }
  };
}

// ---- 彩砂（片材）撒布量，单位 lb / ft²：[低, 典型, 高]，出处列在 /epoxy-flake-calculator/ 页面 ----
// 满撒按片材尺寸：Miracote 施工说明 1/4" 0.12、1/8" 0.15；Torginol 经销商用量表 1/4" 12.5、1/8" 15、1/16" 25 lb / 100 ft²
// 半撒按 ArmorPoxy：轻 1 lb、中 2 lb、重 3–4 lb / 250 ft²
export const FLAKE_RATES = {
  full: { "1/4": [0.1, 0.125, 0.15], "1/8": [0.12, 0.15, 0.18], "1/16": [0.2, 0.25, 0.3] },
  heavy: [0.012, 0.014, 0.016],
  medium: [0.006, 0.008, 0.01],
  light: [0.003, 0.004, 0.005]
};
const FLAKE_LABELS = { full: "full broadcast", heavy: "heavy partial broadcast", medium: "medium partial broadcast", light: "light partial broadcast", custom: "your custom rate" };
const KG_PER_LB = 0.45359237;
const SQFT_PER_SQM = SQUARE_FEET_PER_SQUARE_METER;

function flakeRate(data) {
  if (data.broadcast === "custom") {
    const rate = positiveInput(data, "flakeRate") / 100;
    return [rate, rate, rate];
  }
  if (data.broadcast === "full") return FLAKE_RATES.full[data.flakeSize] || FLAKE_RATES.full["1/4"];
  return FLAKE_RATES[data.broadcast] || FLAKE_RATES.medium;
}

function lbKg(lb) {
  return `${formatNumber(lb, lb < 10 ? 1 : 0)} lb (${formatNumber(lb * KG_PER_LB, lb < 10 ? 1 : 0)} kg)`;
}

function computeFlake(data) {
  const area = positiveInput(data, "surfaceArea");
  const areaSqFt = data.areaUnit === "sqm" ? area * SQFT_PER_SQM : area;
  const wastePct = toNumber(data.wastePct);
  const pack = positiveInput(data, "packageLb");
  const packageLb = data.packageUnit === "kg" ? pack / KG_PER_LB : pack;
  const packagePrice = data.packagePrice === "" || data.packagePrice === undefined ? NaN : toNumber(data.packagePrice);
  const [low, typical, high] = flakeRate(data);
  const factor = 1 + wastePct / 100;

  const rawLb = areaSqFt * typical;
  const recommendedLb = rawLb * factor;
  const highLb = areaSqFt * high * factor;
  const packages = roundUpCount(recommendedLb, packageLb);
  if (!Number.isSafeInteger(packages) || !Number.isFinite(packages * packageLb)) throw new Error("Check the floor area and box size.");
  const leftoverLb = Math.max(0, packages * packageLb - recommendedLb);
  const cost = packages * packagePrice;
  const areaText = data.areaUnit === "sqm" ? `${formatNumber(area)} m² (${formatNumber(areaSqFt, 0)} sq ft)` : `${formatNumber(areaSqFt, 0)} sq ft (${formatNumber(areaSqFt / SQFT_PER_SQM, 1)} m²)`;
  if ((data.locale && data.locale !== "en") || data.packageUnit === "kg") {
    const t = key => toolText(data.locale, key);
    const n = value => formatNumber(value, 2, data.numberLocale);
    const kg = value => n(value * KG_PER_LB) + " kg";
    const packs = `${packages} × ${n(pack)} ${data.packageUnit || "lb"}`;
    const rate = `${formatNumber(typical * KG_PER_LB * SQFT_PER_SQM, 4, data.numberLocale)} kg/m²`;
    const formula = `${n(areaSqFt / SQFT_PER_SQM)} m² × ${rate} × ${n(factor)} ≈ ${kg(recommendedLb)}`;
    if (![recommendedLb, highLb, packages * packageLb].every(Number.isFinite) || (Number.isFinite(packagePrice) && !Number.isFinite(cost))) throw new Error(createResultText(runtimeOptions(data)).t("errGeneric"));
    return {
      recommendedLb, areaSqFt, primary:kg(recommendedLb), secondary:formula,
      rawText:kg(rawLb), splitText:kg(areaSqFt * low * factor)+" – "+kg(highLb),
      costText:Number.isFinite(cost) ? formatMoney(cost,data.numberLocale,data.currency) : t("Add prices"),
      stickyCost:packs, layersText:packs,
      breakdown:[formula, packs, t("Spare after allowance")+" · "+kg(leftoverLb)],
      product:{heading:t("Kits to buy"), copy:packs+" · "+t("Spare after allowance")+" "+kg(leftoverLb)}
    };
  }
  const label = FLAKE_LABELS[data.broadcast] || FLAKE_LABELS.medium;
  const sizeText = data.broadcast === "full" ? ` with ${data.flakeSize || "1/4"} in flake` : "";
  const packageText = `${packages} × ${formatNumber(packageLb)} lb`;
  const perPackageSqFt = packageLb / (typical * factor);
  const isFull = data.broadcast === "full";

  return {
    recommendedLb, areaSqFt, primary: lbKg(recommendedLb),
    secondary: `${areaText}, ${label}${sizeText} at ${formatNumber(typical * 100, 2)} lb per 100 sq ft, plus ${formatNumber(wastePct)}% waste.`,
    rawText: lbKg(rawLb),
    splitText: low === high ? lbKg(recommendedLb) : `${formatNumber(areaSqFt * low * factor, 1)} – ${formatNumber(highLb, 1)} lb`,
    costText: Number.isFinite(cost) ? formatMoney(cost) : "Add box price",
    stickyCost: packageText,
    layersText: packageText,
    breakdown: buildBreakdown([
      `Floor area: ${areaText}.`,
      `Broadcast rate: ${formatNumber(typical * 100, 2)} lb per 100 sq ft for ${label}${sizeText}${low === high ? "" : ` (range ${formatNumber(low * 100, 2)} – ${formatNumber(high * 100, 2)})`}.`,
      `Flake at that rate: ${lbKg(rawLb)}.`,
      `Waste and spill allowance: ${formatNumber(wastePct)}%, giving ${lbKg(recommendedLb)}.`,
      `Packages: ${packageText} leaves about ${formatNumber(leftoverLb, 1)} lb spare.`,
      isFull
        ? "Full broadcast means throwing flake until the wet base coat cannot hold any more. Most of the excess breaks when it is scraped up, so do not count on reusing it."
        : leftoverLb > packageLb / 2 ? "Partial broadcast uses little flake. If a full box leaves most of it unused, check whether the blend is sold in 1 lb or 5 lb bags." : ""
    ]),
    standardText: lbKg(recommendedLb),
    conservativeText: lbKg(highLb),
    productText: `≈ ${formatNumber(perPackageSqFt, 0)} sq ft`,
    product: isFull
      ? {
          heading: "Plan the base coat and topcoat with the flake",
          copy: "Full broadcast needs a base coat wet enough to grab the chips across the whole floor, so broadcast section by section while it is still tacky. After cure, scrape and vacuum the loose chips, then seal with a clear topcoat. Use your system's data sheet for base coat and topcoat coverage."
        }
      : {
          heading: "Keep partial broadcast even",
          copy: "Throw flake up and out so it falls straight down, working one wet section at a time. Keep some flake back to fill thin spots. A sample board shows the density before you commit to the whole floor."
        }
  };
}

// ---- 湿膜 / 干膜厚度：干膜 = 湿膜 × 体积固含量；1 US gal 在 1 mil 湿膜下覆盖 231 / 0.144 ≈ 1,604 ft² ----
const SQFT_PER_GALLON_AT_ONE_MIL = CUBIC_INCHES_PER_GALLON / (0.001 * 144);
const MM_PER_MIL = 0.0254;

function mils(value) {
  return `${formatNumber(value, value < 10 ? 1 : 0)} mils (${formatNumber(value * MM_PER_MIL, 2)} mm)`;
}

function computeFilmThickness(data) {
  const area = positiveInput(data, "surfaceArea");
  const areaSqFt = data.areaUnit === "sqm" ? area * SQFT_PER_SQM : area;
  const coats = positiveInput(data, "coats");
  const wetMils = positiveInput(data, "wetFilm");
  const solidsPct = positiveInput(data, "solidsPct");
  const wastePct = toNumber(data.wastePct);

  const dryMils = wetMils * (solidsPct / 100);
  const sqFtPerGallon = SQFT_PER_GALLON_AT_ONE_MIL / wetMils;
  const gallons = areaSqFt * coats / sqFtPerGallon * (1 + wastePct / 100);
  const liters = gallons * 3.785411784;
  const wetForTen = 10 / (solidsPct / 100);
  requirePositive([areaSqFt, dryMils, dryMils * coats, sqFtPerGallon, gallons, liters, wetForTen, 1 / (wetMils * MM_PER_MIL)], planningMessage(data, "invalidNumber", {field: data.fieldLabels?.surfaceArea || "m²"}));

  if (data.locale && data.locale !== "en") {
    const t = key => toolText(data.locale,key);
    const n = (x,d=3) => formatNumber(x,d,data.numberLocale);
    const mm = value => n(value * MM_PER_MIL)+" mm";
    const wet = mm(wetMils), dry = mm(dryMils);
    const formula = `${wet} × ${n(solidsPct)} % = ${dry}`;
    const volume = n(liters,2)+" L";
    return {dryMils,wetMils,primary:dry+" · "+t("Dry film"),secondary:formula,
      rawText:mm(dryMils*coats),splitText:n(1/(wetMils*MM_PER_MIL),2)+" m²/L",costText:volume,layersText:wet,
      breakdown:[t("Wet film")+" · "+n(wetMils)+" mil = "+wet,formula,`${n(areaSqFt/SQFT_PER_SQM)} m² × ${wet} × ${coats} × ${n(1+wastePct/100)} ≈ ${volume}`],
      product:{heading:t("Dry film"),copy:`${coats} × ${dry} = ${mm(dryMils * coats)}`}};
  }
  return {
    dryMils, wetMils, primary: `${formatNumber(dryMils, dryMils < 10 ? 1 : 0)} mils dry`,
    secondary: `${formatNumber(dryMils * MM_PER_MIL, 2)} mm per coat; ${mils(dryMils * coats)} total dry build over ${coats} ${pluralize(coats, "coat")}, from ${formatNumber(wetMils)} wet mils at ${formatNumber(solidsPct)}% volume solids.`,
    rawText: mils(dryMils * coats),
    splitText: `${formatNumber(sqFtPerGallon, 0)} sq ft / gal (${formatNumber(1 / (wetMils * MM_PER_MIL), 1)} m² / L)`,
    costText: `${formatNumber(gallons, 2)} gal (${formatNumber(liters, 1)} L)`,
    layersText: mils(wetMils),
    breakdown: buildBreakdown([
      `Wet film per coat: ${mils(wetMils)}.`,
      `Dry film per coat = wet film × volume solids = ${formatNumber(wetMils)} × ${formatNumber(solidsPct)}% = ${mils(dryMils)}.`,
      `Coverage at that wet film: 1,604 ÷ ${formatNumber(wetMils)} = ${formatNumber(sqFtPerGallon, 0)} sq ft per gallon.`,
      `Material: ${formatNumber(areaSqFt, 0)} sq ft × ${coats} ${pluralize(coats, "coat")} ÷ ${formatNumber(sqFtPerGallon, 0)} + ${formatNumber(wastePct)}% = ${formatNumber(gallons, 2)} gal.`,
      solidsPct < 100 ? `To reach 10 dry mils per coat with this product you would need about ${formatNumber(wetForTen, 0)} wet mils.` : "At 100% solids the wet and dry film are the same thickness."
    ]),
    standardText: mils(wetMils),
    conservativeText: mils(dryMils),
    productText: `${formatNumber(wetForTen, 0)} wet mils`,
    stickyCost: `${formatNumber(gallons, 2)} gal`,
    product: {
      heading: "Check the film while you apply it",
      copy: "Press a wet film gauge into the fresh coat right after you spread it and read the last tooth that is wet. If it reads low, you are spreading the material too far. Cover less area with each batch, or use a squeegee with deeper notches."
    }
  };
}

function applySizePreset(form, value) {
  const match = /^(\d+)x(\d+)$/.exec(value || "");
  if (!match) return;
  const length = form.querySelector('[name="length"]');
  const width = form.querySelector('[name="width"]');
  const factor = form.querySelector('[name="unit"]')?.value === "metric" ? 1 / FEET_PER_METER : 1;
  if (length) length.value = roundForInput(Number(match[1]) * factor);
  if (width) width.value = roundForInput(Number(match[2]) * factor);
}

const COMPUTERS = {
  "local-floor": floorEstimate,
  "local-price": priceEstimate,
  instant: computeInstant,
  coating: (data) => data.coverageGoal === "stock"
    ? stockCoverage(data, positiveInput, createResultText(runtimeOptions(data)).t("errGeneric"))
    : data.coverageGoal === "kits" ? computeCoverageFromKits(data) : computeCoating(data),
  countertop: computeCountertop,
  "seal-coat": (data) => computeCoating({ ...data, calculationKind: "seal-coat" }),
  "area-cost": computeAreaCost,
  coaster: (data) => computeGeneral({ ...data, depthRound: data.depth }),
  mold: computeMold,
  dice: computeDice,
  pricing: computePricing,
  "floor-cost": computeFloorCost,
  "floor-budget": computeFloorBudget,
  "totalboat-kits": computeTotalBoatKits,
  flake: computeFlake,
  "film-thickness": computeFilmThickness,
  general: computeGeneral,
  coverage: computeCoverage,
  volume: computeVolume,
  river: computeRiver,
  "deep-pour": computeDeepPour,
  surface: computeSurface,
  "garage-floor": computeGarageFloor,
  "void-fill": computeVoidFill,
  round: computeRound,
  sphere: computeSphere,
  cylinder: computeCylinder,
  cube: computeCube,
  cost: computeCost,
  "mix-ratio": computeMixRatio,
  converter: computeConverter
};

export function calculate(type, data) {
  validatePlanningInputs(data);
  if (!COMPUTERS[type]) throw new Error("Unknown calculator type");
  const result = COMPUTERS[type](data);
  if (Math.abs(result.projectedCost) === Infinity ||
      [result.primary,result.secondary,result.costText,result.splitText,result.rawText,result.layersText,...(result.breakdown || [])]
        .some(value => typeof value === "string" && /Infinity|NaN|∞/.test(value))) {
    throw new Error(planningMessage(data, "invalidNumber", { field: planningMessage(data, "totalCost") }));
  }
  return result;
}

function updateConditionalGroups(form) {
  const conversion = form.querySelector("[data-conversion-density]");
  if (conversion) conversion.classList.toggle("is-hidden", !requiresDensity(form.elements.fromUnit.value, form.elements.toUnit.value));
  form.querySelectorAll("[data-visible-if]").forEach((group) => {
    const scope = group.closest("[data-budget-zone]") || form;
    const value = scope.querySelector(`[name="${group.dataset.visibleIf}"]`)?.value;
    group.classList.toggle("is-hidden", value !== group.dataset.visibleValue);
  });
  const densityGroup = form.querySelector("[data-stock-density]");
  if (densityGroup) densityGroup.classList.toggle("is-hidden", !stockNeedsDensity(form.elements.stockUnit.value,form.elements.stockMethod.value));
  const shape = form.querySelector('[name="shape"]')?.value;
  const shapeGroups = form.querySelectorAll("[data-group]");
  if (shape && shapeGroups.length) {
    shapeGroups.forEach((group) => {
      group.classList.toggle("is-hidden", group.dataset.group !== shape);
    });
  }

  const riverMode = form.querySelector('[name="riverMode"]')?.value;
  const segmentBlock = form.querySelector("[data-segment-block]");
  const avgWidthField = form.querySelector('[name="avgWidth"]')?.closest(".field");

  if (segmentBlock) {
    segmentBlock.classList.toggle("is-hidden", riverMode !== "segment");
  }

  if (avgWidthField) {
    avgWidthField.classList.toggle("is-hidden", riverMode === "segment");
  }
  form.querySelectorAll("input, select, textarea").forEach((input) => {
    input.disabled = Boolean(input.closest(".is-hidden"));
  });
}

function addSegmentField(form) {
  const list = form.querySelector("[data-segment-list]");
  if (!list) return;

  const index = list.querySelectorAll(".field--segment").length + 1;
  const unit = form.querySelector('[name="unit"]')?.value || "imperial";
  const suffix = unit === "metric" ? "cm" : "in";
  const wrapper = document.createElement("label");
  wrapper.className = "field field--segment";
  wrapper.innerHTML = `
    <span>Segment ${index} width (${suffix})</span>
    <input type="number" name="segmentWidth${index}" value="" step="0.1" inputmode="decimal" />
  `;
  list.append(wrapper);
  setSegmentLabels(form,unit);
}

function setupBudgetZones(form, loadExample) {
  const list = form.querySelector("[data-budget-zones]");
  if (!list) return;
  const template = form.querySelector("[data-budget-template]");
  const add = form.querySelector("[data-add-budget-zone]");

  const updateControls = () => {
    const zones = [...list.children];
    zones.forEach((zone, index) => {
      const label = `Area ${index + 1}`;
      zone.querySelector("[data-budget-zone-title]").textContent = label;
      const remove = zone.querySelector("[data-remove-budget-zone]");
      remove.hidden = zones.length === 1;
      remove.setAttribute("aria-label", `Remove ${label.toLowerCase()}`);
    });
  };

  const refresh = () => {
    updateControls();
    updateConditionalGroups(form);
    compute(form);
  };

  if (loadExample) {
    for (const [index, fields] of FLOOR_BUDGET_EXAMPLE.entries()) {
      if (index > 0) list.append(template.content.cloneNode(true));
      const zone = list.lastElementChild;
      for (const [name, value] of Object.entries(fields)) {
        zone.querySelector(`[name="${name}"]`).value = value;
      }
      zone.querySelector('[name="coatingQuote"]').closest("details").open = true;
    }
  }
  updateControls();

  add.addEventListener("click", () => {
    list.append(template.content.cloneNode(true));
    refresh();
    list.lastElementChild.querySelector('[name="zoneName"]').focus();
  });
  list.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove-budget-zone]");
    if (!remove || list.children.length < 2) return;
    remove.closest("[data-budget-zone]").remove();
    refresh();
    add.focus();
  });
}

function clearError(form) {
  const error = form.querySelector("[data-form-error]");
  if (error) error.textContent = "";
}

function showError(form, message) {
  const error = form.querySelector("[data-form-error]");
  if (error) error.textContent = message;
}

const PANEL_FALLBACK_SELECTORS = [
  "[data-result-primary]",
  "[data-result-secondary]",
  "[data-stat-raw]",
  "[data-stat-split]",
  "[data-stat-cost]",
  "[data-stat-layers]",
  "[data-stat-kits]",
  "[data-compare-standard]",
  "[data-compare-conservative]",
  "[data-compare-product]",
  "[data-product-heading]",
  "[data-product-copy]",
  "[data-breakdown-list]"
];

// 页面渲染时的占位文案已经按语言输出，首次计算前记下来，出错重置时原样恢复
const panelFallbacks = new WeakMap();

// 下一步区块在两栏网格外面，结果相关的节点统一从所在 section 里找（嵌入页没有 section，退回 shell）
function panelRoot(shell) {
  return shell.closest(".section") || shell;
}

function updateCalculationDetails(root, result = {}) {
  root.querySelectorAll("[data-primary-label]").forEach((label) => {
    label.textContent = result.primaryLabel || label.dataset.primaryLabel;
  });
  fillResultTable(root.querySelector("[data-calculation-table]"), result.detailRows, result.detailNote);
  const kitTable = root.querySelector("[data-kit-table]");
  fillResultTable(kitTable, result.kitRows, result.kitNote);
  if (kitTable) {
    const source = kitTable.querySelector("[data-kit-source]");
    source.hidden = !result.kitSource;
    if (result.kitSource) source.href = result.kitSource;
    else source.removeAttribute("href");
  }
  const download = root.querySelector("[data-download-pour-plan]");
  if (download) download.hidden = !result.primary;
}

function fillResultTable(table, rows = [], note = "") {
  if (!table) return;
  const body = table.querySelector("tbody");
  table.hidden = !rows.length;
  body.replaceChildren();
  for (const values of rows) {
    const row = body.insertRow();
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = values[0];
    row.append(label);
    for (const value of values.slice(1)) row.insertCell().textContent = value;
  }
  table.querySelector("[data-calculation-note]").textContent = note;
}

function updateProjectLinks(root, result = {}, data) {
  updateQuickLink(root,result,data);
  for (const link of root.querySelectorAll("[data-carry-floor-area]")) {
    const base = new URL(link.href).pathname;
    link.href = result.floorAreaSqFt > 0
      ? `${base}?areaSqFt=${encodeURIComponent(roundForInput(result.floorAreaSqFt))}#calculator`
      : base;
  }
}

function downloadPourPlan(form) {
  const data = serializeForm(form);
  const type = form.dataset.calculatorType;
  let result;
  try {
    result = calculate(type, data);
  } catch {
    compute(form);
    return;
  }

  const widths = data.riverMode === "segment" ? measuredSegmentWidths(data) : [data.avgWidth || data.width];
  const unit = data.unit === "metric" ? "cm" : "in";
  const rows = [
    [type === "river" ? "River table epoxy plan" : "Deep pour epoxy plan"],
    ["Length", data.length, unit],
    [data.riverMode === "segment" ? "Widths of equal-length sections" : "Width", ...widths, unit],
    ["Total depth", data.depth, unit],
    ["Waste (%)", data.wastePct],
    ["Seepage allowance (%)", data.includeSeepage ? data.seepagePct : 0],
    ["Seal-coat allowance (%)", data.includeSeal ? data.sealPct : 0],
    ["Cavity volume", result.rawText],
    ["Mixed resin to buy, before whole-kit rounding", result.primary, result.secondary],
    ["Part A / Part B for the cavity", result.splitText],
    ["Maximum layer thickness", data.maxDepth, unit],
    ["Maximum volume per lift (L)", data.maxLayerLiters],
    ["Maximum batch size (L)", data.maxBatchLiters],
    ["Lift and batch estimate", result.layersText],
    ["Product instructions", result.kitSource],
    ["Verify product conditions, including minimums and recoat instructions. Mix only what the current lift calls for."],
    [],
    ...(result.detailRows ? [["Lift", "Thickness", "Cavity volume", "Mixing batches"], ...result.detailRows, [result.detailNote], []] : []),
    ...(result.kitRows ? [["Mixed yield per kit", "Kits to buy", "Total mixed yield", "Spare after allowance"], ...result.kitRows, [result.kitNote]] : [])
  ];
  const instructions = "Check layer and batch limits, minimums and recoat conditions.";
  const localized = data.locale && data.locale !== "en"
    ? rows.map(row => row.map(cell => typeof cell === "string"
      ? toolText(data.locale, cell.startsWith("Verify product conditions") ? instructions : cell) : cell))
    : rows;
  downloadRows(type + "-epoxy-plan", localized);
}

function capturePanelFallbacks(shell) {
  if (!shell || panelFallbacks.has(shell)) return;
  const snapshot = {};
  const root = panelRoot(shell);
  PANEL_FALLBACK_SELECTORS.forEach((selector) => {
    const node = root.querySelector(selector);
    if (node) snapshot[selector] = node.innerHTML;
  });
  panelFallbacks.set(shell, snapshot);
}

function resetPanel(shell) {
  const snapshot = panelFallbacks.get(shell) || {};
  const root = panelRoot(shell);
  Object.entries(snapshot).forEach(([selector, html]) => {
    const node = root.querySelector(selector);
    if (node) node.innerHTML = html;
  });
  shell.querySelectorAll(".result-row").forEach((row) => { row.hidden = false; });
  updateCalculationDetails(root);
  updateProjectLinks(root);
  updateMaterialPlan(root);
  const scope = root.querySelector("[data-scope]");
  if (scope) {
    scope.hidden = true;
    scope.querySelector("button").onclick = null;
  }

  const section = shell.closest(".section") || shell.parentElement;
  if (section) {
    const stickyPrimary = section.querySelector("[data-sticky-primary]");
    if (stickyPrimary) stickyPrimary.textContent = "--";
    const stickyCostEl = section.querySelector("[data-sticky-cost]");
    const stickyCostVal = section.querySelector("[data-sticky-cost-value]");
    if (stickyCostVal) stickyCostVal.textContent = "";
    if (stickyCostEl) stickyCostEl.style.display = "none";
  }
}

function updatePanel(form, result, data) {
  const shell = form.closest(".calculator-shell");
  if (!shell) return;

  const root = panelRoot(shell);
  const setText = (selector, value) => {
    const node = root.querySelector(selector);
    if (node) node.textContent = value ?? "";
  };

  setText("[data-result-primary]", result.primary);
  root.querySelector("[data-result-primary]")?.classList.toggle("long-result",result.primary.length>13);
  setText("[data-result-secondary]", result.secondary);
  setText("[data-stat-raw]", result.rawText);
  setText("[data-stat-split]", result.splitText);
  setText("[data-stat-cost]", result.costText);
  setText("[data-stat-layers]", result.layersText);
  setText("[data-stat-kits]", result.kitText || "");
  setText("[data-compare-standard]", result.standardText);
  setText("[data-compare-conservative]", result.conservativeText);
  setText("[data-compare-product]", result.productText);
  setText("[data-product-heading]", result.product.heading);
  setText("[data-product-copy]", result.product.copy);
  updateCalculationDetails(root, result);
  updateProjectLinks(root, result, data);
  updateMaterialPlan(root, form.dataset.calculatorType, result, data);
  const scope = root.querySelector("[data-scope]");
  if (scope) scope.hidden = !result.worksheet;
  if (scope && result.worksheet) {
    const {title, note, rows, links = []} = result.worksheet;
    scope.hidden = false;
    scope.querySelector("h3").textContent = title;
    scope.querySelector("p").textContent = note;
    scope.querySelector(".sample-actions").replaceChildren(...links.filter(([, , area]) => area > 0).map(([text,slug,area])=>{
      const a = document.createElement("a");
      a.textContent = text;
      a.href = `/${slug}/?areaSqFt=${area}#calculator`;
      return a;
    }));
    scope.querySelector("button").onclick = () => downloadRows(form.dataset.calculatorType,rows);
  }

  // 结果清单里没有值、或和主结果完全一样的行不显示，避免同一个数字出现两遍
  shell.querySelectorAll(".result-row").forEach((row) => {
    const value = row.querySelector("dd")?.textContent.trim() || "";
    row.hidden = !value || value === result.primary;
  });

  const section = shell.closest(".section") || shell.parentElement;
  if (section) {
    const stickyPrimary = section.querySelector("[data-sticky-primary]");
    if (stickyPrimary) stickyPrimary.textContent = result.primary;
    const stickyCostEl2 = section.querySelector("[data-sticky-cost]");
    const stickyCostVal2 = section.querySelector("[data-sticky-cost-value]");
    // 浮动栏默认显示费用；个别计算器（如地坪成本）用 stickyCost 指定别的值
    const stickyCost = result.stickyCost ?? result.costText ?? "";
    if (stickyCostVal2) stickyCostVal2.textContent = stickyCost;
    if (stickyCostEl2) stickyCostEl2.style.display = stickyCost ? "flex" : "none";
  }

  const breakdown = root.querySelector("[data-breakdown-list]");
  if (breakdown) {
    breakdown.replaceChildren(...result.breakdown.map(item => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }));
  }

}

function compute(form) {
  const type = form.dataset.calculatorType;
  const computer = COMPUTERS[type];
  const shell = form.closest(".calculator-shell");

  if (!computer || !shell) return;

  try {
    clearError(form);
    const data = serializeForm(form);
    const result = calculate(type, data);
    updatePanel(form, result, data);
    form.dispatchEvent(new CustomEvent("estimate", {detail:{result,data,type}}));
  } catch (error) {
    form.dispatchEvent(new CustomEvent("estimate"));
    const message = error instanceof Error ? error.message : "";
    const english = /^(Enter |Choose |Check |Use |Set |The |Add |Select |Provide |Include |Confirm )/;
    showError(form, !message || (form.dataset.locale !== "en" && english.test(message))
      ? createResultText(runtimeOptions(serializeForm(form))).t("errGeneric") : message);
    resetPanel(shell);
  }
}

function handleUnitChange(form, nextUnit) {
  const previousUnit = form.dataset.unitState;
  const type = form.dataset.calculatorType;

  if (previousUnit && previousUnit !== nextUnit) {
    if (type === "garage-floor") {
      convertGarageFloorInputs(form, nextUnit);
    } else if (!["converter", "cost"].includes(type)) {
      convertLinearInputs(form, nextUnit);
    }
  }

  form.dataset.unitState = nextUnit;
  updateUnitLabels(form);
}

function applyQueryPresets(form, params) {
  const type = form.dataset.calculatorType;
  const slug = document.body.dataset.pageSlug;
  const localized = form.dataset.locale && form.dataset.locale !== "en";
  const loadRiverExample = type === "river" && params.get("example") === "segmented";
  const floorCoverage = slug === "epoxy-floor-coverage-calculator";
  const loadFloorExample = floorCoverage && params.get("example") === "garage-basement";
  const garageExample = floorCoverage && params.get("example") === "garage";
  const unitOptions = ["local-floor","local-price"].includes(type) ? ["metric"] : ["metric","imperial"];
  const allowedPresets = { unit: unitOptions, shape: type === "general" ? ["round", "rectangle", "sphere", "cube"] : ["round", "rectangle"], dimensionMode: ["area", "dimensions"], moldMethod: ["geometry", "capacity", "cube"], coverageGoal: ["area", "stock", ...(slug==="epoxy-coverage-calculator" ? ["kits"] : [])] };
  for (const [name, values] of Object.entries(allowedPresets)) {
    const value = name === "unit" && ((loadRiverExample && !localized) || loadFloorExample || garageExample) ? "imperial" : params.get(name);
    const input = form.querySelector(`[name="${name}"]`);
    if (input && values.includes(value)) input.value = value;
  }
  // Convert the default measurements before writing values supplied in the destination unit.
  handleUnitChange(form, form.querySelector('[name="unit"]')?.value || "");
  const set = (name, value) => {
    const field = form.querySelector(`[name="${name}"]`);
    if (field) field.value = value;
    return field;
  };
  if (type==="local-floor" && params.get("example")==="budget") {
    const prices = form.dataset.locale==="pt-BR" ? [140,360,35,250] : [60,125,16,100];
    ["primerPrice","finishPrice","laborRate","prepTotal"].forEach((key,i)=>set(key,prices[i]));
  }
  if (type==="coating" && ["pt-BR","es","fr","de","it"].includes(form.dataset.locale) && params.get("example")==="sika") {
    for (const [key,value] of Object.entries({dimensionMode:"area",areaUnit:"sqm",surfaceArea:36,coverageMethod:"mass",massRate:0.28,density:form.dataset.locale==="de"?1.48:1.4,coats:2,wastePct:10,edgePct:0,pricePerGallon:form.dataset.locale==="pt-BR"?85:28})) set(key,value);
  }
  const language=params.get("fromLang");
  if (["de","it"].includes(language)) {
    const isCoverage=slug==="epoxy-coverage-calculator";
    const notice=document.createElement("p");
    notice.className="field-note";
    notice.lang=language;
    notice.textContent=language==="de" ? "Dieser Rechner ist auf Englisch." : "Questo calcolatore è in inglese.";
    if (isCoverage) {
      notice.textContent+=language==="de" ? " Fläche in m² und Materialpreis pro Liter eingeben. Der Preis pro m² enthält keine Arbeitskosten." : " Inserisci area in m² e prezzo al litro. Il costo al m² esclude la manodopera.";
      form.dataset.currency="EUR";
      form.dataset.priceUnit="liter";
      for(const [key,value] of Object.entries({areaUnit:"sqm",surfaceArea:20,coverageMethod:"label",coverageUnit:"sqm-liter",coverageRate:5,edgePct:0,kitUnit:"liters",kitCoverageUnit:"sqm-liter",kitCoverageRate:5,availableKitUnit:"liters"})) set(key,value);
      set("pricePerGallon",28).closest(".field").querySelector("span").textContent="Material price (EUR / L)";
    }
    form.prepend(notice);
  }
  if (localized && type === "countertop" && params.get("example") === "kitchen") {
    handleUnitChange(form, "metric");
    const values = { ...kitchen, unit:"metric", length:250, width:60, runLength:300, runWidth:60,
      cutoutLength:60, cutoutWidth:50, edgeLength:400, edgeHeight:5, thickness:2, thicknessUnit:"mm", wastePct:10 };
    for (const [name, value] of Object.entries(values)) set(name, value);
    form.querySelector("[data-countertop]").open = true;
    updateUnitLabels(form);
  }
  if (slug === "countertop-epoxy-calculator" && params.get("example") === "kitchen") {
    handleUnitChange(form, "imperial");
    for (const [name, value] of Object.entries(kitchen)) set(name, value);
    form.querySelector("[data-countertop]").open=true;
    updateUnitLabels(form);
  }
  if (params.get("from") === "quick" && ["coating", "local-floor"].includes(type)) {
    const metric = params.get("unit") === "metric";
    const area = Number(params.get("length")) * Number(params.get("width")) * (metric ? 1 : 0.3048 ** 2);
    const perLiter = metric && params.get("rateBasis") === "liter";
    const rate = Number(params.get("coverageRate")) * (metric ? 1 : 0.3048 ** 2) / (perLiter ? 1 : 3.785411784);
    if (Number.isFinite(area) && area > 0 && Number.isFinite(rate) && rate > 0) {
      set("surfaceArea", roundForInput(area));
      for (const key of ["coats", "wastePct"]) if (params.has(key)) set(key, params.get(key));
      if (type === "coating") {
        set("dimensionMode", "area");
        set("areaUnit", "sqm");
        set("coverageMethod", "label");
        set("coverageUnit", "sqm-liter");
        set("coverageRate", roundForInput(rate));
        set("edgePct", 0);
      }
    }
  }
  if ((type === "general" || floorCoverage) && params.get("from") === "quick") {
    const fields = floorCoverage ? ["length", "width", "coats", "coverageRate", "wastePct"] :
      ["length", "width", "depth", "diameter", "depthRound", "wastePct"];
    for (const name of fields) {
      const value = params.get(name);
      if (value && /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value) && Number.isFinite(Number(value))) set(name, value);
    }
  }
  const preset = params.get("sizePreset");
  if (floorCoverage && ["20x20", "22x22", "24x24"].includes(preset)) {
    set("sizePreset", preset);
    applySizePreset(form, preset);
  }
  const areaSqFt = loadFloorExample
    ? FLOOR_BUDGET_EXAMPLE.reduce((total, zone) => total + zone.surfaceArea, 0)
    : Number(params.get("areaSqFt"));
  if (Number.isFinite(areaSqFt) && areaSqFt > 0) {
    if (floorCoverage) {
      const metric = form.dataset.unitState === "metric";
      set("floorMeasure", "area");
      set("floorArea", roundForInput(metric ? areaSqFt / SQUARE_FEET_PER_SQUARE_METER : areaSqFt));
    } else if (type === "flake" || type === "floor-budget") {
      set("areaUnit", "sqft");
      set("surfaceArea", roundForInput(areaSqFt));
    }
  }
  if (floorCoverage && areaSqFt > 0) {
    for(const key of ["coverageRate","coats","wastePct","kitSize"]) {
      const value=params.get(key);
      if(value && Number.isFinite(Number(value)) && Number(value)>=0) set(key,value);
    }
    if (params.has("kitSize") && ["gallons","liters"].includes(params.get("kitUnit"))) {
      set("kitUnit",params.get("kitUnit"));
      form.elements.kitSize.closest("details").open=true;
    }
  }
  if (garageExample && !(areaSqFt>0)) {
    set("floorMeasure","dimensions");
    set("sizePreset",garage.length+"x"+garage.width);
    set("length",garage.length);
    set("width",garage.width);
  }
  if (loadFloorExample || garageExample) {
    for (const [name, value] of Object.entries(floorCoating)) set(name, value);
    form.elements.kitSize.closest("details").open = true;
  }
  if (type === "floor-cost" && params.get("example") === "garage") {
    for (const [name, value] of Object.entries(garage)) set(name, value);
  }
  const product = params.get("pourProduct");
  if (Object.hasOwn(POUR_PRODUCTS, product)) set("pourProduct", product)?.closest("details")?.setAttribute("open", "");

  if (loadRiverExample) {
    if (localized) handleUnitChange(form, "metric");
    const values = localized ? {unit:"metric",riverMode:"segment",length:180,depth:3.8,segmentWidth1:12,
      segmentWidth2:15,segmentWidth3:18,wastePct:12,maxDepth:"",maxBatchLiters:"",maxLayerLiters:""} : river;
    for (const [name, value] of Object.entries(values)) set(name, value);
    form.querySelectorAll('[name="includeSeepage"], [name="includeSeal"]').forEach(input => { input.checked = false; });
    form.querySelector('[name="maxDepth"]').closest("details").open = true;
  }

  const mold = params.get("moldPreset");
  if(type==="mold" && params.get("example")==="six"){
    for(const [k,v] of Object.entries({moldMethod:"capacity",capacityMl:35,count:6,wastePct:10})) set(k,v);
  }
  if(type==="mix-ratio" && params.get("example")==="fathom"){
    for(const [k,v] of Object.entries({mixUnit:"g",quantity:144,ratioA:100,ratioB:44,batchCount:1})) set(k,v);
  }
  if(type==="coating" && params.get("example")==="liter"){
    for(const [k,v] of Object.entries({coverageGoal:"stock",stockQuantity:1,stockUnit:"L",stockMethod:"wet",stockThickness:1,coats:1,wastePct:0,edgePct:0})) set(k,v);
  }
  if (slug === "resin-mold-calculator" && ["jewelry", "tray"].includes(mold)) {
    if (!["geometry", "capacity"].includes(params.get("moldMethod"))) set("moldMethod", "capacity");
    set("capacityMl", mold === "jewelry" ? "3" : "442.45");
    set("count", mold === "jewelry" ? "10" : "1");
    set("wastePct", mold === "jewelry" ? "15" : "8");
  }
}

// The three quick projects remember measurements separately while sharing a unit selector.
function initCalculator(form) {
  const shell = form.closest(".calculator-shell");
  capturePanelFallbacks(shell);
  if (form.dataset.calculatorType === "instant") return;
  form.addEventListener("submit", e => e.preventDefault());
  const sticky=panelRoot(shell).querySelector("[data-sticky-summary]");
  if (sticky) {
    const inputs = shell.querySelector(".calculator-panel");
    const summary = shell.querySelector(".result-panel");
    // Put the explanation on the shorter side, or across both when heights match.
    const layout = new ResizeObserver(() => {
      const difference = inputs.offsetHeight - summary.offsetHeight;
      const next = difference > 115 ? "right" : difference < -115 ? "left" : "across";
      if (shell.dataset.explanation !== next) shell.dataset.explanation = next;
    });
    layout.observe(inputs);
    layout.observe(summary);
  }
  const unit = form.querySelector('[name="unit"]');
  form.dataset.unitState = unit?.value || "";
  const quick = location.hash.startsWith("#quick=");
  const params = new URLSearchParams(quick ? location.hash.slice(7) : location.search);
  if (quick) requestAnimationFrame(() => document.getElementById("calculator")?.scrollIntoView());
  applyQueryPresets(form, params);
  setupBudgetZones(form, params.get("example") === "garage-basement");
  form.querySelectorAll("button[data-density]").forEach(button=>button.onclick=()=>{
    form.elements.stockDensity.value=button.dataset.density;
    compute(form);
  });
  form.querySelectorAll("[data-stock-mm]").forEach(button => button.onclick = () => {
    form.elements.stockThickness.value = button.dataset.stockMm;
    compute(form);
  });
  form.querySelectorAll("[data-stock-amount]").forEach(button => button.onclick = () => {
    form.elements.stockQuantity.value = button.dataset.stockAmount;
    form.elements.stockUnit.value = button.dataset.stockUnit;
    form.querySelectorAll('[data-pill-name="stockUnit"] button').forEach(option => {
      const active = option.dataset.value === button.dataset.stockUnit;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-pressed",String(active));
    });
    updateConditionalGroups(form);
    compute(form);
  });
  if (form.dataset.calculatorType === "mix-ratio") {
    const {mixUnit, quantity, ratioA, ratioB, batchCount} = form.elements;
    const note = form.querySelector("[data-basis-note]");
    const unitScale = { mL: 1, L: 1000, "fl oz": 29.5735295625, "US gal": 3785.411784,
      g: 1, kg: 1000, oz: 28.349523125, lb: 453.59237 };
    let previous = mixUnit.value;
    mixUnit.addEventListener("change", () => {
      if (MIX_RATIO_UNITS[mixUnit.value].basis !== MIX_RATIO_UNITS[previous].basis) {
        quantity.value = ratioA.value = ratioB.value = "";
        note.hidden = false;
      } else if (quantity.value) {
        quantity.value = roundForInput(quantity.valueAsNumber * unitScale[previous] / unitScale[mixUnit.value]);
      }
      previous = mixUnit.value;
    });
    form.querySelectorAll("[data-mix]").forEach(button => button.onclick = () => {
      const mass = button.dataset.mix === "weight";
      mixUnit.value = mass ? "g" : "mL";
      previous = mixUnit.value;
      quantity.value = mass ? 290 : 300;
      ratioA.value = mass ? 100 : 1;
      ratioB.value = mass ? 45 : 1;
      batchCount.value = 2;
      note.hidden = true;
      compute(form);
    });
  }
  form.querySelectorAll("[data-pill-toggle]").forEach((toggle) => {
    const value = toggle.querySelector("input")?.value;
    toggle.querySelectorAll(".pill-toggle__btn").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.value === value);
      button.setAttribute("aria-pressed", String(button.dataset.value === value));
    });
  });
  const coverageRateFactors = { "sqft-gallon": 0.09290304 / 3.785411784, "sqm-liter": 1 };
  const volumeFactors = { gallons: 3.785411784, liters: 1 };
  const convertedFields = { packageUnit: "packageLb", areaUnit: "surfaceArea", thicknessUnit: "thickness", coverageUnit: "coverageRate",
    kitCoverageUnit: "kitCoverageRate", kitUnit: "kitSize", availableKitUnit: "availableKitSize", costUnit: "quantity" };
  const unitFactors = {
    packageUnit: {lb: KG_PER_LB, kg: 1},
    kitUnit: volumeFactors, availableKitUnit: volumeFactors, costUnit: volumeFactors,
    areaUnit: { sqft: 144, sqm: 10000 / CM_PER_INCH ** 2 },
    thicknessUnit: { in: 1, mm: 1 / 25.4, mil: 0.001 },
    coverageUnit: coverageRateFactors,
    kitCoverageUnit: coverageRateFactors
  };
  const previousUnits = Object.fromEntries(Object.keys(unitFactors).map(name => [name, form.querySelector(`[name="${name}"]`)?.value]));
  updateConditionalGroups(form);
  compute(form);


  form.addEventListener("input", (event) => {
    if (event.target.type === "number" || event.target.type === "text") compute(form);
  });

  form.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches('[name="unit"]')) {
      handleUnitChange(form, target.value);
    }
    if (unitFactors[target.name]) {
      const valueField = convertedFields[target.name];
      const input = form.querySelector(`[name="${valueField}"]`);
      const previous = previousUnits[target.name];
      const next = target.value;
      if (input?.value && previous && previous !== next) input.value = roundForInput(Number(input.value) * unitFactors[target.name][previous] / unitFactors[target.name][next]);
      if (target.name === "areaUnit" && previous && previous !== next) {
        const otherCost = form.querySelector('[name="otherCost"]');
        if (otherCost?.value) otherCost.value = roundForInput(Number(otherCost.value) * unitFactors.areaUnit[next] / unitFactors.areaUnit[previous]);
      }
      previousUnits[target.name] = next;
      updateUnitLabels(form);
    }

    // 选了车库尺寸预设就填入长宽；手动改长宽时预设切回“自定义”
    if (target.matches('[name="sizePreset"]')) {
      applySizePreset(form, target.value);
    } else if (target.matches('[name="length"], [name="width"]')) {
      const preset = form.querySelector('[name="sizePreset"]');
      if (preset) preset.value = "custom";
    }

    updateConditionalGroups(form);
    compute(form);
  });

  panelRoot(shell).querySelector("[data-download-pour-plan]")?.addEventListener("click", () => downloadPourPlan(form));

  const addSegmentButton = form.querySelector("[data-add-segment]");
  if (addSegmentButton) {
    addSegmentButton.addEventListener("click", () => {
      addSegmentField(form);
      updateUnitLabels(form);
      compute(form);
    });
  }
}

if (typeof document !== "undefined") {
// Following the same URL with a fragment only scrolls. Restore the example even after edits.
document.addEventListener("click",event=>{
  const a=event.target.closest("a[href]");
  if (!a || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target=new URL(a.href);
  if (target.origin===location.origin && target.pathname===location.pathname &&
      target.search===location.search && target.searchParams.has("example") && target.hash==="#calculator") {
    event.preventDefault();
    history.replaceState(history.state,"",a.href);
    location.reload();
  }
});
document.querySelectorAll(".calculator-root").forEach((form) => {
  if (form instanceof HTMLFormElement) {
    initCalculator(form);
  }
});

/* ---- Pill Toggle interaction ---- */
document.addEventListener("click", (event) => {
  const btn = event.target.closest(".pill-toggle__btn");
  if (!btn) return;

  const toggle = btn.closest("[data-pill-toggle]");
  if (!toggle) return;

  const hiddenInput = toggle.querySelector('input[type="hidden"]');
  if (!hiddenInput) return;

  // Update active state
  toggle.querySelectorAll(".pill-toggle__btn").forEach((b) => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
  btn.classList.add("is-active");
  btn.setAttribute("aria-pressed", "true");

  // Update value
  hiddenInput.value = btn.dataset.value;

  // Trigger change on the form so existing logic picks it up
  const form = hiddenInput.closest("form");
  if (form) {
    hiddenInput.dispatchEvent(new Event("change", { bubbles: true }));
    hiddenInput.dispatchEvent(new Event("input", { bubbles: true }));
  }
});
}
