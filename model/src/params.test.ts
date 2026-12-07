import { describe, expect, test } from "vitest";
import { canonicalizeJson } from "@platforma-sdk/model";
import type { GraphMakerState } from "@milaboratories/graph-maker";
import { kind } from "@platforma-open/milaboratories.graph-maker.kind";
import type { BlockParams, SourceId } from "@platforma-open/milaboratories.graph-maker.kind";
import { blockDataModel } from "./dataModel";
import { applyParams, deriveTemplateParams } from "./params";
import type { BlockData, GraphPageState } from "./types";

const defaults = (): BlockData => blockDataModel.getDefaultData().data;

/** Params as the block receives them: through JSON, then through the kind's parser. */
const transport = (params: BlockParams): BlockParams =>
  kind.parseInitializationParams(JSON.parse(JSON.stringify(params)));

/** Data as the block stores it: JSON, so no undefined keys. */
const stored = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const templateParams = (data: BlockData) => transport(deriveTemplateParams(data));

const ref = { __isRef: true, blockId: "block1", name: "pf" };
const column = (name: string, type = "Double"): string =>
  canonicalizeJson<SourceId>({ kind: "column", name: canonicalizeJson({ ref, name }), type });
const axis = (name: string): string =>
  canonicalizeJson<SourceId>({
    kind: "axis",
    name,
    type: "String",
    domain: { "pl7.app/blockId": "block1" },
  });

const sample = axis("pl7.app/sampleId");
const expression = column("pl7.app/rna-seq/expression");
const cluster = column("pl7.app/rna-seq/cluster", "String");

/**
 * The defaults graph-maker applied to a page, by input. Its type names every input of every
 * chart type, so the inputs no default went to are listed empty.
 */
const usedDefaultOptions: GraphMakerState["usedDefaultOptions"] = {
  y: [{ selectedSource: expression }],
  primaryGrouping: [{ selectedSource: cluster }],
  secondaryGrouping: [],
  filters: [],
  tabBy: [],
  facetBy: [],
  x: [],
  xGroupBy: [],
  yGroupBy: [],
  xSortBy: [],
  ySortBy: [],
  value: [],
  valueSize: [],
  valueColor: [],
  grouping: [],
  highlight: [],
  label: [],
  shape: [],
  size: [],
  opacity: [],
  tooltipContent: [],
  additionalCurves: [],
  annotationsX: [],
  annotationsY: [],
  height: [],
  labels: [],
  tableContent: [],
  nodeColor: [],
  nodeShape: [],
  nodeSize: [],
  lineColor: [],
  heatmapForSequence: [],
  heatmapAnnotation: [],
  heatmapAxis: [],
  heatmapGroup: [],
  selectionStage: [],
  weight: [],
};

/** What the reader leaves behind on a page by working with it; none of it travels. */
const viewState: Partial<GraphMakerState> = {
  currentTab: "statistics",
  zoomState: 150,
  selectedPolygons: [
    {
      points: [
        [0, 0],
        [1, 0],
        [1, 1],
      ],
      closed: true,
    },
  ],
  usedDefaultOptions,
  tooltipHintWasShown: true,
};

function boxPage(): GraphPageState {
  return {
    id: "1",
    label: "Expression by cluster",
    state: {
      title: "Expression by cluster",
      template: "box",
      optionsState: {
        type: "discrete",
        components: {
          y: { type: "simple", selectorStates: [{ selectedSource: expression }] },
          primaryGrouping: { type: "simple", selectorStates: [{ selectedSource: cluster }] },
          filters: {
            type: "filter",
            selectorStates: [
              {
                selectedSource: expression,
                type: "range",
                selectedFilterRange: { min: 0, max: 10 },
              },
              { selectedSource: sample, type: "subset", selectedFilterValues: ["s1", "s2"] },
            ],
          },
        },
        dividedAxes: { [sample]: true },
      },
      axesSettings: { axisX: { gridlines: false, axisLabelsAngle: 45 } },
      layersSettings: { box: { showOutliers: false, gapWidth: 0.3 } },
      statisticsSettings: { overall: { data: { testMethod: "kruskal" } } },
      dataBindAes: {
        [cluster]: {
          type: "categorical",
          palette: "magnetic",
          naAes: { color: "#cccccc", lineShape: "dashed", dotShape: "4" },
          order: ["b", "a"],
          hidden: { a: true },
          mapping: {
            a: { aes: { color: "#e00000" }, colorIdx: 3 },
            b: { aes: { dotShape: "21" }, colorIdx: 0 },
          },
        },
      },
      ...viewState,
    },
    settings: { chartType: "discrete" },
  };
}

