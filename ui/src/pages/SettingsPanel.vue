<script setup lang="ts">
import type { PlRef } from "@platforma-sdk/model";
import type { ListOption } from "@platforma-sdk/ui-vue";
import {
  PlAccordionSection,
  PlAlert,
  PlBtnGroup,
  PlCheckbox,
  PlDropdown,
  PlDropdownMulti,
  PlDropdownRef,
  PlNumberField,
  PlSectionSeparator,
  PlTextArea,
  PlTextField,
} from "@platforma-sdk/ui-vue";
import { computed, watch } from "vue";
import { mixcrStepsFor } from "@platforma-open/milaboratories.mixcr-scfv-clonotyping.model";
import { useApp } from "../app";
import { retentive } from "../retentive";
import { parseFasta } from "../utils/fastaValidator";
import {
  validateFullScFv,
  validateLibrarySequence,
  validateSeparateChain,
  validateLinker,
  validateHinge,
} from "../utils/sequenceValidator";

const app = useApp();
type StopCodonType = "amber" | "ochre" | "opal";

const inputOptions = retentive(computed(() => app.model.outputs.inputOptions));
const hasMultiplexedFastq = retentive(computed(() => app.model.outputs.hasMultiplexedFastq));
const hasInputOptions = computed(() => (inputOptions.value?.length ?? 0) > 0);
const imputeLight = computed<boolean>({
  get: () => app.model.data.imputeLight === true,
  set: (v: boolean) => {
    app.model.data.imputeLight = v;
  },
});

const DRY_RUN_READS = 100_000;

const runModeOptions: ListOption<"dry" | "full">[] = [
  { label: "Preview", value: "dry" },
  { label: "Full run", value: "full" },
];

watch(
  () => app.model.data.runMode,
  (value) => {
    if (value === "dry" && app.model.data.limitInput == null) {
      app.model.data.limitInput = DRY_RUN_READS;
    }
  },
);
// no separate scFv hinge field; use general hinge in Analysis section

const speciesOptions: ListOption[] = [
  { label: "Alpaca (Vicugna pacos)", value: "alpaca" },
  { label: "Atlantic salmon (Salmo salar)", value: "salmon" },
  { label: "Blind mole rat (Spalax galili)", value: "spalax" },
  { label: "Chicken (Gallus gallus)", value: "gallus" },
  { label: "Cynomolgus macaque (Macaca fascicularis)", value: "mfas" },
  { label: "Dog (Canis lupus familiaris)", value: "dog" },
  { label: "Human (Homo sapiens)", value: "hsa" },
  { label: "Llama (Lama glama)", value: "lama" },
  { label: "Mouse (Mus musculus)", value: "mmu" },
  { label: "Pig (Sus scrofa)", value: "pig" },
  { label: "Rabbit (Oryctolagus cuniculus)", value: "rabbit" },
  { label: "Rat (Rattus norvegicus)", value: "rat" },
  { label: "Rhesus macaque (Macaca mulatta)", value: "mmul" },
  { label: "Sheep (Ovis aries)", value: "sheep" },
];

const assemblingFeatureOptions: ListOption[] = [
  { label: "CDR3", value: "CDR3:CDR3" },
  { label: "FR1 – FR4", value: "FR1:FR4" },
  { label: "CDR1 – FR4", value: "CDR1:FR4" },
  { label: "FR2 – FR4", value: "FR2:FR4" },
  { label: "CDR2 – FR4", value: "CDR2:FR4" },
  { label: "FR3 – FR4", value: "FR3:FR4" },
  { label: "CDR3 – FR4", value: "CDR3:FR4" },
  { label: "FR1 – CDR3", value: "FR1:CDR3" },
  { label: "CDR1 – CDR3", value: "CDR1:CDR3" },
  { label: "FR2 – CDR3", value: "FR2:CDR3" },
  { label: "CDR2 – CDR3", value: "CDR2:CDR3" },
  { label: "FR3 – CDR3", value: "FR3:CDR3" },
];

const stopCodonOptions: ListOption<StopCodonType>[] = [
  { label: "Amber (TAG)", value: "amber" },
  { label: "Ochre (TAA)", value: "ochre" },
  { label: "Opal/Umber (TGA)", value: "opal" },
];

