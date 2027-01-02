# Edit print profiles independently of engine installation

- Status: proposed
- Deciders: coffeehorn
- Date: 2027-01-01

## Context and Problem Statement

Both shells can prepare a plate without a slicing engine. If the engine
package is the only source of defaults, the editor has nothing to show
or reset to. How can someone edit offline, then share a successful setup
for another person's model without changing that model or claiming its
authorship?

## Decision Drivers

- Every editable setting starts from an identifiable profile value.
- A preset recommends how to print. It does not describe the machine's
  physical limits, certify a build or authorize execution.
- The same project must reopen after a catalog update or rollback.
- Someone inspecting a profile offline can tell who supplied the settings
  and which terms apply, even after a contributor tunes a maker's defaults.
- A contributor can credit the designer, retain their own credit and
  share only the preparation they have permission to publish.

## Considered Options

- Deliver profiles only with executable engines.
- Translate every preset to one universal execution profile.
- Publish versioned profile data separately and validate native settings
  at execution.

## Decision Outcome

Choose separate [profile publication](../diagrams/print-profiles.md).
This changes where the editor gets defaults, not who interprets native
settings. No online service, public identity or engine binary is needed
to use bundled data.

### Keep generic defaults separate from specific profiles

The [print profile catalog](https://github.com/prism3d-app/prism3d-print-profile-catalog)
owns the proposed interchange schema, source inventory, importers and
reviewed releases. It distinguishes two kinds of reusable profile.
Neither assigns equipment or selects a profile on a person's behalf.

**Generic defaults** are editing references from published manufacturer
presets. Aim to cover every printer in the [hardware catalog](0004-hardware-catalog.md),
each nozzle diameter and each [filament material type](../catalog.md)
for which a manufacturer supplies compatible settings. Check compatible
filaments, not just the one the machine preset selects on first use.
A branded PLA preset is not automatically the default for all PLA.
A slicer repository can carry a manufacturer's preset; being bundled
there does not establish its authorship.

There are two complementary manufacturer sources:

| Source | Printer | Nozzle | Filament |
| --- | --- | --- | --- |
| Printer maker | Exact hardware model | Nominal diameter and applicable flow class | Generic material type |
| Filament maker | Model-independent, within stated constraints | Nominal diameter and stated flow constraints | Exact filament product |

The first supplies the editing base. The second can refine it where
the maker explicitly supports that diameter, flow and material. A generic
default does not require a catalog entry for a
particular replacement nozzle, hotend or spool. Conversely, an available
part or a common diameter cannot supply missing print settings. Record
gaps rather than guessing. Count distinct printer, diameter and material
combinations separately from the number of selectable flow options.

For example, a Prusa MK4S 0.4 mm generic PLA reference and a matching
ELEGOO PLA Sparkle recommendation could yield a product-specific setup.
This example is not evidence that either preset exists. Preserve both
revisions and the source of each value. Combine only reviewed filament
settings with matching meaning, units, mode, surface and scope. Never
override hardware limits or silently choose a side of a conflict.
Unresolved combinations stay separate; the generic base remains usable.
Do not claim the result was tested by either manufacturer.

**User-contributed specific profiles** target particular setups.
The profile catalog checks the claimed parts, variants and fit against a
pinned hardware release and the named filament product against a pinned
filament release. Preserve the contributor, terms, settings and exact
references. For example, an MK4S with a 0.6 mm high-flow nozzle and Prusa
ASA needs more than a match on MK4S, 0.6 mm and ASA. A standard-flow
nozzle or another maker's ASA is not the same setup. Hold an unresolved
or contradictory reference for review; never broaden it into a generic
default. Accepting a contribution never replaces a manufacturer's default.

### Match nozzle flow explicitly

Two nozzles with the same diameter can require different settings.
For example, the [Prusa MK4S standard](https://github.com/prusa3d/PrusaSlicer/blob/9d6d12461f0ac466fa3f923a266a6ba818ef464a/resources/profiles/PrusaResearch.ini#L41225)
and [high-flow](https://github.com/prusa3d/PrusaSlicer/blob/9d6d12461f0ac466fa3f923a266a6ba818ef464a/resources/profiles/PrusaResearch.ini#L41144)
families have separate machine and process presets. Other makers can put
both sets of values in one preset. Neither representation makes the
two options interchangeable.

The catalog publishes which flow classes a setup supports, with evidence
from the maker's machine, process and applicable material definitions.
For a single tool, match printer, nominal diameter, material and flow
(`standard` or `high-flow`). Several choices may point to one indexed
setup, or to different sets of three profiles. Preserve the selected flow
in either case, even when values coincide. For an indexed setting, resolve
the matching tool and flow throughout the three scopes, including relative
bases and dependencies. Never take a vector's first entry or infer flow
from a speed, diameter or product name.

Hardware owns the flow of a particular part. A nominal flow choice in
Slicer is not a claim that part is fitted. If the flow is unknown and the
maker distinguishes variants, ask for the intended flow before applying
settings. An absent declaration is not evidence of standard flow. An
explicitly unsupported flow has no match. If another distinction such as
Input Shaper still leaves multiple matches, keep them unresolved rather
than choosing one. Multi-tool setups need the identity for each tool.

### Collect settings for known hardware

Use the pinned Hardware release as the printer inventory. Check for new
Hardware and Filament releases and changes in reviewed manufacturer
GitHub repositories independently. A new printer triggers a search for
compatible settings; a maker can also add settings for an existing printer.
Verify exact revisions and digests. Report added, changed, lost or blocked
flow options even if the printer, diameter and material counts stay equal.
Distinguish a missing source from an ambiguous model, incompatibility or
a setting the reader cannot represent. A failed fetch is not a removal.

The producer maintains reviewed manufacturer values and their sources
in a versioned dataset (proposed: DoltLite in Git). Keep community
submissions as reviewable TOML files. Compile both into one plain SQLite
release, keeping defaults and alternatives distinct. Neither the working
database nor its history is a consumer dependency. Before changing storage,
compare the reconstructed settings and origins with the existing release.

Pin upstream repositories by commit and content digest. Record who
supplied each preset, its path, license, credits and redistribution
conditions. Public access and normalization into individual values do not
establish permission to redistribute. Check rights **before committing
data to a public repository** and again for the exact release, including
inherited content. Collection never grants clearance. Hardware and
Filament licenses cover their own references, not maker presets.

Keep machine, filament and process presets distinct. Reference stable
[hardware](0004-hardware-catalog.md) and [material](../catalog.md) IDs
from pinned releases. For example, the bed surface belongs to Hardware;
the temperature a preset requests on that surface belongs to the profile.
Do not merge recommendations from competing sources by display name.

Give each profile a stable ID, immutable revision and digest. Pin parents
by revision, retain native distribution and version, and resolve inherited
defaults with their provenance. Reject cycles, missing parents, conflicting
identities and unknown required semantics. Preserve native data where
permitted. Expose reviewed meanings, units, scope, dependencies and modes
for editing. A percentage needs its basis; automatic is not a guessed
number. Never evaluate upstream scripts, templates or commands in the
editor. Exclude executable payloads from the editable representation.

### Show the terms of the selected profile offline

Make license information part of the published schema, not just a
package notice. Each immutable profile revision must reference one or
more attribution records. Each record identifies the source revision,
credit, applicable license (SPDX expression where available), and the
bundled license text and required notices, including modification and
source directions where applicable. Bind those records and files to the
verified release. A setting's origin must resolve to the applicable record
or records, including for inherited values.

For example, a contributor changes the wall count on a maker's base.
Record the exact base revision and only the contributor's edits in the
submission. Propose [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
for original community contributions, not the base or the combined
catalog. Require contributors to identify their sources and confirm
their right to contribute. Similarity checks can flag duplicates or
prompt review, but no percentage proves originality or permission.

Prism3D can show the maker's terms for the base and the contributor's
terms for the change, with both credits, without network access. Resolve
the records across machine, filament and process profiles; do not infer
one license from the catalog code, the package or the last editor.
Keep the applicable records and notices with saved offline snapshots.

### Publish and adopt separately

Publish a versioned SQLite database as `catalog.sqlite.gz` with
`manifest.json`, source notices and licenses in a GHCR OCI artifact.
Bind the manifest to the database bytes, schema, sources and reference
catalog revisions. Both shells adopt an explicitly reviewed digest, verify it at
build time and bundle the data needed offline. A failed adoption keeps
the prior pin. Do not fetch a newer catalog on open.

The [first release](https://github.com/prism3d-app/prism3d-print-profile-catalog/tree/catalog-2027.1.0)
has one manufacturer source in the manifest. Coordinate a versioned
schema change and an offline reader test with Prism3D before publishing
per-profile terms. Reject missing attribution, unresolved licenses or
altered notice files. Do not silently reinterpret the first release or
extend its clearance to new inputs.

### Select, edit and reopen

The Slicer UI owns the printer, nozzle diameter and flow, build plate and filament
pickers. For new work it starts with the matching generic default and
uses the plate's applicable surface settings. Do not substitute another
surface's temperature. The person may explicitly choose a compatible
specific profile instead. A diameter alone does not identify a high-flow
part. Ask when ambiguous. The catalog supplies data, not picker behavior
or an automatic switch. Save the selected flow with the exact profile
revisions. Changing only flow requires a fresh match; never carry edited
values across the change without review. On reopen, restore the saved
choice and edits. If an older snapshot lacks the needed flow identity,
keep its values and ask before rebinding. Do not guess from today's hardware.
Never replace a missing saved pin with today's default.
If no complete base exists, explain what is missing and keep geometry
editable; do not offer blank fields or invent a generic machine.

Global inherits the resolved profile. Plate, part and supported region
exceptions inherit in turn. Reset removes only the local exception.
Store the exact base revisions, an offline snapshot of the permitted
resolved values and sparse edits. A private copy or remix references
its parent and keeps credits. An update is a comparison and explicit
new revision, not a change to a saved plate. If required data cannot be
recovered, retain the edits and require review before rebinding.

### Separate a reusable profile from a design preparation

Library owns personal and workshop copies and their access rules.
They use the same profile representation as the catalog, not its
publication authority. A reusable process can serve many models. A
[design preparation](../diagrams/design-preparations.md) binds an exact
design release and geometry identities to profile revisions, plate layouts,
material assignments and scoped edits.
It is neither a copy of the design nor an executable slice result.

For example, a contributor can publish a reinforced PETG preparation
for release 3 of a bracket. Discover lists it alongside the designer's
own preparation, with separate author, license and version. Release 4
does not inherit it. A changed part needs explicit remapping and review.
Do not include model bytes unless separately authorized.

Under the [Discover proposal](https://github.com/prism3d-app/prism3d/issues/1426),
review the exact snapshot, permissions, credits and private metadata
before each publication. Download into Library for inspection; import
does not apply settings. A withdrawn listing cannot recall saved copies.
Publishing a design preparation in Discover does not submit a reusable
specific profile to the catalog or make it a default. Hosting and
moderation remain separate decisions.

### Validate only for the requested execution

Keep the [one-plate contract](0005-canonical-plate-contract.md). The
adapter independently resolves the native chain for the exact target,
build and profile pins. Check the editor's projection against that
resolution. Report mismatches, unsupported settings and lost scopes
before applying a change. Refuse incompatible execution; do not bypass
machine limits, silently drop overrides, switch engines or upload.
Neither a successful import nor a community print report qualifies an
engine. A future Rust adapter needs its own evidence.

### First adoption

Start with printer-maker defaults for models in the pinned hardware
catalog. Require at least one licensed generic machine, filament and
process combination. Publish the resolved values and a reproducible source record.
The app verifies that snapshot against the expected values and checks
that a damaged update leaves the prior release usable. Review the editor
with and without a matching profile before enabling it in either shell.
Neither filament-maker composition, contributed profiles, Discover
publishing nor another engine is a prerequisite for generic editing.

### Consequences

Catalog updates and engine builds can ship separately. Producers and
adapters now need shared fixtures to detect divergence. Offline snapshots
cost storage and require explicit rights to retain and share their data.

### Confirmation

1. With no engine or network, both shells display two profile walls.
   Set Global to three and one plate to five. Save, replace the catalog,
   reopen and reset to three, then two. No worker package is requested.
2. Reject an altered digest, missing parent and unlicensed input. Keep
   the previous usable snapshot. A missing saved base is not substituted.
3. Compare an inherited preset against a native reference. Map a fixed
   width and reject a percentage with a different basis. Confirm no
   execution or upload on refusal.
4. Separately test a contribution against two design releases. Preserve
   both credits, reject the wrong geometry and verify that download
   neither publishes private edits nor applies the profile.
5. With a published generic reference but no matching aftermarket part
   record, show the generic settings without claiming a part is fitted.
   Adding a specific profile must leave those defaults unchanged.
   Require exact hardware and filament matches and explicit selection;
   reject a different flow variant or product without changing the project.
6. Reopen a tuned profile offline after a catalog update. Show both
   original credits and license texts. Remove the base's attribution or
   change a notice in an incoming release and verify that adoption fails
   without losing the prior profile or its terms.
7. At one diameter and material, test both an indexed pair and two
   independent process profiles. Select each flow and verify its own
   values. Leave flow unknown, then request a missing flow: neither
   selects a substitute. Save a high-flow edit, remove that option in
   a later catalog and reopen offline without changing the saved base.

## Pros and Cons of the Options

Engine-only delivery avoids a second reader but blocks offline editing.
A universal execution profile hides native differences. Separate data
keeps native semantics and supports reuse at the cost of compatibility
checks and independent release review.

## More Information

[Initiative #39](https://github.com/prism3d-app/prism3d-architecture/issues/39) ·
[APP-0034](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0034-slicing.md) ·
[APP-0035](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0035-workshop-and-creator-identities.md) ·
[APP-0037](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0037-slicing-sdk.md)

## Amendments

None.
