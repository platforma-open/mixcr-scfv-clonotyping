import { kind, type BlockParams } from "@platforma-open/milaboratories.mixcr-scfv-clonotyping.kind";
import {
  createPlDataTableStateV2,
  type PlDataTableStateV2,
  type PlRef,
  type PObjectId,
} from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { dataModel, type BlockData } from "./index";
import { applyParams, templateParams } from "./params";

const defaults = (): BlockData => dataModel.getDefaultData().data;

/** Params as the block receives them: through JSON, which drops undefined keys, then the kind's parser. */
const asReceived = (params: BlockParams): BlockParams =>
  kind.parseInitializationParams(JSON.parse(JSON.stringify(params)));

const ref = (blockId: string, name: string): PlRef => ({ __isRef: true, blockId, name });

const reads = ref("block-reads", "pl7.app/sequencing/data");

/** Table view state the user changed: a sort on the QC table. */
function viewedTable(): PlDataTableStateV2 {
  const state = createPlDataTableStateV2();
  return {
    ...state,
    stateCache: [
      {
        sourceId: "qc-report",
        gridState: {},
        sorting: [
          {
            column: { type: "column", id: "reads" as PObjectId },
            ascending: false,
            naAndAbsentAreLeastValues: true,
          },
        ],
        hiddenColIds: [],
        sheetsState: [],
        filtersState: null,
        defaultFiltersState: null,
      },
    ],
    pTableParams: { ...state.pTableParams, sourceId: "qc-report" },
  } as PlDataTableStateV2;
}

/** Every field the params describe set: a pasted construct in scFv reference mode, a preview run. */
function configured(): BlockData {
  return {
    ...defaults(),
    customBlockLabel: "Library A",
    input: reads,
    species: "hsa",
    customRefMode: "scFv",
    scFvSequence: "CAGGTGCAGCTGGTGGAGTCTGGCGGTGGCGGTAGCGACATCCAGATGACCCAGTCT",
    heavyChainSequence: "CAGGTGCAGCTGGTGGAGTCT",
    lightChainSequence: "GACATCCAGATGACCCAGTCT",
    imputeLight: true,
    lightImputeSequence: "GACATCCAGATGACCCAGTCT",
    heavyVGenes: ">heavy_V\nCAGGTGCAGCTGGTG\n",
    heavyJGenes: ">heavy_J\nGAGTCT\n",
    lightVGenes: ">light_V\nGACATCCAGATG\n",
    lightJGenes: ">light_J\nACCCAGTCT\n",
    linker: "GGCGGTGGCGGTAGC",
    hinge: "GAGCCCAAATCT",
    order: "lh",
    heavyTagPattern: "^(R1:*)\\^(R2:*)",
    heavyAssemblingFeature: "CDR3",
    lightTagPattern: "^(R1:*)\\^(R2:*)",
    lightAssemblingFeature: "VDJRegion",
    cloneClusteringMode: "off",
    stopCodonTypes: ["amber", "opal"],
    stopCodonReplacements: { amber: "Q", opal: "W" },
    runMode: "dry",
    limitInput: 100000,
    subtitleLabel: "Reads (batch 2)",
  };
}

/** What the params do not describe: memory and CPU settings, the title and table view state. */
function withLocalState(data: BlockData): BlockData {
  return {
    ...data,
    title: "MiXCR scFv Alignment",
    mixcrMem: 48,
    stepMemFloors: { align: 24, assemble: 96 },
    mixcrCpu: 12,
    assembleScfvMem: 80,
    assembleScfvCpu: 6,
    tableState: viewedTable(),
  };
}

const samples: Record<string, () => BlockData> = {
  defaults,
  "defaults, with no dataset labelled": () => ({ ...defaults(), subtitleLabel: "" }),
  configured,
  "configured, with local state": () => withLocalState(configured()),
};

describe("applyParams(d, templateParams(d)) is d", () => {
  for (const [name, make] of Object.entries(samples)) {
    test(name, () => {
      const data = make();
      expect(applyParams(data, asReceived(templateParams(data)))).toEqual(data);
    });
  }
});

describe("templateParams(applyParams(d, p)) does not depend on d", () => {
  for (const [paramsName, makeParams] of Object.entries(samples)) {
    for (const [dataName, makeData] of Object.entries(samples)) {
      test(`params of ${paramsName}, onto ${dataName}`, () => {
        const params = asReceived(templateParams(makeParams()));
        expect(templateParams(applyParams(makeData(), params))).toEqual(
          templateParams(applyParams(defaults(), params)),
        );
      });
    }
  }
});

