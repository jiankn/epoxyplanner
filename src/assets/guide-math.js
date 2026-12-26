// The static example and the editable worksheet share these calculations.
// Inputs use the units in the guide. Keep ceilings independent of display precision.
const clean = n => Number(n.toPrecision(15));
const packs = (need, size) => Math.ceil(clean(need / size));
const surplus = (supply, need) => Math.max(0, clean(supply) - clean(need));

export const worksheets = {
  coverage: {
    defaults: { size: 5, density: 1.1, thickness: 2, extra: 10, area: 4 },
    calculate({size, density, thickness, extra, area}, unit) {
      const liters = unit === "kg" ? size / density : size;
      const adjusted = thickness * (1 + extra / 100);
      const count = packs(area * adjusted, liters);
      return { netArea: liters / thickness, usableArea: liters / adjusted,
        needed: area * adjusted, count, spare: surplus(count * liters, area * adjusted) };
    }
  },
  channel: {
    defaults: { length1: 120, width1: 12, length2: 60, width2: 18, depth: 3.8 },
    calculate({ length1, width1, length2, width2, depth }) {
      const first = length1 * width1 * depth / 1000;
      const second = length2 * width2 * depth / 1000;
      const unweighted = (width1 + width2) / 2 * (length1 + length2) * depth / 1000;
      return { first, second, net: first + second, unweighted };
    }
  },
  profile: {
    defaults: { volume: 3, area1: 1.5, area2: 0.1 },
    calculate({volume, area1, area2}) {
      return { film1: volume / area1, film2: volume / area2, relative: area1 / area2 };
    }
  },
  waste: {
    defaults: { volume: 8.8, extra: 12, residue: 20, batches: 4, kit: 5 },
    calculate({volume, extra, residue, batches, kit}) {
      const fixed = residue * batches / 1000;
      const needed = volume * (1 + extra / 100) + fixed;
      return { fixed, needed, count: packs(needed, kit), effective: (needed / volume - 1) * 100 };
    }
  },
  downtime: {
    defaults: { area: 36, surcharge: 1, days: 1, daily: 50 },
    calculate({area, surcharge, days, daily}) {
      const premium = area * surcharge;
      return { premium, breakEven: premium / days, benefit: daily * days - premium };
    }
  },
  repair: {
    defaults: { area: 24, patch: 2, rate: 0.25, pack: 2, price: 60 },
    calculate({area, patch, rate, pack, price}) {
      if (patch > area) return null;
      const partial = packs(patch * rate, pack), complete = packs(area * rate, pack);
      return { partial, unused: surplus(partial * pack, patch * rate), complete, difference: (complete - partial) * price };
    }
  },
  strip: {
    defaults: { area: 36, trial: 9, used: 2.7, rate: 0.25 },
    calculate({area, trial, used, rate}) {
      if (trial > area) return null;
      return { actualRate: used / trial, planned: area * rate, forecast: area * used / trial,
        remaining: (area - trial) * used / trial };
    }
  },
  river: {
    defaults: { length: 180, depth: 3.8, extra: 12, kit: 4, kits: 3 },
    calculate({length, depth, extra, kit, kits}) {
      const perCm = length * depth / 1000 * (1 + extra / 100);
      return { stock: kit * kits, perCm, maxWidth: kit * kits / perCm };
    }
  },
  counter: {
    defaults: { area: 3, edge: 5, height: 4, thickness: 2, extra: 10, kit: 4 },
    calculate({area, edge, height, thickness, extra, kit}) {
      const faces = edge * height / 100;
      const needed = (area + faces) * thickness * (1 + extra / 100);
      const count = packs(needed, kit);
      return { faces, needed, count, spare: surplus(count * kit, needed) };
    }
  },
  layers: {
    defaults: { total: 60, area: 0.2, min: 15, max: 25, limit: 5 },
    calculate({total, area, min, max, limit}) {
      if (min > max) return null;
      const lifts = Math.max(packs(total, max), packs(total * area, limit));
      if (clean(total / lifts) < min) return { impossible: total / lifts };
      return { lifts, liftDepth: total / lifts, perLayer: area * total / lifts, net: area * total };
    }
  },
  primer: {
    defaults: { trial: 0.25, sample: 100, area: 3, thickness: 2, extra: 10 },
    calculate({trial, sample, area, thickness, extra}) {
      const spread = sample / 1000 / trial;
      const adjusted = area * (1 + extra / 100);
      return { spread, primer: spread * adjusted, top: thickness * adjusted };
    }
  },
  sag: {
    defaults: { length: 180, width: 60, sag: 1, missing: 1.5 },
    calculate({length, width, sag, missing}) {
      const displacement = length * width / 10000 * sag;
      return { displacement, residual: missing - displacement, equivalent: missing * 10000 / (length * width) };
    }
  },
  insert: {
    defaults: { length: 80, width: 40, thickness: 5, diameter: 20, density: 1.1 },
    calculate({length, width, thickness, diameter, density}) {
      if (diameter > Math.min(length,width)) return null;
      const full = length * width * thickness / 10000;
      const insert = Math.PI * (diameter / 2) ** 2 * thickness / 10000;
      return { full, insert, net: full - insert, mass: (full - insert) * density };
    }
  },
  order: {
    defaults: { mass: 10.56, small: 1, price1: 35, large: 5, price2: 150 },
    calculate({mass, small, price1, large, price2}) {
      if (small >= large || packs(mass,large) > 10000) return null;
      let best;
      for (let big = 0; big <= packs(mass,large); big++) {
        const little = Math.max(0, packs(clean(mass - clean(big * large)), small));
        const cost = clean(little * price1 + big * price2);
        const unused = surplus(little * small + big * large, mass);
        if (!best || cost < best.cost || (cost === best.cost && unused < best.unused)) {
          best = { little, big, cost, unused };
        }
      }
      return best;
    }
  }
};

const allowZero = new Set(["extra", "residue", "daily", "surcharge", "sag", "missing", "edge", "height"]);
const integers = new Set(["batches", "kits"]);

export function validField(key, value) {
  return Number.isFinite(value) && value <= (key === "extra" ? 100 : 1e9)
    && (value > 0 || (value === 0 && allowZero.has(key))) && (!integers.has(key) || Number.isInteger(value));
}

export function evaluateGuide(id, data, unit = "kg") {
  const sheet = worksheets[id];
  if (!sheet || !["kg","L"].includes(unit)) return null;
  for (const key of Object.keys(sheet.defaults)) {
    if (id === "coverage" && unit === "L" && key === "density") continue;
    if (!validField(key, data[key])) return null;
  }
  const result = sheet.calculate(data, unit);
  if (!result || Object.values(result).some(n => !Number.isFinite(n) || Math.abs(n) > Number.MAX_SAFE_INTEGER)) return null;
  return Object.fromEntries(Object.entries(result).map(([k,n])=>[k,clean(n)]));
}

export function shown(value, locale, unit) {
  const currency = {"€":"EUR", "$":"USD", "R$":"BRL"}[unit];
  if (currency) return new Intl.NumberFormat(locale, {style:"currency", currency}).format(value);
  const options = Math.abs(value) < 0.001 ? { maximumSignificantDigits: 3 } : { maximumFractionDigits: 3 };
  return new Intl.NumberFormat(locale, options).format(value) + (unit ? " " + unit : "");
}
