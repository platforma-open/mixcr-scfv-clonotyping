# @platforma-open/milaboratories.mixcr-scfv-clonotyping

## 3.13.1

### Patch Changes

- cd244bd: On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. The exports, the planning step and the scFv assembly and annotation keep their request and also retry. Step settings show the lowered first request.

## 3.13.0

### Patch Changes

- bc57ea6: Declare `applyParams`, the inverse of `templateParams`: params are written onto the block's data, keeping the memory and CPU settings and the table view state the params do not describe.
- 95286d4: Update the SDK to 1.97 (model and ui-vue 1.97.0, test 1.97.3).

## 3.12.0

### Minor Changes

- 63b7f07: Size memory from the input and reuse results across projects

  - MiXCR runs as one job per step, each with its own log section and memory sized from its input, with no upper limit.
  - Memory and CPU settings start unset; MiXCR memory now sets a minimum, and a new "Per-step memory" section sets one per step.
  - Results are reused across projects with different sample names. The first update re-runs each sample once.
  - MiXCR updated to 4.7.0-415.
  - Small bug fixes and improvements.

## 3.5.8

### Patch Changes

- 71d30ed: Bump the kind version. A comment in the kind source changed without a version bump. The registry keeps a published kind version immutable by source hash, so republishing 1.1.0 with different content failed and blocked the block release.

## 3.5.7

### Patch Changes

- 60eabbf: The scFv assembly keeps the most-read nucleotide variant of each amino-acid construct (most UMIs first when UMIs are present), so results no longer change between runs.
- 33d3f97: Keep pool text out of the block arguments

  The input dataset name shown in the subtitle is now kept outside the block's arguments,
  so opening the block no longer changes them. The trace label is unchanged ("MiXCR - scFv"). Existing blocks show as
  stale once after the update because the arguments change shape.

## 3.5.6

### Patch Changes

- 1b23694: Update MiXCR, RepSeq.IO to the versions with the rebuilt Docker images. The old images trust the compromised eMudhra intermediate CAs.

## 3.5.5

### Patch Changes

- d6b48af: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 3.5.4

### Patch Changes

- da98edc: Add chicken, dog, pig and salmon to the species list

  Show every species as its common name with the scientific name in parentheses

## 3.5.3

### Patch Changes

- 396bb40: Bump mixcr to 4.7.0-403-develop. Brings the built-in gene library to RepSeq.IO v6.5 (new species and chains, corrected rabbit and macaque references) and keeps up to 15 V gene candidates per read mate in amplicon presets, so near-identical V families (rabbit IGKV) no longer lose the true gene before mates are merged.

## 3.5.2

### Patch Changes

- 8890a4a: Update SDK: PlAgDataTable no longer recreates its grid in an endless loop

## 3.5.1

### Patch Changes

- cc9c8e0: Bump mixcr version to 4.7.0-365-develop
- b17c099: Update block-tools and tengo-builder to the versions CI requires

## 3.5.0

### Minor Changes

