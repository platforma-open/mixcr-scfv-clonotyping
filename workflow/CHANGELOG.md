# @platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow

## 3.13.1

### Patch Changes

- cd244bd: On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. The exports, the planning step and the scFv assembly and annotation keep their request and also retry. Step settings show the lowered first request.

## 3.13.0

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
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.5.6

## 3.11.10

### Patch Changes

- Updated dependencies [60eabbf]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.5.5

## 3.11.9

### Patch Changes

- 1b23694: Update MiXCR, RepSeq.IO to the versions with the rebuilt Docker images. The old images trust the compromised eMudhra intermediate CAs.

## 3.11.8

### Patch Changes

- d6b48af: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.
- Updated dependencies [d6b48af]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.5.4

## 3.11.7

### Patch Changes

- 396bb40: Bump mixcr to 4.7.0-403-develop. Brings the built-in gene library to RepSeq.IO v6.5 (new species and chains, corrected rabbit and macaque references) and keeps up to 15 V gene candidates per read mate in amplicon presets, so near-identical V families (rabbit IGKV) no longer lose the true gene before mates are merged.

## 3.11.6

### Patch Changes

- cc9c8e0: Bump mixcr version to 4.7.0-365-develop
- b17c099: Update block-tools and tengo-builder to the versions CI requires

## 3.11.5

### Patch Changes

- Updated dependencies [1e5fa48]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.5.3

## 3.11.4

### Patch Changes

- 1125c5d: Structurer template migration and SDK update
- Updated dependencies [1125c5d]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.5.2

## 3.11.3

### Patch Changes

- Updated dependencies [dfa8850]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.5.1

## 3.11.2

### Patch Changes

- a6261d3: Fix `FileNotFoundException: referenceLibrary.json (Permission denied)` when running on the localfs backend. The reference-library workflow invoked `repseqio inferPoints` and `repseqio compile` with the same path for input and output (`referenceLibrary.json`). On localfs, input files are mounted read-only, so the tool could read them but the final write back failed. The output is now written to a separate file (`referenceLibrary.out.json`).

## 3.11.1

### Patch Changes

- 499b4cf: Bump mixr version to 4.7.0-347-develop (switch back to default GC)

## 3.11.0

### Minor Changes

- 98e6acc: Migrate to BlockModelV3 with `DataModelBuilder` and add Preview / Dry run mode (100,000 reads per sample) so users can verify settings before launching a full analysis.

## 3.10.5

### Patch Changes

- e227947: Upgrade MiXCR to 4.7.0-343-develop — packed NucleotideSequence storage for 4x memory reduction

## 3.10.4

### Patch Changes

- dc1cf84: Upgrade SDK to 1.61.1 — fix styles import removed in new SDK, switch limitInput field to PlNumberField

## 3.10.3

### Patch Changes

- f1d54dc: Upgrade MiXCR to 4.7.0-317-develop — increases JVM non-heap memory headroom to fix OOM on export

## 3.10.2

### Patch Changes

- 68c413a: Add new mutation columns

## 3.10.1

### Patch Changes

- 97ed624: Upgrade MiXCR to 4.7.0-300-develop, add MI_LICENSE_DEBUG env, use --use-local-temp, show loading spinner while sample list loads

## 3.10.0

### Minor Changes

- 0390f35: stop codon replacement, dependencies updates

### Patch Changes

- Updated dependencies [0390f35]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.5.0

## 3.9.0

### Minor Changes

- d347949: CDRs and segments annotation is added for scfv constructs

### Patch Changes

- Updated dependencies [d347949]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.4.0

## 3.8.0

### Minor Changes

- e08ddde: aggregated columns added (supporting samples, reads (umi))

## 3.7.0

### Minor Changes

- f83e6a3: Fix FASTA generation

## 3.6.0

### Minor Changes

- 332dd30: Support custom block title and running status

## 3.5.0

### Minor Changes

- befdaec: Qc report table added and dependencies updates

### Patch Changes

- Updated dependencies [befdaec]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.3.0

## 3.4.0

### Minor Changes

- c50b273: mixcr assemble options addded

## 3.3.1

### Patch Changes

- b21113d: dependencies updates including MiXCR
- 0656c01: depnendencies updating including MiXCR
- Updated dependencies [b21113d]
- Updated dependencies [0656c01]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.2.1

## 3.3.0

### Minor Changes

- 253e280: isProductive column values changed to true or false, sdk update

### Patch Changes

- Updated dependencies [253e280]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.2.0

## 3.2.0

### Minor Changes

- 96faad3: added raw tables export button

## 3.1.2

### Patch Changes

- 99ea6c9: Support parquet format (update SDK)

## 3.1.1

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
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.1.1

## 3.1.0

### Minor Changes

- c5df56e: support absence of light chain in data in case of using custom reference

### Patch Changes

- Updated dependencies [c5df56e]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.1.0

## 3.0.3

### Patch Changes

- 1c55433: [sdk/ui] Broken error propagation: block errors are not showing anymore
- Updated dependencies [1c55433]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.0.3

## 3.0.2

### Patch Changes

- Updated dependencies [2567616]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.0.2

## 3.0.1

### Patch Changes

- 3358e40: Fix CID conflict
- Updated dependencies [3358e40]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.0.1

## 3.0.0

### Major Changes

- 1314fd0: Support of custom reference + fix for frame

### Patch Changes

- Updated dependencies [1314fd0]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@2.0.0

## 2.3.0

### Minor Changes

- aaa2967: update dependencies
- a5fccbc: reference building from user defined sequences support

### Patch Changes

- Updated dependencies [aaa2967]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.6.0

## 2.2.0

### Minor Changes

- dfc69e5: Columns with CDR3 length added

## 2.1.0

### Minor Changes

- f4bd7ab: support batch system

## 2.0.1

### Patch Changes

- Updated dependencies [a95c520]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.5.0

## 2.0.0

### Major Changes

- 02cb719: chore: update deps

## 1.5.3

### Patch Changes

- b1a09b6: minor fixes
- Updated dependencies [b1a09b6]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.4.2

## 1.5.2

### Patch Changes

- 57c2526: Export chain column

## 1.5.1

### Patch Changes

- Updated dependencies [14e7d67]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.4.1

## 1.5.0

### Minor Changes

- 17391c1: Ability to override imputed seq

### Patch Changes

- Updated dependencies [17391c1]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.4.0

## 1.4.0

### Minor Changes

- 5323f18: specs similar to mixcr-clonotyping single cell output

### Patch Changes

- 8a502ce: update dependencies
- Updated dependencies [8a502ce]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.3.2

## 1.3.2

### Patch Changes

- Updated dependencies [3e1e118]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.3.1

## 1.3.1

### Patch Changes

- 0a83f6a: update SDK

## 1.3.0

### Minor Changes

- 2eb837e: Added label for clonotype key

### Patch Changes

- Updated dependencies [2eb837e]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.3.0

## 1.2.1

### Patch Changes

- 3f073bb: Fix productivity filters
- Updated dependencies [3f073bb]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.2.1

## 1.2.0

### Minor Changes

- 9d700d8: Minor fixes

### Patch Changes

- Updated dependencies [9d700d8]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.2.0

## 1.1.1

### Patch Changes

- 328f7a4: Add more columns and settings
- Updated dependencies [328f7a4]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.1.1

## 1.1.0

### Minor Changes

- 8038d90: Fixes

### Patch Changes

- Updated dependencies [8038d90]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.1.0

## 1.0.1

### Patch Changes

- Updated dependencies [307bb4b]
  - @platforma-open/milaboratories.mixcr-scfv-clonotyping.assemble-scfv@1.0.1
