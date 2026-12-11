import { DataModelBuilder } from "@platforma-sdk/model";
import { kind } from "@platforma-open/milaboratories.graph-maker.kind";
import type { BlockData, LegacyBlockArgs, LegacyUiState } from "./types";

export const blockDataModel = new DataModelBuilder({ kind })
  .from<BlockData>("v1")
  // Legacy V1 stored the graph list under `uiState.graphs`; args was always empty.
  .upgradeLegacy<LegacyBlockArgs, LegacyUiState>(({ uiState }) => ({
    graphs: uiState?.graphs ?? [],
  }))
  // The defaults only: the block declares `applyParams`, so a block created from
  // params is `applyParams(defaults, params)` and `init` never sees them.
  .init(() => ({ graphs: [] }));
