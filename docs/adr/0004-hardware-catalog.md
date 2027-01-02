# Publish printers and their parts from a sourced hardware catalog

- Status: proposed
- Deciders: coffeehorn
- Date: 2026-12-30

## Context and Problem Statement

Before choosing an engine, a person [chooses a printer, a build plate and
a nozzle](https://github.com/prism3d-app/prism3d/issues/1869), offline and
in either shell. The application holds [two reviewed rows](https://github.com/prism3d-app/prism3d/pull/1883)
as a starter. No open catalog of printer hardware exists to build on, as
one did for filament. Slicer distributions ship machine profiles, but
they disagree: two of them list four nozzle sizes and one for the same
printer.

Who owns hardware facts, how do they reach the application, and how do
they relate to filament types and engine presets?

## Decision Drivers

- Selection works without a printer, a server, an engine or a network.
- A preset in a slicer bundle is not a statement about physical hardware,
  nor evidence that Prism3D can slice for or dispatch to it.
- Every value names its source and how far to trust it. A disagreement
  stays visible.
- People can add what no maker publishes, as a builder of a kit must.
- A maker's site is read automatically only where its terms allow.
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
printers and the parts that fit them. The application bundles a pinned
release.

### The catalog owns hardware facts

It has eight kinds of entry, each with its own schema:

- A **printer** is a maker's product, an open design, or a vendor's kit
  of a design. It has a printable outline in machine coordinates, an
  origin, a build height and fixed keep-outs, its limits and its tool
  positions. Sizes sold under one name are variants. A design ships with
  nothing: its builder chooses the parts. A kit names the design and size
  it builds and has stock parts of its own. One person's build is theirs
  to describe in the application, not an entry.
- A **toolhead** is the assembly at one tool position. A setup names what
  sits at each position, so positions may differ in nozzle and filament
  diameter, and a position may have its own reachable outline.
- An **extruder** grips and pushes the filament.
- A **hotend** melts it. It takes a nozzle, or has one built in.
- A **nozzle** has a diameter, a material and a flow class. Some have
  more built in, and say so.
- A **plate** has one surface per side, and its maker's advice per
  material.
- A **material system** feeds several filaments to a printer.
- An **add-on** is equipment outside the filament's path, such as a
  chamber heater, with what it needs fitted first.

Makers sell these joined in different ways: a hotend with its nozzle, a
toolhead that holds the heater, an extruder with a hotend. An entry says
what it has built in; do not invent a separate part a maker does not sell.

A printer and a part meet through a plate format, a nozzle interface or
a hotend mount, not a list of pairs, so a new plate needs no change to
each printer. These are shared vocabularies whose terms carry their own
facts, such as a thread. Size alone does not settle a fit. Beyond the
shared term, a part states what its own maker says of a printer: that it
fits as sold, needs an adapter or a printed part, or does not fit, with
the maker's caveat. How many material systems run at once is stated per
printer.

Fans, a chamber heater, an enclosure and filtration are capabilities of
a printer: stock, optional, or stated absent. Unstated is unknown. An
optional capability is a choice in a setup, as a plate is.

Record every data point a maker states, whether or not Slicer reads it.
Give a field its own type where a reader depends on it; keep the rest as
named properties with a unit and source, from a shared vocabulary. Keep
where a part is sold, never its price or stock.

Each identity comes from the maker's own product name and identifier,
with aliases to every source's model and variant names. The review of
that change approves it. Never create an identity by matching a display
name or from a slicer profile alone. The catalog adopts the existing
[Printers model IDs](https://github.com/prism3d-app/prism3d/blob/main/apps/printers/service/src/printers/models.rs)
unchanged and assigns new ones. Printers keeps protocol, drawing and
every reading. Its per-model door sensor and chamber limit become
catalog facts it reads. An ID, once published, is never reused.

### A value is data, stated once

A measurement is a number and a unit from a fixed list, stated once, in
the unit its source uses. A field's name carries no unit. A range states
its two ends, and a value with no number is the maker's term. Each field
has one unit that it is published in, so a reader compares numbers
without converting them.

### Every value has a graded source

Entries are files a person can write, in TOML. Collection and
contributors add them the same way, by a reviewed change. A source names
the fields it supports and keeps none of the document's words. Each value
rests on a source of one of three grades, by who says so:

- **Official:** the maker's own document states it, whether a script read
  the document or a person did and typed the value in.
- **Third-party:** another publisher states it, such as a reseller or an
  independent reference.
- **User-reported:** an owner or builder reports it from their own
  measurement or build.

A source is verifiable when it names a document that another person can
open and find the value in. A value that cannot be verified so is
user-reported, whoever it is said to come from. Where the reader may
not read a source, or cannot, a maintainer checks its values against it
before the change is merged. The grade does not depend on who checked: a
manufacturer's page with its attribution is official either way. No check
approves a change by itself. A value takes the best
grade among its sources. The catalog publishes the grade and a reader
chooses which it accepts. Missing is unknown, not unsupported.

A third-party value names its publisher. A reseller's value seeds an
entry where a maker cannot yet be read, and is removed once a maker's
document or a contributor confirms it. Where a third party and the maker
disagree the maker's value stands and the difference is reviewed. A
reseller may remain a place to buy.

Collect makers' specifications automatically where that is allowed, in
[these steps](../diagrams/hardware-collection.md):

1. **Access.** Before fetching, obey the site's robots.txt and a
   recorded review of its terms. Send an honest user agent and never
   disguise the collector.
2. **Discover.** List a maker's products and documents from its sitemap,
   its documents index, or a store interface it opens to automated
   clients.
3. **Fetch.** Prefer what a maker publishes to be read, such as a
   specification sheet, a manual or its wiki, to a store page. Keep
   what was fetched with its address, date and digest.
4. **Extract.** A reader per maker turns a document into values. It
   finds a field by its label in a page or a table and reads the number
   and unit beside it. A language model may read prose and PDFs; its
   value stands only where the reader, or a person, confirms it in the
   document.
5. **Propose.** Each run proposes one change per maker. Nothing is
   published unreviewed.
6. **Recheck.** A scheduled run reads official sources again and reports a
   value whose source changed, no longer states it or is gone. The same
   reader checks a contribution, so that collection and review cannot
   disagree. It reports each value as matching, different or not found.

Where a maker's terms refuse automated reading, ask the maker. No script
or tool reads it. Until it agrees, take its facts from contributors who
type them in by hand, with none of its prose, and seed them once from a
reseller whose own robots.txt and terms allow it. A reseller is not read
again on the schedule.

Read slicer profiles at a pinned revision, resolving their own
inheritance, only to compare and to find makers and models not yet
covered. Reconcile [one fact at a time](../diagrams/hardware-collection.md).
A maker's statement outranks a profile. Where sources disagree and
nothing settles it, hold the value back and publish the conflict with
its sources until a recorded decision resolves it. Never average, widen
or pick the larger envelope. Copy no presets, G-code, textures, bed
models, images or maker prose.

### Materials are referenced, not copied

The [Filament catalog](../catalog.md) owns material types. The hardware
catalog keeps no material list. A fact about a pair, such as a plate
maker's advice for one material type, belongs here and refers to that
type's ID. Collection checks each ID against a pinned Filament catalog
release. Independent facts stay with their owners: a filament's need for
a hardened nozzle is Filament's, a nozzle's material is this catalog's,
and the application compares them locally. Guidance warns; it never
blocks a choice or edits a preset.

The dependency runs one way. Published type IDs become a contract of the
Filament catalog: renaming one needs the review a schema change does.

### Presets stay with the engines

Presets remain native to their distribution and version. The
[Slicer](https://github.com/prism3d-app/prism3d-slicer) adapter resolves
and validates native inheritance for execution. [ARCH-0007](0007-print-profiles.md)
proposes publishing profile data independently for offline editing.
The hardware catalog supplies only the aliases that locate presets. Whether
a build supports a setup is [qualification](../diagrams/qualification.md),
a separate state. Never substitute a preset, and never treat one as a
hardware observation. Bed temperature per plate is a preset value.

### Publish once, adopt separately

A reviewed change permits a tagged release in the shape of the Filament
catalog's: one database file with a fixed schema, and a manifest with
the license, the source credits and each file's digest. The database
holds a row for each value, with its number or term and its unit, and
rows for the sources each rests on, so that a reader can ask for values
without unpacking entries.

While the catalog is in alpha and nothing is released, its schema and
tables change without a new version, and producer and readers change
together. One shape means
the application fetches, checks and reads both catalogs the same way.
The two stay separate releases, because each changes its schema on its
own schedule and a reader takes exactly one. Their tables share no name,
so they can be read together, and advice per material joins to the
Filament catalog's types. The application build
[selects a tag and digest](../diagrams/hardware-use.md), checks them and
bundles the release. The installation reads it as it reads the Filament
catalog: it opens the bundled file, checks it against its manifest and
answers the application's questions from it. It does not follow
`latest`, and nothing is fetched at run time. A reading from Machines
is compared with the selection and never written into the catalog.
Prepared work records the catalog release it used. Extensions may verify
or cache such an artifact if that delivery is later adopted; it curates
nothing. The catalog arrives with the image, not through a live lookup.

### A permissive license, and what it limits

License the catalog's code and data permissively, under MIT as the
Filament catalog is, so that other projects can use it. That constrains
what is published, not what is read. The largest candidate sources are
AGPL-3.0. Publish only facts: dimensions, compatibility and identifiers,
each crediting its source. Publish none of a profile's structure, names
of settings, presets or assets.

A value with a graded source is publishable on its own. Until the
per-source inventory permits it, a value that only a copyleft profile
states is used to compare and to expose conflicts, and is not published.
An open design's repository is copyleft too: record its facts with a
link, and copy none of its text or drawings. A source that declares no
license is not read.

### Unresolved

- **Profile-only values.** Whether a value only copyleft profiles state
  may ship under the permissive license. Until that is settled no
  release holds one.
- **Keep-outs.** Makers rarely publish them, so many printers will have
  an outline and unknown keep-outs while profile-only values wait.
- **Makers that refuse automated reading.** Whether each agrees, and how
  far contributors and resellers cover those that do not.
- **Resellers' terms.** Several limit their content to personal use
  without naming automated reading. Whether reading facts alone is
  within that is decided per reseller in the terms record.
- **Shared collection code.** The access checks and paced fetching start
  as a copy of the Filament catalog's. Whether both should share one
  package waits until the hardware collector has settled.
- **Storefronts that turn automated clients away.** Whether the
  interface they offer to automated clients returns specifications.
- **Other equipment.** Standalone dryers and other equipment that is not
  part of a printer's setup are out of scope until a consumer needs them.

### Consequences

Slicer, and later the standalone SDK's callers, read one sourced catalog
instead of per-engine tables. Printers and Slicer stop holding separate
model lists that can drift. Kits and aftermarket parts, which no slicer
profile describes, have a place. It costs a second producer to run, a
second pin to review in the application, a new contract on Filament type
IDs, and review of what people contribute. Coverage grows one maker's
reader, one permission and one contribution at a time.

### Confirmation

Before widening scope, and without changing a Today view:

1. Regenerate the application's two starter rows from pinned inputs,
   value for value, including the height and keep-out that override one
   row's family profile.
2. Add one printer from another maker whose sources disagree, and show the
   conflict, its lineage and the aliases to each source's differing
   native profiles.
3. Add those printers' plates and stock nozzles with a maker's
   statement, and show a missing option and an out-of-catalog option
   reported apart.
4. Add an open design in two sizes, a vendor's kit of it and an
   aftermarket hotend that fits both it and an older printer, and show
   each value's grade.
5. Show collection refusing a page its site's robots.txt disallows and
   a site whose terms refuse automated reading, and a reseller's value
   replaced when a maker's document states it.
6. Have the application build refuse a wrong digest, an unknown schema
   and an unknown material type ID, and keep working on the previous pin.
7. Complete the license inventory for each source, and show that a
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