describe("applyParams", () => {
  test("from defaults, it builds what init built from the same params", () => {
    // `init` took the params before `applyParams` existed: each field from the params, nine of
    // them with a default, and a fresh table state.
    const oldInit = (params: BlockParams | undefined): BlockData => ({
      customBlockLabel: params?.customBlockLabel ?? "",
      input: params?.input,
      species: params?.species,
      linker: params?.linker,
      hinge: params?.hinge ?? "",
      order: params?.order ?? "hl",
      heavyTagPattern: params?.heavyTagPattern,
      heavyAssemblingFeature: params?.heavyAssemblingFeature ?? "FR1:FR4",
      lightTagPattern: params?.lightTagPattern,
      lightAssemblingFeature: params?.lightAssemblingFeature ?? "FR1:FR4",
      customRefMode: params?.customRefMode ?? "builtin",
      scFvSequence: params?.scFvSequence,
      heavyChainSequence: params?.heavyChainSequence,
      lightChainSequence: params?.lightChainSequence,
      lightImputeSequence: params?.lightImputeSequence,
      imputeLight: params?.imputeLight ?? false,
      heavyVGenes: params?.heavyVGenes,
      heavyJGenes: params?.heavyJGenes,
      lightVGenes: params?.lightVGenes,
      lightJGenes: params?.lightJGenes,
      cloneClusteringMode: params?.cloneClusteringMode ?? "relaxed",
      stopCodonTypes: params?.stopCodonTypes,
      stopCodonReplacements: params?.stopCodonReplacements,
      tableState: createPlDataTableStateV2(),
      runMode: params?.runMode ?? "full",
      limitInput: params?.limitInput,
    });
    expect(defaults()).toEqual(oldInit(undefined));
    for (const params of [
      {},
      { input: reads, species: "mmu", linker: "GGCGGTGGCGGTAGC", heavyTagPattern: "^(R1:*)" },
      templateParams(configured()),
    ]) {
      const received = asReceived(params);
      expect(applyParams(defaults(), received)).toEqual(oldInit(received));
    }
  });

  test("keeps the memory and CPU settings, the title and the table view state", () => {
    const current = withLocalState(configured());
    const result = applyParams(current, asReceived({ species: "mmu" }));
    expect(result.title).toBe(current.title);
    expect(result.mixcrMem).toBe(current.mixcrMem);
    expect(result.stepMemFloors).toEqual(current.stepMemFloors);
    expect(result.mixcrCpu).toBe(current.mixcrCpu);
    expect(result.assembleScfvMem).toBe(current.assembleScfvMem);
    expect(result.assembleScfvCpu).toBe(current.assembleScfvCpu);
    expect(result.tableState).toEqual(current.tableState);
  });

  test("unsets what the params leave out, and defaults the fields that have a default", () => {
    const result = applyParams(withLocalState(configured()), asReceived({ species: "mmu" }));
    expect(result.species).toBe("mmu");
    expect(result.input).toBeUndefined();
    expect(result.linker).toBeUndefined();
    expect(result.scFvSequence).toBeUndefined();
    expect(result.heavyVGenes).toBeUndefined();
    expect(result.lightImputeSequence).toBeUndefined();
    expect(result.stopCodonTypes).toBeUndefined();
    expect(result.limitInput).toBeUndefined();
    expect(result.customBlockLabel).toBe("");
    expect(result.customRefMode).toBe("builtin");
    expect(result.imputeLight).toBe(false);
    expect(result.hinge).toBe("");
    expect(result.order).toBe("hl");
    expect(result.heavyAssemblingFeature).toBe("FR1:FR4");
    expect(result.lightAssemblingFeature).toBe("FR1:FR4");
    expect(result.cloneClusteringMode).toBe("relaxed");
    expect(result.runMode).toBe("full");
  });

  test("keeps the dataset label while the input stays, and drops it when the input changes", () => {
    const current = configured();
    const params = templateParams(current);
    expect(applyParams(current, asReceived({ ...params, input: { ...reads } })).subtitleLabel).toBe(
      current.subtitleLabel,
    );
    const other = ref("block-other", "pl7.app/sequencing/data");
    expect(
      applyParams(current, asReceived({ ...params, input: other })).subtitleLabel,
    ).toBeUndefined();
    expect(
      applyParams(current, asReceived({ ...params, input: undefined })).subtitleLabel,
    ).toBeUndefined();
  });
});
