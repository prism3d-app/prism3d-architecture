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

### Collect and publish reference profiles

The [print profile catalog](https://github.com/prism3d-app/prism3d-print-profile-catalog)
owns the proposed interchange schema,
source inventory, importers and reviewed reference releases. Pin upstream
manufacturer and slicer repositories by commit and content digest. Record
who supplied each preset, its path, license, credits and redistribution
conditions. Public access is not permission to repackage. Exclude inputs
without clearance, including inherited content. Do not assume the licenses
of the hardware or filament catalogs cover presets.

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

Publish a schema-versioned snapshot with source notices and integrity
metadata. Both shells adopt an explicitly reviewed digest, verify it at
build time and bundle the data needed offline. A failed adoption keeps
the prior pin. Do not fetch a newer catalog on open. Artifact encoding,
first cleared sources and coverage of the initial release need joint
producer and consumer review before distribution.

### Select, edit and reopen

Prism3D selects a compatible base set for the chosen hardware and
material. Prefer an explicit saved choice, then a compatible personal
preference for new work, then a reviewed default for that setup. Ask
when ambiguous. Never replace a missing saved pin with today's default.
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
Community publication does not add a preset to the curated catalog or
make it a default. Hosting and moderation remain separate decisions.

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

Start with one licensed machine, filament and process combination. The
catalog publishes the resolved values and a reproducible source record.
The app verifies that snapshot against the expected values and checks
that a damaged update leaves the prior release usable. Review the editor
with and without a matching profile before enabling it in either shell.
Neither Discover publishing nor another engine is a prerequisite.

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