/** A page created and opened, never bound to data. */
function umapPage(): GraphPageState {
  return {
    id: "2",
    label: "UMAP",
    state: { title: "UMAP", template: "dots", zoomState: 80 },
    settings: { chartType: "scatterplot-umap" },
  };
}

const filled = (): BlockData => stored({ graphs: [boxPage(), umapPage()] });

/** Data the params have nothing to say about, to apply them onto. */
const unrelated = (): BlockData =>
  stored({
    graphs: [
      {
        id: "7",
        label: "Other",
        state: { title: "Other", template: "violin", ...viewState },
        settings: { chartType: "discrete" },
      },
    ],
  });

function page(data: BlockData, id: string): GraphPageState {
  const found = data.graphs.find((g) => g.id === id);
  if (!found) throw new Error(`no page ${id}`);
  return found;
}

describe("applyParams laws", () => {
  const datas = { defaults, filled, unrelated };
  const params = {
    empty: () => transport({ graphs: [] }),
    filled: () => templateParams(filled()),
    renamed: () => {
      const p = templateParams(filled());
      p.graphs[0].label = "Renamed";
      p.graphs[1].template = "dots";
      return p;
    },
  };

  for (const [dName, d] of Object.entries(datas)) {
    test(`applying its own params to ${dName} data changes nothing`, () => {
      const data = d();
      expect(stored(applyParams(data, templateParams(data)))).toStrictEqual(data);
    });

    for (const [pName, p] of Object.entries(params)) {
      test(`${pName} params project the same from ${dName} data as from the defaults`, () => {
        const onData = applyParams(d(), p());
        const onDefaults = applyParams(defaults(), p());
        expect(templateParams(stored(onData))).toStrictEqual(templateParams(stored(onDefaults)));
      });
    }
  }
});

describe("applyParams", () => {
  test("on the defaults, builds the pages a block created from params got before", () => {
    const params = templateParams(filled());
    const created = stored(applyParams(defaults(), params));

    // Each page rebuilt from its seed: chart, mapping and settings, titled by its label, no
    // view state.
    const seeded: Record<string, unknown> = { ...boxPage().state };
    for (const key of Object.keys(viewState)) delete seeded[key];
    expect(created).toStrictEqual(
      stored({
        graphs: [
          { ...boxPage(), state: seeded },
          { ...umapPage(), state: { title: "UMAP", template: "dots" } },
        ],
      }),
    );
  });

  test("keeps the view state of a page whose mapping and settings change", () => {
    const params = templateParams(filled());
    params.graphs[0].template = "violin";
    delete params.graphs[0].optionsState;
    delete params.graphs[0].layersSettings;
    params.graphs[0].axesSettings = { axisX: { gridlines: true } };

    const box = page(applyParams(filled(), transport(params)), "1");

    expect(box.state.template).toBe("violin");
    // Absent from the params means unset, not unchanged.
    expect(box.state).not.toHaveProperty("optionsState");
    expect(box.state).not.toHaveProperty("layersSettings");
    expect(box.state.axesSettings).toStrictEqual({ axisX: { gridlines: true } });
    expect(box.state.statisticsSettings).toStrictEqual(boxPage().state.statisticsSettings);
    expect(box.state).toMatchObject(viewState);
    expect(box.state.title).toBe("Expression by cluster");
  });

  test("a renamed page takes the new label as its title", () => {
    const params = templateParams(filled());
    params.graphs[0].label = "Renamed";

    const box = page(applyParams(filled(), transport(params)), "1");

    expect(box.label).toBe("Renamed");
    expect(box.state.title).toBe("Renamed");
    expect(box.state).toMatchObject(viewState);
  });

  test("a page whose chart type changes keeps nothing", () => {
    const params = templateParams(filled());
    params.graphs[0] = { ...params.graphs[0], chartType: "scatterplot", template: "dots" };
    delete params.graphs[0].optionsState;

    const box = page(applyParams(filled(), transport(params)), "1");

    expect(box.settings.chartType).toBe("scatterplot");
    for (const key of Object.keys(viewState)) expect(box.state).not.toHaveProperty(key);
  });

  test("the pages are the params': dropped, reordered and added by id", () => {
    const [box] = templateParams(filled()).graphs;
    const params = transport({
      graphs: [{ id: "3", label: "New", chartType: "histogram", template: "bins" }, box],
    });

    const data = applyParams(filled(), params);

    expect(data.graphs.map((g) => g.id)).toStrictEqual(["3", "1"]);
    expect(page(data, "3").state).toStrictEqual({ title: "New", template: "bins" });
    expect(stored(page(data, "1"))).toStrictEqual(page(filled(), "1"));
  });
});
