---
"@platforma-open/milaboratories.mixcr-scfv-clonotyping": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.model": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.ui": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.kind": patch
---

On servers that retry out-of-memory jobs, MiXCR steps first request less memory (about two thirds of today's request; 80% for `assemble` sized from the clone estimate), and each automatic retry doubles it. The exports, the planning step and the scFv assembly and annotation keep their request and also retry. Step settings show the lowered first request.
