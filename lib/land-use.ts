export const landUses = [
  "agricultural",
  "orchard",
  "residential",
  "farmhouse",
  "coastal",
  "tea",
  "commercial",
  "forest-edge",
] as const;

export type LandUse = (typeof landUses)[number];

export type LandUseMeta = {
  label: string;
  swatch: string;
  note: string;
};

export const landUseMeta: Record<LandUse, LandUseMeta> = {
  agricultural: {
    label: "Agricultural",
    swatch: "var(--wheat)",
    note: "Fields and open cultivation.",
  },
  orchard: {
    label: "Orchard",
    swatch: "var(--leaf)",
    note: "Fruit, vine, and spice rows.",
  },
  residential: {
    label: "Residential",
    swatch: "var(--clay)",
    note: "Plots at the edge of a town.",
  },
  farmhouse: {
    label: "Farmhouse",
    swatch: "var(--brass)",
    note: "A house-sized holding outside the city.",
  },
  coastal: {
    label: "Coastal",
    swatch: "var(--sea)",
    note: "Land within reach of the shore.",
  },
  tea: {
    label: "Tea garden",
    swatch: "var(--pine)",
    note: "Slopes planted to tea.",
  },
  commercial: {
    label: "Commercial",
    swatch: "var(--indigo)",
    note: "Ground beside a growing corridor.",
  },
  "forest-edge": {
    label: "Forest edge",
    swatch: "var(--forest)",
    note: "The margin where cultivation meets forest.",
  },
};

export function isLandUse(value: string | null): value is LandUse {
  return landUses.some((use) => use === value);
}
