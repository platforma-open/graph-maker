import { BlockModelV3, createPFrameForGraphs, type InferOutputsType } from "@platforma-sdk/model";
import { kind } from "@platforma-open/milaboratories.graph-maker.kind";
import { blockDataModel } from "./dataModel";
import { applyParams, deriveTemplateParams } from "./params";
import type { BlockArgs } from "./types";

export { blockDataModel } from "./dataModel";
export * from "./types";

export const platforma = BlockModelV3.create({ dataModel: blockDataModel, kind })
  .args<BlockArgs>(() => ({}))
  .templateParams(deriveTemplateParams)
  .applyParams(applyParams)
  .sections((ctx) => {
    const graphRoutes = ctx.data.graphs.map((gs) => ({
      type: "link" as const,
      href: `/graph?id=${gs.id}` as const,
      label: gs.label,
    }));
    return [
      ...graphRoutes,
      {
        type: "link" as const,
        href: "/" as const,
        appearance: "add-section" as const,
        label: "New Graph",
      },
    ];
  })
  .outputWithStatus("pFrame", (ctx) => createPFrameForGraphs(ctx))
  .done();

export type Platforma = typeof platforma;
export type BlockOutputs = InferOutputsType<typeof platforma>;
