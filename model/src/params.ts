import type { BlockParams } from "@platforma-open/milaboratories.mixcr-scfv-clonotyping.kind";
import { plRefsEqual } from "@platforma-sdk/model";
import type { BlockData } from "./index";

/** What the fields with a default hold in a new block, until the user or the params set them. */
export function paramDefaults(): Pick<
  BlockData,
  | "customBlockLabel"
  | "hinge"
  | "order"
  | "heavyAssemblingFeature"
  | "lightAssemblingFeature"
  | "customRefMode"
  | "imputeLight"
  | "cloneClusteringMode"
  | "runMode"
> {
  return {
    customBlockLabel: "",
    hinge: "",
    order: "hl",
    heavyAssemblingFeature: "FR1:FR4",
    lightAssemblingFeature: "FR1:FR4",
    customRefMode: "builtin",
    imputeLight: false,
    cloneClusteringMode: "relaxed",
    runMode: "full",
  };
}

/**
 * Projects block data onto the kind's params, for template export — the inverse of
 * {@link applyParams}.
 */
export function templateParams(data: BlockData): BlockParams {
  return {
    customBlockLabel: data.customBlockLabel,
    input: data.input,
    species: data.species,
    customRefMode: data.customRefMode,
    scFvSequence: data.scFvSequence,
    heavyChainSequence: data.heavyChainSequence,
    lightChainSequence: data.lightChainSequence,
    imputeLight: data.imputeLight,
    lightImputeSequence: data.lightImputeSequence,
    heavyVGenes: data.heavyVGenes,
    heavyJGenes: data.heavyJGenes,
    lightVGenes: data.lightVGenes,
    lightJGenes: data.lightJGenes,
    linker: data.linker,
    hinge: data.hinge,
    order: data.order,
    heavyTagPattern: data.heavyTagPattern,
    heavyAssemblingFeature: data.heavyAssemblingFeature,
    lightTagPattern: data.lightTagPattern,
    lightAssemblingFeature: data.lightAssemblingFeature,
    cloneClusteringMode: data.cloneClusteringMode,
    stopCodonTypes: data.stopCodonTypes,
    stopCodonReplacements: data.stopCodonReplacements,
    runMode: data.runMode,
    limitInput: data.limitInput,
  };
}

/**
 * Puts params onto block data — the inverse of {@link templateParams}. A block created from
 * params gets them on top of its defaults; a block reconfigured by them gets them on top of its
 * current data.
 *
 * Every field the params name is written from them; one they leave out is unset, or takes its
 * default from {@link paramDefaults}.
 *
 * Never projected, so kept: the memory and CPU settings (`mixcrMem`, `stepMemFloors`,
 * `mixcrCpu`, `assembleScfvMem`, `assembleScfvCpu`), `title` and `tableState`. `subtitleLabel`
 * is the label of the input dataset: kept while the input stays the same, unset when the params
 * pick another one or none, so the subtitle does not name the old dataset until the UI relabels
 * it.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  const defaults = paramDefaults();
  const sameInput =
    data.input === undefined || params.input === undefined
      ? data.input === params.input
      : plRefsEqual(data.input, params.input);
  return {
    ...data,
    subtitleLabel: sameInput ? data.subtitleLabel : undefined,

    customBlockLabel: params.customBlockLabel ?? defaults.customBlockLabel,
    input: params.input,
    species: params.species,
    customRefMode: params.customRefMode ?? defaults.customRefMode,
    scFvSequence: params.scFvSequence,
    heavyChainSequence: params.heavyChainSequence,
    lightChainSequence: params.lightChainSequence,
    imputeLight: params.imputeLight ?? defaults.imputeLight,
    lightImputeSequence: params.lightImputeSequence,
    heavyVGenes: params.heavyVGenes,
    heavyJGenes: params.heavyJGenes,
    lightVGenes: params.lightVGenes,
    lightJGenes: params.lightJGenes,
    linker: params.linker,
    hinge: params.hinge ?? defaults.hinge,
    order: params.order ?? defaults.order,
    heavyTagPattern: params.heavyTagPattern,
    heavyAssemblingFeature: params.heavyAssemblingFeature ?? defaults.heavyAssemblingFeature,
    lightTagPattern: params.lightTagPattern,
    lightAssemblingFeature: params.lightAssemblingFeature ?? defaults.lightAssemblingFeature,
    cloneClusteringMode: params.cloneClusteringMode ?? defaults.cloneClusteringMode,
    stopCodonTypes: params.stopCodonTypes,
    stopCodonReplacements: params.stopCodonReplacements,
    runMode: params.runMode ?? defaults.runMode,
    limitInput: params.limitInput,
  };
}