const aminoAcidOptions: ListOption[] = [
  { label: "A (Ala)", value: "A" },
  { label: "C (Cys)", value: "C" },
  { label: "D (Asp)", value: "D" },
  { label: "E (Glu)", value: "E" },
  { label: "F (Phe)", value: "F" },
  { label: "G (Gly)", value: "G" },
  { label: "H (His)", value: "H" },
  { label: "I (Ile)", value: "I" },
  { label: "K (Lys)", value: "K" },
  { label: "L (Leu)", value: "L" },
  { label: "M (Met)", value: "M" },
  { label: "N (Asn)", value: "N" },
  { label: "P (Pro)", value: "P" },
  { label: "Q (Gln)", value: "Q" },
  { label: "R (Arg)", value: "R" },
  { label: "S (Ser)", value: "S" },
  { label: "T (Thr)", value: "T" },
  { label: "V (Val)", value: "V" },
  { label: "W (Trp)", value: "W" },
  { label: "Y (Tyr)", value: "Y" },
];

/* @deprecated Migrate to SDK method when will be published */
function _plRefsEqual(ref1: PlRef, ref2: PlRef) {
  return ref1.blockId === ref2.blockId && ref2.name === ref1.name;
}

function setInput(inputRef?: PlRef) {
  app.model.data.input = inputRef;
}

const orderOptions: ListOption[] = [
  { label: "Heavy-linker-light", value: "hl" },
  { label: "Light-linker-heavy", value: "lh" },
];

const clusteringOptions: ListOption[] = [
  { value: "relaxed", label: "Relaxed error correction, faster assembly" },
  { value: "default", label: "Default MiXCR error correction, slower assembly" },
  { value: "off", label: "No error correction, fastest assembly" },
] as const;

const stopCodonSelection = computed({
  get: () => app.model.data.stopCodonTypes ?? [],
  set: (value: StopCodonType[]) => {
    app.model.data.stopCodonTypes = value.length > 0 ? value : undefined;
  },
});

const stopCodonReplacementModel = (type: StopCodonType) =>
  computed({
    get: () => app.model.data.stopCodonReplacements?.[type],
    set: (value: string | undefined) => {
      const current = app.model.data.stopCodonReplacements ?? {};
      if (value === undefined) {
        if (current[type] !== undefined) {
          delete current[type];
        }
        app.model.data.stopCodonReplacements =
          Object.keys(current).length > 0 ? current : undefined;
      } else {
        app.model.data.stopCodonReplacements = { ...current, [type]: value };
      }
    },
  });

const amberReplacement = stopCodonReplacementModel("amber");
const ochreReplacement = stopCodonReplacementModel("ochre");
const opalReplacement = stopCodonReplacementModel("opal");

watch(stopCodonSelection, (selected) => {
  const current = app.model.data.stopCodonReplacements;
  if (!current) return;
  const next = { ...current };
  for (const key of Object.keys(next) as StopCodonType[]) {
    if (!selected.includes(key)) delete next[key];
  }
  app.model.data.stopCodonReplacements = Object.keys(next).length > 0 ? next : undefined;
});

const heavyValidation = computed(() => {
  if (app.model.data.customRefMode === "separate") {
    const raw = (app.model.data.heavyChainSequence ?? "").trim();
    if (!raw) return undefined;
    return validateSeparateChain(raw);
  }
  if (app.model.data.customRefMode === "builtin") return undefined;

  const scfvRaw = (app.model.data.scFvSequence ?? "").trim();
  if (!scfvRaw) return undefined;
  // FASTA format is checked in scFvValidation now
  const linker = (app.model.data.linker ?? "").toUpperCase().replace(/\s/g, "");
  const hingeRaw = (app.model.data.hinge ?? "").toUpperCase().replace(/\s/g, "");
  const order = app.model.data.order ?? "hl";
  if (!linker) return { isValid: false, error: "Linker sequence is required in scFv mode" };
  let seq = scfvRaw.toUpperCase().replace(/\s/g, "");
  if (hingeRaw) {
    const idx = seq.indexOf(hingeRaw);
    if (idx >= 0) seq = seq.slice(0, idx) + seq.slice(idx + hingeRaw.length);
  }
  const parts = seq.split(linker);
  if (parts.length !== 2) return { isValid: false, error: "Cannot split scFv sequence by linker" };
  const heavySeq = order === "hl" ? parts[0] : parts[1];
  return validateLibrarySequence(heavySeq);
});

