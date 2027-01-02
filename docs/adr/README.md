# Ecosystem architecture decisions

Use [MADR](https://adr.github.io/madr/) for decisions involving multiple
repositories. The model explains what interacts; a decision records why
and how to check it. Product-specific decisions stay with the product.

- [ARCH-0001 — Generate GitHub views from one architecture model](0001-model-and-views.md)
- [ARCH-0002 — Coordinate initiatives without moving delivery work](0002-initiative-ownership.md)
- [ARCH-0003 — Compose independent bodies through a headless CAD SDK](0003-hybrid-cad.md)
- [ARCH-0004 — Publish printers and their parts from a sourced hardware catalog](0004-hardware-catalog.md)
- [ARCH-0005 — Share one plate invocation across browser and native slicers](0005-canonical-plate-contract.md)
- [ARCH-0006 — Publish filament abrasiveness with the basis for each answer](0006-filament-abrasiveness.md)
- [ARCH-0007 — Edit print profiles independently of engine installation](0007-print-profiles.md)

Copy the [template](template.md), use the next `NNNN-short-title.md` and
link it here. Never renumber. Qualify cross-repository references with
a link, for example [APP-0037](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0037-slicing-sdk.md).

Follow the [Prism3D lifecycle](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/README.md).
Before Beta Ready ships, decisions remain `proposed` even after merge.
Review revisions in place by PR. Once `accepted`, preserve the original
record. Append amendments quoting and striking the changed sentence and
giving its replacement. A different decision gets a new record.
