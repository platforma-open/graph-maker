import type { BlockParams, GraphSeed } from "@platforma-open/milaboratories.graph-maker.kind";
import {
  convertDataBindAesToSeed,
  convertOptionsStateToSeed,
  getDataBindAesFromSeed,
  getOptionsStateFromSeed,
} from "./seedOptions";
import type { BlockData, GraphPageState } from "./types";

/**
 * Derives the params a project exported as a template hands the block it seeds — the inverse
 * of {@link applyParams}.
 *
 * The fields a page can be re-created from travel: the chart, and the data mapping, with every
 * source id taken apart so the SDK can repoint its references at the new project's blocks. The
 * rest of `GraphMakerState` is per-view bookkeeping and does not travel; see `GraphSeed` and
 * `SourceId` in the kind.
 */
export function deriveTemplateParams(data: BlockData): BlockParams {
  return {
    graphs: data.graphs.map((g) => ({
      id: g.id,
      label: g.label,
      chartType: g.settings.chartType,
      template: g.state.template,
      optionsState: g.state.optionsState && convertOptionsStateToSeed(g.state.optionsState),
      // Carried whole; see `GraphSeed` in the kind for why not as a difference from the
      // defaults. What is left behind is per-view bookkeeping — the open tab, the zoom, the
      // lasso, whether the tooltip hint was shown — and `usedDefaultOptions`, which records
      // which defaults were already applied and would stop the new project's from being.
      axesSettings: g.state.axesSettings,
      layersSettings: g.state.layersSettings,
      statisticsSettings: g.state.statisticsSettings,
      dataBindAes: g.state.dataBindAes && convertDataBindAesToSeed(g.state.dataBindAes),
    })),
  };
}

/**
 * Puts params onto block data — the inverse of {@link deriveTemplateParams}. A block created
 * from params gets them on top of its defaults; a block reconfigured by them gets them on top
 * of its current data.
 *
 * The pages are the params' own: the ones they list, in their order, each with the chart, data
 * mapping and settings they say. A setting the params leave out is unset, as on a page the
 * reader just created. What the params do not carry — the open tab, the zoom, the lasso,
 * `usedDefaultOptions`, the tooltip hint — stays with the page of the same id. A page whose
 * chart type the params change keeps nothing: its view state belongs to the old chart.
 *
 * The page title mirrors the label (the editor writes both at once), so it follows the label
 * when the params rename the page and is kept as it is otherwise.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  const pages = new Map(data.graphs.map((g) => [g.id, g]));
  return {
    ...data,
    graphs: params.graphs.map((seed) => keepViewState(pageFromSeed(seed), pages.get(seed.id))),
  };
}

// Internals

/**
 * Rebuild a page from its seed: what `MainPage.addSection` writes for a brand-new page, plus
 * the data mapping and settings when the seed carries them. A page seeded without a mapping is
 * indistinguishable from one the reader just created.
 */
function pageFromSeed(seed: GraphSeed): GraphPageState {
  return {
    id: seed.id,
    label: seed.label,
    state: {
      template: seed.template,
      title: seed.label,
      ...(seed.optionsState ? { optionsState: getOptionsStateFromSeed(seed.optionsState) } : {}),
      ...(seed.axesSettings ? { axesSettings: seed.axesSettings } : {}),
      ...(seed.layersSettings ? { layersSettings: seed.layersSettings } : {}),
      ...(seed.statisticsSettings ? { statisticsSettings: seed.statisticsSettings } : {}),
      ...(seed.dataBindAes ? { dataBindAes: getDataBindAesFromSeed(seed.dataBindAes) } : {}),
    },
    settings: { chartType: seed.chartType },
  };
}

/**
 * The page the params describe, holding the view state of `kept`, the page of the same id:
 * every field of its state that {@link deriveTemplateParams} leaves behind.
 */
function keepViewState(page: GraphPageState, kept: GraphPageState | undefined): GraphPageState {
  if (kept === undefined || kept.settings.chartType !== page.settings.chartType) return page;
  const {
    template: _template,
    optionsState: _optionsState,
    axesSettings: _axesSettings,
    layersSettings: _layersSettings,
    statisticsSettings: _statisticsSettings,
    dataBindAes: _dataBindAes,
    title,
    ...viewState
  } = kept.state;
  return {
    ...kept,
    ...page,
    state: {
      ...viewState,
      ...page.state,
      title: kept.label === page.label ? title : page.state.title,
    },
    settings: { ...kept.settings, ...page.settings },
  };
}