const lightValidation = computed(() => {
  if (app.model.data.customRefMode === "separate") {
    const raw = (app.model.data.lightChainSequence ?? "").trim();
    if (!raw) return undefined;
    return validateSeparateChain(raw);
  }
  if (app.model.data.customRefMode === "builtin") return undefined;
  const scfvRaw = (app.model.data.scFvSequence ?? "").trim();
  if (!scfvRaw) return undefined;
  // FASTA format is checked in scFvValidation now
  const linker = (app.model.data.linker ?? "").toUpperCase().replace(/\s/g, "");
  const hingeRaw = (app.model.data.hinge ?? "").toUpperCase().replace(/\s/g, "");
  const order = app.model.data.order ?? "hl";
  if (!linker) return { isValid: false, error: "Linker sequence is required in scFv mode" };
  let seq = scfvRaw.toUpperCase().replace(/\s/g, "");
  if (hingeRaw) {
    const idx = seq.indexOf(hingeRaw);
    if (idx >= 0) seq = seq.slice(0, idx) + seq.slice(idx + hingeRaw.length);
  }
  const parts = seq.split(linker);
  if (parts.length !== 2) return { isValid: false, error: "Cannot split scFv sequence by linker" };
  const lightSeq = order === "hl" ? parts[1] : parts[0];
  return validateLibrarySequence(lightSeq);
});

// Full scFv-level validation (format/linker/split) for scFv mode
const scFvValidation = computed(() => {
  if (app.model.data.customRefMode !== "scFv") return undefined;
  const scfvRaw = (app.model.data.scFvSequence ?? "").trim();
  if (!scfvRaw) return undefined;
  return validateFullScFv(
    scfvRaw,
    app.model.data.linker ?? "",
    app.model.data.hinge,
    (app.model.data.order as "hl" | "lh") ?? "hl",
  );
});

// Validate linker and hinge as plain nt sequences (no FASTA, only A/C/G/T, multiple of 3)
const linkerValidation = computed(() => validateLinker(app.model.data.linker ?? ""));
const hingeValidation = computed(() => validateHinge(app.model.data.hinge ?? ""));

const umiMismatchWarning = computed(() => {
  const heavyPattern = app.model.data.heavyTagPattern ?? "";
  const lightPattern = app.model.data.lightTagPattern ?? "";
  const heavyHasUmi = /umi/i.test(heavyPattern);
  const lightHasUmi = /umi/i.test(lightPattern);
  if (heavyHasUmi && !lightHasUmi) {
    return 'Heavy chain tag pattern contains "UMI", but light chain pattern does not. If UMIs are used, they should be present in both tag patterns to match reads after alignment.';
  }
  if (!heavyHasUmi && lightHasUmi) {
    return 'Light chain tag pattern contains "UMI", but heavy chain pattern does not. If UMIs are used, they should be present in both tag patterns to match reads after alignment.';
  }
  return undefined;
});

