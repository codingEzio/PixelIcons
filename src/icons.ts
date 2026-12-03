import grids from "../grids.json" with { type: "json" };

/** Editable dot grids live in grids.json. */
export type IconCategory =
  | "navigation"
  | "actions"
  | "categories"
  | "status"
  | "typography"
  | "brands"
  | "playback";
export type IconDefinition = {
  readonly name: string;
  readonly category: IconCategory;
  readonly rows: readonly string[];
  readonly canvas: number;
  readonly origin: number;
  readonly step: number;
  readonly radius: number;
  readonly aliasOf?: string;
};

export const icons = grids as readonly IconDefinition[];
