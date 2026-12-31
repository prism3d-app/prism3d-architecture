# Publish printers, plates and nozzles from a reviewed hardware catalog

- Status: proposed
- Deciders: coffeehorn
- Date: 2026-12-30

## Context and Problem Statement

Before choosing an engine, a person [chooses a printer, a build plate and
a nozzle](https://github.com/prism3d-app/prism3d/issues/1869), offline and
in either shell. The application holds [two reviewed rows](https://github.com/prism3d-app/prism3d/pull/1883)
as a starter. No open catalog of printer hardware exists to build on, as
the Open Filament Database was for filament. Slicer distributions ship
machine profiles, but the same Creality Ender-3 V3 KE lists four nozzle
sizes in [OrcaSlicer](https://github.com/OrcaSlicer/OrcaSlicer/blob/3c88cf761ea11187b6b7fb48b2e0dd85ddf8a49a/resources/profiles/Creality/machine/Creality%20Ender-3%20V3%20KE.json)
and one in [Bambu Studio](https://github.com/bambulab/BambuStudio/blob/7aff212e8ab491fb29065973e65de5e5fe0918b8/resources/profiles/Creality/machine/Creality%20Ender-3%20V3%20KE.json).

Who owns hardware facts, how do they reach the application, and how do
they relate to filament types and engine presets?

## Decision Drivers

- Selection works without a printer, a server, an engine or a network.
- A preset in a slicer bundle is not a statement about physical hardware,
  nor evidence that Prism3D can slice for or dispatch to it.
- Every value names its source. A disagreement stays visible.
- Nobody maintains a printer × plate × nozzle × filament table.
- Others can reuse the catalog, as they can the Filament catalog.
- Permission to redistribute is reviewed per source, not assumed from
  visibility.

## Considered Options

- A dedicated hardware catalog repository
- Keep the catalog in the application
- Extend the Filament catalog
- Adopt one slicer's profile bundle

## Decision Outcome

Choose **a dedicated hardware catalog**, `prism3d-hardware-catalog`
(proposed). It publishes one engine-independent, versioned dataset of
printers, plates and nozzles. The application bundles a pinned release.

### The catalog owns hardware facts

It has three kinds of entry and two shared vocabularies:

- A **printer** has a printable outline in machine coordinates, an origin,
  a build height and fixed keep-outs. It lists the plates and nozzles that
  fit it and which ones it ships with.
- A **plate** is a product with a maker, the printers it fits and one
  **surface** per side. Surfaces are a shared vocabulary. A surface never
  changes a printer's dimensions.
- A **nozzle** is a product with a diameter, a **material** and a flow
  class from a shared vocabulary, and the printers it fits.

A person curates each identity and its aliases to every source's model
and variant names. Collection may propose an entry; it never creates one
by matching a display name. The catalog adopts the existing
[Printers model IDs](https://github.com/prism3d-app/prism3d/blob/main/apps/printers/service/src/printers/models.rs)
unchanged and assigns new ones. Printers keeps protocol, drawing, sensors
and every reading. An ID, once published, is never reused.

### Sources are candidates until reconciled

Read slicer profiles at a pinned revision, resolving their own inheritance.
Record maker evidence with its hash, or the exact facts and the date read
for a live page. Reconcile [one fact at a time](../diagrams/hardware-collection.md).
Maker evidence outranks a profile. Where sources disagree and nothing
settles it, hold the value back and publish the conflict with its sources
until a recorded decision resolves it. Never average, widen or pick the
larger envelope.

Each entry says whether it is **reviewed** against maker evidence or
**derived** from agreeing profiles only. A profile's bed types are engine
settings, so a plate or surface needs maker evidence. A derived printer
may therefore have geometry and nozzle diameters and no plates. Missing
is unknown, not unsupported. Copy no presets, G-code, textures, bed
models, images or maker prose.

### Materials are referenced, not copied

The [Filament catalog](../catalog.md) owns material types. The hardware
catalog keeps no material list. A fact about a pair, such as a plate
maker's advice for one material type, belongs here and refers to that
type's ID. Collection checks each ID against a pinned Filament catalog
release. Independent facts stay with their owners: a filament's need for
a hardened nozzle is Filament's, a nozzle's material is this catalog's,
and the application compares them locally. Guidance warns; it never
blocks a choice or edits a preset. The first release reserves this
guidance in its schema and may publish none.

The dependency runs one way. Published type IDs become a contract of the
Filament catalog: renaming one needs the review a schema change does.

### Presets stay with the engines

Engine presets remain native to their distribution and version, in the
[Slicer](https://github.com/prism3d-app/prism3d-slicer) build pipeline.
Native inheritance resolves machine, nozzle, surface, process and
filament. The catalog supplies only the aliases that locate them. Whether
a build supports a setup is [qualification](../diagrams/qualification.md),
a separate state. Never substitute a preset, and never treat one as a
hardware observation. Bed temperature per plate is a preset value.

### Publish once, adopt separately

A reviewed change permits a tagged release: one index, its schema, a
manifest, the license and source credits. The application build
[selects a tag and digest](../diagrams/hardware-use.md), checks them and
bundles the index for both shells. It does not follow `latest`, and
nothing is fetched at run time. The index is small and read in the
browser, so it is JSON rather than a database. A reading from Machines
is compared with the selection and never written into the catalog.
Prepared work records the catalog release it used. Extensions may verify
or cache such an artifact if that delivery is later adopted; it curates
nothing. No live service is added.

### A permissive license, and what it limits

License the catalog's code and data permissively, under MIT as the
Filament catalog is, so that other projects can use it. That constrains
what is published, not what is read. The largest candidate sources are
AGPL-3.0. Publish only facts: dimensions, compatibility and identifiers,
each crediting its source. Publish none of a profile's structure, names
of settings, presets or assets.

A reviewed entry rests on maker evidence, so it is publishable on its
own. Until the per-source inventory permits it, a value that only an
AGPL profile states is used to propose candidates and expose conflicts,
and is not published. A source that declares no license, as the
PrusaSlicer settings repositories do today, is not read.

### Unresolved

- **Profile-only values.** Whether a derived entry, whose values only
  copyleft profiles state, may ship under the permissive license. Until
  that is settled the first releases hold reviewed entries only.
- **Derived entries in pickers.** The catalog publishes the tier. Whether
  Slicer offers derived entries is the application's decision.
- **Other hardware.** Material systems, dryers and enclosures are out of
  scope until a consumer needs them.

### Consequences

Slicer, and later the standalone SDK's callers, read one reviewed source
instead of per-engine tables. Printers and Slicer stop holding separate
model lists that can drift. It costs a second producer to run, a second
pin to review in the application and a new contract on Filament type IDs.
Coverage starts small. Breadth would come from derived entries, which
carry less than reviewed ones and wait on the license inventory; until
then each printer needs maker evidence to be read by a person.

### Confirmation

Before widening scope, and without changing a Today view:

1. Regenerate the application's A1 mini and P1S rows from pinned inputs,
   value for value, including the P1S height and keep-out that override
   its family profile.
2. Add one non-Bambu printer whose sources disagree, and show the
   conflict, its lineage and the aliases to each source's differing
   native profiles.
3. Add those printers' plates and stock nozzles with maker evidence, and
   show a missing option and an out-of-catalog option reported apart.
4. Have the application build refuse a wrong digest, an unknown schema
   and an unknown material type ID, and keep working on the previous pin.
5. Complete the license inventory for each source, and show that a
   release holds no value the inventory does not permit and no asset.

No printer is contacted and no package is distributed for this review.

## Pros and Cons of the Options

### A dedicated hardware catalog repository

Gives hardware its own review, release and permissive license, and
serves other consumers without the application. Costs another pipeline and pin.

### Keep the catalog in the application

Needs no new contract and suits two rows. It ties data review to the
application's release, and the standalone SDK's callers cannot read it.

### Extend the Filament catalog

Reuses a working pipeline. Its sources, license, matching rules and
release cadence differ, and a hardware conflict would hold a filament
release.

### Adopt one slicer's profile bundle

Broad at once. It imports one engine's view of hardware as fact, with
its license and assets, and fails where distributions disagree.

## More Information

[Review #22](https://github.com/prism3d-app/prism3d-architecture/issues/22) ·
[Slicer setup feature](https://github.com/prism3d-app/prism3d/issues/1869) ·
[Starter catalog sources](https://github.com/prism3d-app/prism3d/blob/main/apps/slicer/web/src/physical-target/sources.md) ·
[APP-0034](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0034-slicing.md) ·
[APP-0018](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0018-published-filament-catalog.md) ·
[Shared principles](../principles.md)

## Amendments

None.