// Derive per-chain V/J FASTA strings into args for workflow
watch(
  () => ({
    mode: app.model.data.customRefMode,
    heavy: app.model.data.heavyChainSequence,
    light: app.model.data.lightChainSequence,
    scfv: app.model.data.scFvSequence,
    linker: app.model.data.linker,
    hinge: app.model.data.hinge,
    order: app.model.data.order,
    imputeLight: app.model.data.imputeLight,
  }),
  () => {
    const setVJ = (chain: "heavy" | "light", v?: string, j?: string) => {
      const args = app.model.data as Record<string, unknown>;
      if (chain === "heavy") {
        args.heavyVGenes = v;
        args.heavyJGenes = j;
      } else {
        args.lightVGenes = v;
        args.lightJGenes = j;
      }
    };

    // reset by default
    setVJ("heavy", undefined, undefined);
    setVJ("light", undefined, undefined);
    // reset derived impute sequence by default
    app.model.data.lightImputeSequence = undefined;

    const mode = app.model.data.customRefMode;
    if (mode === "builtin") {
      setVJ("heavy", undefined, undefined);
      setVJ("light", undefined, undefined);
      return;
    }
    if (mode === "separate") {
      const hv = app.model.data.heavyChainSequence?.trim();
      const lv = app.model.data.lightChainSequence?.trim();
      if (hv) {
        const hvRecs = hv.startsWith(">") ? parseFasta(hv) : [{ header: "Heavy", seq: hv }];
        const hvVParts: string[] = [];
        const hvJParts: string[] = [];
        for (const r of hvRecs) {
          const res = validateLibrarySequence(r.seq);
          if (res.isValid && res.vGene && res.jGene) {
            const base = r.header.replace(/\s+/g, "_");
            hvVParts.push(res.vGene.replace(/^>Vgene/m, `>${base}_V_Heavy`));
            hvJParts.push(res.jGene.replace(/^>JGene/m, `>${base}_J_Heavy`));
          }
        }
        setVJ(
          "heavy",
          hvVParts.length ? hvVParts.join("\n") : undefined,
          hvJParts.length ? hvJParts.join("\n") : undefined,
        );
      }
      if (lv) {
        const lvRecs = lv.startsWith(">") ? parseFasta(lv) : [{ header: "Light", seq: lv }];
        const lvVParts: string[] = [];
        const lvJParts: string[] = [];
        for (const r of lvRecs) {
          const res = validateLibrarySequence(r.seq);
          if (res.isValid && res.vGene && res.jGene) {
            const base = r.header.replace(/\s+/g, "_");
            lvVParts.push(res.vGene.replace(/^>Vgene/m, `>${base}_V_Light`));
            lvJParts.push(res.jGene.replace(/^>JGene/m, `>${base}_J_Light`));
          }
        }
        setVJ(
          "light",
          lvVParts.length ? lvVParts.join("\n") : undefined,
          lvJParts.length ? lvJParts.join("\n") : undefined,
        );
        // if imputing in separate mode, use provided light chain reference as impute sequence
        if (app.model.data.imputeLight === true) {
          const seq = (lvRecs[0]?.seq ?? "").toUpperCase().replace(/\s/g, "");
          app.model.data.lightImputeSequence = seq || undefined;
        }
      }
      return;
    }

    // scFv mode: allow multi-record FASTA in scFvSequence
    const scfvRaw = (app.model.data.scFvSequence ?? "").trim();
    const hingeRaw = (app.model.data.hinge ?? "").toUpperCase().replace(/\s/g, "");
    const linker = (app.model.data.linker ?? "").toUpperCase().replace(/\s/g, "");
    const order = app.model.data.order ?? "hl";
    if (!scfvRaw || !linker) return;

    const records = scfvRaw.startsWith(">")
      ? parseFasta(scfvRaw)
      : [{ header: "scFv", seq: scfvRaw }];
    if (records.length === 0) return;

    const heavyVParts: string[] = [];
    const heavyJParts: string[] = [];
    const lightVParts: string[] = [];
    const lightJParts: string[] = [];

    let firstValidLightSeq: string | undefined = undefined;
    for (const r of records) {
      let seq = r.seq.toUpperCase().replace(/\s/g, "");
      if (hingeRaw) {
        const idx = seq.indexOf(hingeRaw);
        if (idx >= 0) {
          seq = seq.slice(0, idx) + seq.slice(idx + hingeRaw.length);
        }
      }
      const parts = seq.split(linker);
      if (parts.length !== 2) continue;

      const hs = order === "hl" ? parts[0] : parts[1];
      const ls = order === "hl" ? parts[1] : parts[0];
      const hRes = validateLibrarySequence(hs);
      const lRes = validateLibrarySequence(ls);

      if (hRes.isValid && hRes.vGene && hRes.jGene) {
        const base = r.header.replace(/\s+/g, "_");
        heavyVParts.push(hRes.vGene.replace(/^>Vgene/m, `>${base}_V_Heavy`));
        heavyJParts.push(hRes.jGene.replace(/^>JGene/m, `>${base}_J_Heavy`));
      }

      if (lRes.isValid && lRes.vGene && lRes.jGene) {
        const base = r.header.replace(/\s+/g, "_");
        lightVParts.push(lRes.vGene.replace(/^>Vgene/m, `>${base}_V_Light`));
        lightJParts.push(lRes.jGene.replace(/^>JGene/m, `>${base}_J_Light`));
        if (firstValidLightSeq === undefined) firstValidLightSeq = ls;
      }
    }

    const hv = heavyVParts.length ? heavyVParts.join("\n") : undefined;
    const hj = heavyJParts.length ? heavyJParts.join("\n") : undefined;
    const lv = lightVParts.length ? lightVParts.join("\n") : undefined;
    const lj = lightJParts.length ? lightJParts.join("\n") : undefined;

    setVJ("heavy", hv, hj);
    setVJ("light", lv, lj);

    // when imputing light from scFv reference, store the derived nt sequence for workflow
    if (app.model.data.imputeLight === true) {
      app.model.data.lightImputeSequence = firstValidLightSeq;
    }
  },
  { immediate: true, deep: true },
);

