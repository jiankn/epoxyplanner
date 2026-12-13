// Inputs are shared by the homepage examples and the live tools.
export const floorCoating = { coats: 2, coverageRate: 160, wastePct: 7, kitUnit: "gallons", kitSize: 3 };
export const garage = { length: 20, width: 20, system: "pro-epoxy", condition: "good" };
export const kitchen = {
  unit: "imperial", dimensionMode: "dimensions", shape: "rectangle",
  length: 96, width: 24, runLength: 36, runWidth: 24, cutoutLength: 24, cutoutWidth: 24,
  edgeLength: 120, edgeHeight: 1.5, thickness: 0.125, thicknessUnit: "in",
  coverageMethod: "thickness", coats: 1, wastePct: 8, edgePct: 0
};
export const river = {
  riverMode: "segment", length: 72, depth: 3, segmentWidth1: 3, segmentWidth2: 5, segmentWidth3: 7,
  wastePct: 10, maxDepth: 1, maxBatchLiters: 4, mixRatio: "2:1", kitUnit: "gallons", kitSize: 1.5,
  pourProduct: "custom"
};