- 5922209: Add the block kind and wire it into the model

  The block now declares a kind: an identity plus an init-params contract naming
  the run recipe — dataset, reference setup, both chains' tag patterns and
  assembling features, clustering and stop-codon options, and whether the run is a
  preview or a full one. `init` seeds a new block from those params and
  `templateParams` projects them back out, so a project template can pin a scFv
  library design and leave only the dataset to pick.

  Machine-local resources (both processes' memory and CPU), the QC table's view
  state and the derived block label stay out of the contract. The vocabulary types
  (`ScFvOrder`, `CustomRefMode`, `RunMode`, `CloneClusteringMode`, `StopCodonType`,
  `StopCodonReplacements`) moved to the kind and are re-exported from the model.

  Args are unchanged, so upgraded projects do not re-run.

  SDK bumped: model 1.80.10 → 1.83.0, ui-vue 1.80.10 → 1.83.3, block-tools 2.12.9
  → 2.14.6, workflow-tengo 6.8.2 → 6.8.3, test 1.80.11 → 1.83.6; CI moved to node
  22.x.

- 1e5fa48: Remove stale `pl-pkg prepublish` script left over from the structurer migration. The script survived migration because the structurer only deletes `prepublishOnly`, not the legacy `prepublish` name; with `@platforma-sdk/package-builder` no longer a dependency, `pl-pkg` was not found at publish time. Software build + push now happen in `block-tools software build`, so no prepublish step is needed.

## 3.4.11

### Patch Changes

- 1125c5d: Structurer template migration and SDK update

## 3.4.10

### Patch Changes

- dfa8850: Fix `unable to find column "umiCount"` export failure when UMIs are defined with a tag name other than exactly `UMI` (e.g. a split UMI named `UMI1`/`UMI2` across both reads). The assembly step hardcoded the `tagValueUMI` column, so MiXCR's per-capture tag columns (`tagValueUMI1`, `tagValueUMI2`, …) went undetected and `umiCount`/`umiFraction` were silently dropped from the output — while the workflow still advertised them to the exports. UMI tag columns are now detected by their `tagValueUMI*` prefix, and molecules are counted as unique tuples across all UMI captures (`pl.struct(...).n_unique()`) rather than unique values of a single column.
- Updated dependencies [dfa8850]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.7.2
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.11.3
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.8.2

## 3.4.9

### Patch Changes

- a6261d3: Fix `FileNotFoundException: referenceLibrary.json (Permission denied)` when running on the localfs backend. The reference-library workflow invoked `repseqio inferPoints` and `repseqio compile` with the same path for input and output (`referenceLibrary.json`). On localfs, input files are mounted read-only, so the tool could read them but the final write back failed. The output is now written to a separate file (`referenceLibrary.out.json`).
- Updated dependencies [a6261d3]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.11.2

## 3.4.8

### Patch Changes

- 270390d: Input dropdown now requires a `pl7.app/sampleId` axis on the dataset — multiplexed (pre-demux) datasets, which carry a `pl7.app/sampleGroupId` axis instead, no longer appear as valid inputs.

  When the dropdown would be empty, the settings panel now shows an inline hint:

  - multiplexed FASTQ detected → suggest adding a `FASTQ Demultiplexing` block;
  - no FASTQ at all → suggest adding/running a `Samples & Data` block.

- Updated dependencies [270390d]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.7.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.8.1

## 3.4.7

### Patch Changes

- 499b4cf: Bump mixr version to 4.7.0-347-develop (switch back to default GC)
- Updated dependencies [499b4cf]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.11.1

## 3.4.6

### Patch Changes

- 98e6acc: Migrate to BlockModelV3 with `DataModelBuilder` and add Preview / Dry run mode (100,000 reads per sample) so users can verify settings before launching a full analysis.
- Updated dependencies [98e6acc]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.11.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.7.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.8.0

## 3.4.5

### Patch Changes

- e227947: Upgrade MiXCR to 4.7.0-343-develop — packed NucleotideSequence storage for 4x memory reduction
- Updated dependencies [e227947]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.10.5

## 3.4.4

### Patch Changes

- dc1cf84: Upgrade SDK to 1.61.1 — fix styles import removed in new SDK, switch limitInput field to PlNumberField
- Updated dependencies [dc1cf84]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.10.4
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.6.2
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.7.2

## 3.4.3

### Patch Changes

- f1d54dc: Upgrade MiXCR to 4.7.0-317-develop — increases JVM non-heap memory headroom to fix OOM on export
- Updated dependencies [f1d54dc]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.10.3

## 3.4.2

### Patch Changes

- 68c413a: Add new mutation columns
- Updated dependencies [68c413a]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.10.2

## 3.4.1

### Patch Changes

- 97ed624: Upgrade MiXCR to 4.7.0-300-develop, add MI_LICENSE_DEBUG env, use --use-local-temp, show loading spinner while sample list loads
- Updated dependencies [97ed624]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.10.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.6.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.7.1

## 3.4.0

### Minor Changes

- 0390f35: stop codon replacement, dependencies updates

### Patch Changes

- Updated dependencies [0390f35]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.10.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.6.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.7.0

## 3.3.0

### Minor Changes

- d347949: CDRs and segments annotation is added for scfv constructs

### Patch Changes

- Updated dependencies [d347949]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.9.0

## 3.2.2

### Patch Changes

- e08ddde: aggregated columns added (supporting samples, reads (umi))
- Updated dependencies [e08ddde]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.8.0

## 3.2.1

### Patch Changes

- f83e6a3: Fix FASTA generation
- Updated dependencies [f83e6a3]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.7.0

## 3.2.0

### Minor Changes

- 332dd30: Support custom block title and running status

### Patch Changes

- Updated dependencies [332dd30]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.6.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.5.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.6.0

## 3.1.0

### Minor Changes

- befdaec: Qc report table added and dependencies updates

### Patch Changes

- Updated dependencies [befdaec]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.5.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.4.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.5.0

## 3.0.13

### Patch Changes

- c50b273: mixcr assemble options addded
- Updated dependencies [c50b273]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.4.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.3.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.4.0

## 3.0.12

### Patch Changes

- b21113d: dependencies updates including MiXCR
- 0656c01: depnendencies updating including MiXCR
- Updated dependencies [b21113d]
- Updated dependencies [0656c01]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.3.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.2.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.3.1

## 3.0.11

### Patch Changes

- a64eca5: Updated metadata

## 3.0.10

### Patch Changes

- 253e280: isProductive column values changed to true or false, sdk update
- Updated dependencies [253e280]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.3.0

## 3.0.9

### Patch Changes

- 068f916: Update SDK

## 3.0.8

### Patch Changes

- 96faad3: added raw tables export button
- Updated dependencies [96faad3]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.2.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.2.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.3.0

## 3.0.7

### Patch Changes

- 99ea6c9: Support parquet format (update SDK)
- Updated dependencies [99ea6c9]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.1.2
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.2.1

## 3.0.6

### Patch Changes

- f69364b: Validation added for linker and hinge and bug fix
- Updated dependencies [f69364b]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.2.0

## 3.0.5

### Patch Changes

- 3f0b597: technical release
- 8021367: technical release
- 81048a1: technical release
- cdccac7: technical release
- 85b1596: technical release
- Updated dependencies [3f0b597]
- Updated dependencies [8021367]
- Updated dependencies [81048a1]
- Updated dependencies [cdccac7]
- Updated dependencies [85b1596]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.1.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.1.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.1.1

## 3.0.4

### Patch Changes

- c5df56e: support absence of light chain in data in case of using custom reference
- Updated dependencies [c5df56e]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.1.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.1.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.1.0

## 3.0.3

### Patch Changes

- 1c55433: [sdk/ui] Broken error propagation: block errors are not showing anymore
- Updated dependencies [1c55433]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.0.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.0.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.0.3

## 3.0.2

### Patch Changes

- @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.0.2
- 2567616: fix polars version

## 3.0.1

### Patch Changes

- 3358e40: Fix CID conflict
- Updated dependencies [3358e40]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.0.1

## 3.0.0

### Major Changes

- 1314fd0: Support of custom reference + fix for frame

### Patch Changes

- Updated dependencies [1314fd0]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@3.0.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.0.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@2.0.0

## 2.3.0

### Minor Changes

- aaa2967: update dependencies

### Patch Changes

- Updated dependencies [aaa2967]
- a5fccbc: reference building from user defined sequences support
- Updated dependencies [a5fccbc]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@2.3.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.4.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.5.0

## 2.2.3

### Patch Changes

- dfc69e5: Columns with CDR3 length added
- Updated dependencies [dfc69e5]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@2.2.0

## 2.2.2

### Patch Changes

- f4bd7ab: support batch system
- Updated dependencies [f4bd7ab]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@2.1.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.4.0

## 2.2.1

### Patch Changes

- @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@2.0.1
- a95c520: Modify python script to drop clonotypes with "region_not_covered" to avoid errors downstream

## 2.2.0

### Minor Changes

- dd0ce5d: allow prepare venv on Windows

## 2.1.13

### Patch Changes

- 02cb719: chore: update deps
- Updated dependencies [02cb719]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@2.0.0

## 2.1.12

### Patch Changes

- b1a09b6: minor fixes
- Updated dependencies [b1a09b6]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.5.3
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.3.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.3.2

## 2.1.11

### Patch Changes

- 57c2526: Export chain column
- Updated dependencies [57c2526]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.5.2
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.3.1

## 2.1.10

### Patch Changes

- @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.5.1
- 14e7d67: Group by aa seq of construct

## 2.1.9

### Patch Changes

- 17391c1: Ability to override imputed seq
- Updated dependencies [17391c1]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.5.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.3.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.3.0

## 2.1.8

### Patch Changes

- 5323f18: specs similar to mixcr-clonotyping single cell output
- Updated dependencies [5323f18]
- 8a502ce: update dependencies
- Updated dependencies [8a502ce]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.4.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.2.2
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.2.3

## 2.1.7

### Patch Changes

- @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.3.2
- 3e1e118: Fix productivity

## 2.1.6

### Patch Changes

- 0a83f6a: update SDK
- Updated dependencies [0a83f6a]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.3.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.2.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.2.2

## 2.1.5

### Patch Changes

- 2eb837e: Added label for clonotype key
- Updated dependencies [2eb837e]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.3.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.2.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.2.1

## 2.1.4

### Patch Changes

- 3f073bb: Fix productivity filters
- Updated dependencies [3f073bb]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.2.1

## 2.1.3

### Patch Changes

- 9d700d8: Minor fixes
- Updated dependencies [9d700d8]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.2.0

## 2.1.2

### Patch Changes

- d1bfd67: add species
- Updated dependencies [d1bfd67]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.2.0

## 2.1.1

### Patch Changes

- 328f7a4: Add more columns and settings
- Updated dependencies [328f7a4]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.1.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.1.1
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.1.1

## 2.1.0

### Minor Changes

- 8038d90: Fixes

### Patch Changes

- Updated dependencies [8038d90]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.1.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.1.0
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui@1.1.0

## 2.0.0

### Major Changes

- 9a8e5f3: chore: oh I love nightly builds

### Patch Changes

- 9a8e5f3: chore: change logo

## 1.0.6

### Patch Changes

- 90a9b45: chore: change deps

## 1.0.5

### Patch Changes

- 1ab1242: chore; chnage deps

## 1.0.4

### Patch Changes

- eb539af: chore: publish block

## 1.0.3

### Patch Changes

- ee65e85: chore: add block publish

## 1.0.2

### Patch Changes

- @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow@1.0.1
- 307bb4b: chore: change structure

## 1.0.1

### Patch Changes

- b8efe9d: Bump version