// The MiXCR steps a chain runs, from the tag patterns.
const mixcrSteps = computed(() =>
  mixcrStepsFor(app.model.data.heavyTagPattern, app.model.data.lightTagPattern),
);

function stepMemFloor(step: string): number | undefined {
  return app.model.data.stepMemFloors?.[step];
}

function setStepMemFloor(step: string, v: number | undefined) {
  const all = { ...app.model.data.stepMemFloors };
  if (v === undefined) delete all[step];
  else all[step] = v;
  app.model.data.stepMemFloors = Object.keys(all).length === 0 ? undefined : all;
}

// What a step gets with no value of its own: the workflow's default floor, raised to MiXCR Minimum
// Memory when that is larger. "default" until the prerun has published the defaults. Where the
// backend retries and no memory is set, the step starts at the lowered floor and retries.
function stepMemPlaceholder(step: string): string {
  const cls = mixcrSteps.value.includes("refineTagsAndSort") ? "umi" : "none";
  const d = app.model.outputs.stepDefaults?.[cls]?.[step];
  if (d === undefined) return "default";
  const mixcrMem = app.model.data.mixcrMem;
  const first = mixcrMem === undefined ? d.firstMemFloor : undefined;
  const floor = first ?? Math.max(d.memFloor, mixcrMem ?? 0);
  const then = first !== undefined ? ", then 2x, 4x" : "";
  return d.byCloneCount ? `by clone count (≥ ${floor}${then})` : `default (${floor}${then})`;
}
</script>

<template>
  <PlAlert v-if="!hasInputOptions && hasMultiplexedFastq" type="warn" icon>
    Multiplexed FASTQ detected. Add a <b>FASTQ Demultiplexing</b> block above this one to split by
    sample.
  </PlAlert>
  <PlAlert v-else-if="!hasInputOptions" type="warn" icon>
    Make sure you have an executed <b>Samples &amp; Data</b> block above this one.
  </PlAlert>

  <PlDropdownRef
    :options="inputOptions"
    :model-value="app.model.data.input"
    label="Select dataset"
    clearable
    required
    @update:model-value="setInput"
  >
    <template #tooltip> Select input sequencing dataset (FASTA/FASTQ). </template>
  </PlDropdownRef>

  <PlBtnGroup
    v-model="app.model.data.customRefMode"
    :options="[
      { label: 'Built-in reference', value: 'builtin' },
      { label: 'Full scFv sequence', value: 'scFv' },
      { label: 'Separate chains', value: 'separate' },
    ]"
    label="Reference type"
  >
    <template #tooltip>
      <p>
        This is the most important setting, as it determines the alignment strategy. You must choose
        the option that best describes the origin and nature of your scFv library.
      </p>
      <ul>
        <li>
          <b>Built-in Reference:</b> Standard choice for scFv libraries from natural antibody
          repertoires (e.g., from immunized animals). Alignment is performed against MiXCR's
          built-in database of germline V, D, and J genes.
        </li>
        <li>
          <b>Full scFv Sequence:</b> For synthetic libraries (e.g., phage or yeast display) where
          sequences are variants of a single, known scFv construct. Paste the complete DNA sequence
          of your reference scFv.
        </li>
        <li>
          <b>Separate Chains:</b> Alternative for synthetic libraries where you have reference
          sequences for heavy and light variable regions, but not as a pre-joined construct.
        </li>
      </ul>
    </template>
  </PlBtnGroup>

  <template v-if="app.model.data.customRefMode === 'separate'">
    <PlAlert
      v-if="
        (heavyValidation && !heavyValidation.isValid) ||
        (lightValidation && !lightValidation.isValid)
      "
      type="error"
      :title="'Separate chains input issues detected'"
    >
      <div v-if="heavyValidation && !heavyValidation.isValid">
        Heavy chain: {{ heavyValidation.error }}
      </div>
      <div v-if="lightValidation && !lightValidation.isValid">
        Light chain: {{ lightValidation.error }}
      </div>
    </PlAlert>
    <PlTextArea
      v-model="app.model.data.heavyChainSequence"
      :rows="4"
      label="Heavy chain sequence"
      placeholder=">name
