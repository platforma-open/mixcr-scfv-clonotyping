---
"@platforma-open/milaboratories.mixcr-scfv-clonotyping": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.workflow": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.model": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.ui": patch
"@platforma-open/milaboratories.mixcr-scfv-clonotyping.kind": patch
---

- On servers that retry out-of-memory jobs, MiXCR steps first request less memory (half the floor, 80% of the per-input rate); each automatic retry doubles it
- Small bug fixes and improvements
