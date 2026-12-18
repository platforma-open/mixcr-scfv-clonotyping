# @platforma-open/milaboratories.mixcr-scfv-clonotyping.ui

## 3.13.1

### Patch Changes

- cd244bd: On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. The exports, the planning step and the scFv assembly and annotation keep their request and also retry. Step settings show the lowered first request.
- Updated dependencies [cd244bd]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@3.13.1

## 3.13.0

### Patch Changes

- 95286d4: Update the SDK to 1.97 (model and ui-vue 1.97.0, test 1.97.3).
- Updated dependencies [bc57ea6]
- Updated dependencies [95286d4]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@3.13.0

## 3.12.0

### Minor Changes

- 63b7f07: Size memory from the input and reuse results across projects

  - MiXCR runs as one job per step, each with its own log section and memory sized from its input, with no upper limit.
  - Memory and CPU settings start unset; MiXCR memory now sets a minimum, and a new "Per-step memory" section sets one per step.
  - Results are reused across projects with different sample names. The first update re-runs each sample once.
  - MiXCR updated to 4.7.0-415.
  - Small bug fixes and improvements.

### Patch Changes

- Updated dependencies [63b7f07]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@3.12.0

## 2.8.8

### Patch Changes

- @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.8.3

## 2.8.7

### Patch Changes

- 33d3f97: Keep pool text out of the block arguments

  The input dataset name shown in the subtitle is now kept outside the block's arguments,
  so opening the block no longer changes them. The trace label is unchanged ("MiXCR - scFv"). Existing blocks show as
  stale once after the update because the arguments change shape.

- Updated dependencies [33d3f97]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.8.2

## 2.8.6

### Patch Changes

- d6b48af: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.
- Updated dependencies [d6b48af]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.8.1

## 2.8.5

### Patch Changes

- da98edc: Add chicken, dog, pig and salmon to the species list

  Show every species as its common name with the scientific name in parentheses

## 2.8.4

### Patch Changes

- Updated dependencies [5922209]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.8.0

## 2.8.3

### Patch Changes

- 1125c5d: Structurer template migration and SDK update
- Updated dependencies [1125c5d]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.7.3

## 2.8.2

### Patch Changes

- Updated dependencies [dfa8850]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.7.2

## 2.8.1

### Patch Changes

- 270390d: Input dropdown now requires a `pl7.app/sampleId` axis on the dataset — multiplexed (pre-demux) datasets, which carry a `pl7.app/sampleGroupId` axis instead, no longer appear as valid inputs.

  When the dropdown would be empty, the settings panel now shows an inline hint:

  - multiplexed FASTQ detected → suggest adding a `FASTQ Demultiplexing` block;
  - no FASTQ at all → suggest adding/running a `Samples & Data` block.

- Updated dependencies [270390d]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.7.1

## 2.8.0

### Minor Changes

- 98e6acc: Migrate to BlockModelV3 with `DataModelBuilder` and add Preview / Dry run mode (100,000 reads per sample) so users can verify settings before launching a full analysis.

### Patch Changes

- Updated dependencies [98e6acc]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.7.0

## 2.7.2

### Patch Changes

- dc1cf84: Upgrade SDK to 1.61.1 — fix styles import removed in new SDK, switch limitInput field to PlNumberField
- Updated dependencies [dc1cf84]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.6.2

## 2.7.1

### Patch Changes

- 97ed624: Upgrade MiXCR to 4.7.0-300-develop, add MI_LICENSE_DEBUG env, use --use-local-temp, show loading spinner while sample list loads
- Updated dependencies [97ed624]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.6.1

## 2.7.0

### Minor Changes

- 0390f35: stop codon replacement, dependencies updates

### Patch Changes

- Updated dependencies [0390f35]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.6.0

## 2.6.0

### Minor Changes

- 332dd30: Support custom block title and running status

### Patch Changes

- Updated dependencies [332dd30]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.5.0

## 2.5.0

### Minor Changes

- befdaec: Qc report table added and dependencies updates

### Patch Changes

- Updated dependencies [befdaec]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.4.0

## 2.4.0

### Minor Changes

- c50b273: mixcr assemble options addded

### Patch Changes

- Updated dependencies [c50b273]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.3.0

## 2.3.1

### Patch Changes

- b21113d: dependencies updates including MiXCR
- 0656c01: depnendencies updating including MiXCR
- Updated dependencies [b21113d]
- Updated dependencies [0656c01]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.2.1

## 2.3.0

### Minor Changes

- 96faad3: added raw tables export button

### Patch Changes

- Updated dependencies [96faad3]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.2.0

## 2.2.1

### Patch Changes

- 99ea6c9: Support parquet format (update SDK)

## 2.2.0

### Minor Changes

- f69364b: Validation added for linker and hinge and bug fix

## 2.1.1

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

## 2.1.0

### Minor Changes

- c5df56e: support absence of light chain in data in case of using custom reference

### Patch Changes

- Updated dependencies [c5df56e]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.1.0

## 2.0.1

### Patch Changes

- 1c55433: [sdk/ui] Broken error propagation: block errors are not showing anymore
- Updated dependencies [1c55433]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.0.1

## 2.0.0

### Major Changes

- 1314fd0: Support of custom reference + fix for frame

### Patch Changes

- Updated dependencies [1314fd0]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@2.0.0

## 1.5.0

### Minor Changes

- aaa2967: update dependencies
- a5fccbc: reference building from user defined sequences support

### Patch Changes

- Updated dependencies [aaa2967]
- Updated dependencies [a5fccbc]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.4.0

## 1.4.0

### Minor Changes

- f4bd7ab: support batch system

## 1.3.2

### Patch Changes

- b1a09b6: minor fixes
- Updated dependencies [b1a09b6]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.3.1

## 1.3.1

### Patch Changes

- 57c2526: Export chain column

## 1.3.0

### Minor Changes

- 17391c1: Ability to override imputed seq

### Patch Changes

- Updated dependencies [17391c1]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.3.0

## 1.2.3

### Patch Changes

- 8a502ce: update dependencies
- Updated dependencies [8a502ce]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.2.2

## 1.2.2

### Patch Changes

- Updated dependencies [0a83f6a]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.2.1

## 1.2.1

### Patch Changes

- Updated dependencies [2eb837e]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.2.0

## 1.2.0

### Minor Changes

- d1bfd67: add species

## 1.1.1

### Patch Changes

- 328f7a4: Add more columns and settings
- Updated dependencies [328f7a4]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.1.1

## 1.1.0

### Minor Changes

- 8038d90: Fixes

### Patch Changes

- Updated dependencies [8038d90]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.model@1.1.0