ATCGATCGATCG..."
    >
      <template #tooltip>
        Paste the DNA sequence of the reference heavy chain V(D)J region. Can be in ATCG... or FASTA
        format.
      </template>
    </PlTextArea>
    <PlTextArea
      v-model="app.model.data.lightChainSequence"
      :rows="4"
      label="Light chain sequence"
      placeholder=">name
ATCGATCGATCG..."
    >
      <template #tooltip>
        Paste the DNA sequence of the reference light chain V(J) region. Can be in ATCG... or FASTA
        format.
      </template>
    </PlTextArea>
  </template>

  <template v-else-if="app.model.data.customRefMode === 'scFv'">
    <PlAlert
      v-if="scFvValidation && !scFvValidation.isValid"
      type="error"
      :title="'Full scFv input issues detected'"
    >
      {{ scFvValidation.error }}
    </PlAlert>
    <PlTextArea
      v-model="app.model.data.scFvSequence"
      :rows="4"
      label="Full scFv sequence"
      placeholder=">name
heavy-seq + linker + light-seq (or reverse)"
    >
      <template #tooltip>
        Paste the complete DNA sequence of your reference scFv construct (VH-Linker-VL or
        VL-Linker-VH). The aligner will use this sequence as a direct template to align all reads
        from your dataset. The provided sequence must be in-frame. Can be in ATCG... or FASTA
        format.
      </template>
    </PlTextArea>
  </template>

  <PlDropdown
    v-if="app.model.data.customRefMode === 'builtin'"
    v-model="app.model.data.species"
    :options="speciesOptions"
    label="Select species"
    required
  >
    <template #tooltip>
      Choose the species from which the antibody repertoire was derived. This ensures the aligner
      uses the correct set of germline genes.
    </template>
  </PlDropdown>

  <PlDropdown
    v-model="app.model.data.order"
    :options="orderOptions"
    label="Construct building order"
  >
    <template #tooltip>
      <p>Defines the physical arrangement of the chains in your scFv construct.</p>
      <ul>
        <li>
          <b>Heavy-linker-light:</b> The VH domain is upstream of the linker, followed by the VL
          domain.
        </li>
        <li>
          <b>Light-linker-heavy:</b> The VL domain is upstream of the linker, followed by the VH
          domain.
        </li>
      </ul>
    </template>
  </PlDropdown>

  <PlAlert
    v-if="linkerValidation && !linkerValidation.isValid"
    type="error"
    :title="'Linker input issues detected'"
  >
    {{ linkerValidation.error }}
  </PlAlert>

  <PlTextArea
    v-model="app.model.data.linker"
    :rows="3"
    label="Linker nucleotide sequence"
    placeholder="GGTGGCGGTGGCTCTGGTGGCGGTGGCTCTGGTGGCGGTGGCTCT"
    required
  >
    <template #tooltip>
      Enter the exact DNA sequence of the linker used in your construct. The length of this sequence
      must be a multiple of three. A commonly used linker is (G₄S)₃ with the sequence
      GGTGGCGGTGGCTCTGGTGGCGGTGGCTCTGGTGGCGGTGGCTCT.
    </template>
  </PlTextArea>

  <PlAlert v-if="umiMismatchWarning" type="warn" :title="'UMI tag pattern mismatch'">
    {{ umiMismatchWarning }}
  </PlAlert>

  <PlTextField
    v-model="app.model.data.heavyTagPattern"
    label="Heavy chain tag pattern"
    :clearable="() => ''"
    placeholder="^(R1:*)ggtggcggtggctct*\*"
    required
  >
    <template #tooltip>
      <p>
        This critical parameter tells the aligner where to locate the chain's sequence within the
        raw sequencing read(s). It uses a specific syntax to define the structure of the reads to
        isolate the relevant part of the read for alignment, ignoring adapters, UMIs, or other
        non-antibody sequences.
      </p>
      <p><b>Examples:</b></p>
      <ul>
        <li>
          For long-read data (PacBio/ONT) where the chain is at the start of Read 1:
          <code>^(R1:*)linker*</code>
        </li>
        <li>
          For paired-end data (Illumina) where the heavy chain is in Read 1 and the light chain is
          in Read 2, the heavy chain pattern would be more complex.
        </li>
      </ul>
      <p>
        For detailed syntax, refer to the
        <a href="https://mixcr.com/mixcr/reference/ref-tag-pattern/" target="_blank"
          >MiXCR Tag Pattern Documentation</a
        >.
      </p>
    </template>
  </PlTextField>

  <PlDropdown
    v-model="app.model.data.heavyAssemblingFeature"
    :options="assemblingFeatureOptions"
    label="Heavy chain assembling feature"
  >
    <template #tooltip>
      Specifies the portion of the variable chain that your sequencing protocol is expected to
      cover. Setting this correctly helps anchor the alignment (e.g. FR1-FR4 for full-length, CDR3
      for protocols targeting CDR3).
    </template>
  </PlDropdown>

  <template
    v-if="app.model.data.customRefMode === 'scFv' || app.model.data.customRefMode === 'separate'"
  >
    <PlCheckbox v-model="imputeLight"> Impute light chain from reference </PlCheckbox>
  </template>

  <PlTextField
    v-model="app.model.data.lightTagPattern"
    label="Light chain tag pattern"
    :clearable="() => ''"
    placeholder="^*gcggaagt(R1:*)\^*gactcggatc(R2:*)"
    :disabled="
      (app.model.data.customRefMode === 'scFv' && imputeLight === true) ||
      (app.model.data.customRefMode === 'separate' && imputeLight === true)
    "
  >
    <template #tooltip>
      <p>
        This critical parameter tells the aligner where to locate the chain's sequence within the
        raw sequencing read(s). It uses a specific syntax to define the structure of the reads to
        isolate the relevant part of the read for alignment, ignoring adapters, UMIs, or other
        non-antibody sequences.
      </p>
      <p><b>Examples:</b></p>
      <ul>
        <li>
          For long-read data (PacBio/ONT) where the chain is at the start of Read 1:
          <code>^*linker(R1:*)</code>
        </li>
        <li>
          For paired-end data (Illumina) where the heavy chain is in Read 1 and the light chain is
          in Read 2, the heavy chain pattern would be more complex.
        </li>
      </ul>
      <p>
        For detailed syntax, refer to the
        <a href="https://mixcr.com/mixcr/reference/ref-tag-pattern/" target="_blank"
          >MiXCR Tag Pattern Documentation</a
        >.
      </p>
    </template>
  </PlTextField>

  <PlDropdown
    v-model="app.model.data.lightAssemblingFeature"
    :options="assemblingFeatureOptions"
    label="Light chain assembling feature"
    :disabled="
      (app.model.data.customRefMode === 'scFv' && imputeLight === true) ||
      (app.model.data.customRefMode === 'separate' && imputeLight === true)
    "
  >
    <template #tooltip>
      Specifies the portion of the variable chain that your sequencing protocol is expected to
      cover. Setting this correctly helps anchor the alignment (e.g. FR1-FR4 for full-length, CDR3
      for protocols targeting CDR3).
    </template>
  </PlDropdown>

  <PlAlert
    v-if="hingeValidation && !hingeValidation.isValid"
    type="error"
    :title="'Hinge input issues detected'"
  >
    {{ hingeValidation.error }}
  </PlAlert>
  <PlTextArea v-model="app.model.data.hinge" :rows="3" label="Hinge region nt sequence">
    <template #tooltip>
      If your construct includes a portion of the antibody hinge region, specify its nucleotide
      sequence here to improve alignment accuracy.
    </template>
  </PlTextArea>

  <PlBtnGroup v-model="app.model.data.runMode" :options="runModeOptions" label="Run mode">
    <template #tooltip>
      Preview — runs the analysis on a small fraction of reads per sample. Use it to check that
      settings are correct before processing the whole dataset.
    </template>
  </PlBtnGroup>

  <template v-if="app.model.data.runMode === 'dry'">
    <PlNumberField
      v-model="app.model.data.limitInput"
      label="Reads per sample limit"
      :clearable="true"
      :minValue="1"
      :error-message="
        app.model.data.limitInput == null ? 'Read limit is required for Preview mode' : undefined
      "
    >
      <template #tooltip>
        Number of reads to use per sample in the dry run. Recommended: 100,000.
      </template>
    </PlNumberField>
  </template>

  <PlAccordionSection label="Advanced Settings">
    <PlSectionSeparator>MiXCR Settings</PlSectionSeparator>
    <PlDropdown
      v-model="app.model.data.cloneClusteringMode"
      :options="clusteringOptions"
      label="Error correction"
    >
      <template #tooltip>
        <ul>
          <li><b>Default assembly:</b> The standard MiXCR clustering mode.</li>
          <li><b>Faster assembly:</b> Relaxes fuzzy matching criteria, speeding up assembly.</li>
          <li>
            <b>Fastest assembly:</b> Further accelerates the process but disables error correction.
          </li>
        </ul>
      </template>
    </PlDropdown>
    <PlSectionSeparator>Stop codon replacement</PlSectionSeparator>
    <PlDropdownMulti
      v-model="stopCodonSelection"
      label="Stop codons"
      :options="stopCodonOptions"
      clearable
    >
      <template #tooltip> Select stop codons to replace in amino acid sequences. </template>
    </PlDropdownMulti>
    <PlDropdown
      v-if="stopCodonSelection.includes('amber')"
      v-model="amberReplacement"
      :options="aminoAcidOptions"
      label="Replace Amber (TAG) with"
      clearable
    />
    <PlDropdown
      v-if="stopCodonSelection.includes('ochre')"
      v-model="ochreReplacement"
      :options="aminoAcidOptions"
      label="Replace Ochre (TAA) with"
      clearable
    />
    <PlDropdown
      v-if="stopCodonSelection.includes('opal')"
      v-model="opalReplacement"
      :options="aminoAcidOptions"
      label="Replace Opal/Umber (TGA) with"
      clearable
    />
    <PlSectionSeparator>Resource Allocation</PlSectionSeparator>
    <PlNumberField
      v-model="app.model.data.assembleScfvCpu"
      label="Assemble scFv CPU (cores)"
      placeholder="4"
      clearable
      :min-value="1"
      :step="1"
      :max-value="128"
    >
      <template #tooltip>
        Sets the number of CPU cores for the scFv assembly and annotation. Unset, each gets 4.
      </template>
    </PlNumberField>
    <PlNumberField
      v-model="app.model.data.assembleScfvMem"
      label="Assemble scFv Minimum Memory (GiB)"
      placeholder="Sized from input"
      clearable
      :min-value="1"
      :step="1"
    >
      <template #tooltip>
        scFv assembly memory is sized from the size of the exported clones and alignments. Set this
        to give it at least this much.
      </template>
    </PlNumberField>
    <PlNumberField
      v-model="app.model.data.mixcrCpu"
      label="MiXCR CPU (cores)"
      placeholder="Per step"
      clearable
      :min-value="1"
      :step="1"
      :max-value="128"
    >
      <template #tooltip>
        Each MiXCR step gets its own number of CPU cores. Set this to give every step this many.
      </template>
    </PlNumberField>
    <PlNumberField
      v-model="app.model.data.mixcrMem"
      label="MiXCR Minimum Memory (GiB)"
      placeholder="Sized from input"
      clearable
      :min-value="1"
      :step="1"
    >
      <template #tooltip>
        Each MiXCR step and the clone and alignment exports are sized from the size of the files
        they read. Set this to give every one at least this much. A value under Per-step memory
        replaces it for that step. The QC report export keeps its own fixed memory. Any value set
        here turns off the automatic retries of a run out of memory for these steps.
      </template>
    </PlNumberField>
    <PlAccordionSection label="Per-step memory">
      <PlNumberField
        v-for="step in mixcrSteps"
        :key="step"
        :model-value="stepMemFloor(step)"
        :label="`${step} minimum memory (GiB)`"
        :placeholder="stepMemPlaceholder(step)"
        clearable
        :min-value="1"
        :step="1"
        @update:model-value="(v: number | undefined) => setStepMemFloor(step, v)"
      >
        <template #tooltip>
          The least memory this step gets, whatever its input size; it replaces MiXCR Minimum Memory
          for this step. The step still gets more when its input needs more. "Then 2x, 4x": the step
          starts at the floor shown, and a run out of memory is retried at twice and four times its
          request. A value typed here sets a minimum, not an exact amount, and turns off retries.
        </template>
      </PlNumberField>
    </PlAccordionSection>
  </PlAccordionSection>
</template>
