# Prism3D system guide

[System context](../README.md) · [Workshop processes](diagrams/deployment.md) ·
[Data owners](diagrams/owners.md) · [Catalog walkthrough](catalog.md)

Start with the **installation** when tracing a request. Start with the
**repository** when proposing a change. They do not map one to one:
the filament catalog is built elsewhere but queried locally, and a single
Workshop product runs more than one process.

## Repository boundaries

| Public project | Owns | Boundary with the rest of the system |
| --- | --- | --- |
| [Prism3D](https://github.com/prism3d-app/prism3d) | Browser apps, release host, backend modules, packaging and the public documentation site | Composes the installed features, enforces local permissions and owns the user experience. |
| [Filament catalog](https://github.com/prism3d-app/prism3d-filament-catalog) | Reviewed materials, colors, properties, provenance, publishing and errata | Publishes a versioned data artifact, not a workshop service or stock database. |
| [Hardware catalog](https://github.com/prism3d-app/prism3d-hardware-catalog) | Sourced printer and part facts, model IDs and published fit information | Publishes versioned reference data, not engine presets, equipment assignments or readings. |
| [Print profile catalog](https://github.com/prism3d-app/prism3d-print-profile-catalog) | Published printer-maker defaults and their provenance | Cross-references hardware and filament identities. Does not own Slicer selection, engine binaries or qualification. |
| [Slicer](https://github.com/prism3d-app/prism3d-slicer) | Headless platform: [public slicing SDK and Slic3r adapter SDK](diagrams/adapters.md), extension builds and qualification | The application consumes the public SDK, not the adapter SDK. The caller keeps its editable document and controls persistence. |
| [Extensions](https://github.com/prism3d-app/prism3d-extensions) | Signed package verification, pinning, offline cache and limited worker execution | Host policy grants access. The existing `serial-v1` worker cannot run the target slicing workload. |
| [Architecture](../README.md) | Cross-repository models, decisions and initiatives | Documents and checks the model. It is not a runtime or build dependency of the products. |

This map uses public interfaces only. Collecting source data happens outside
the workshop. The separate experimental custom Rust engine is not
needed to build, test or install the application. No private checkout is
required to reproduce these views.

### Proposed CAD boundaries

[Today](diagrams/editors.md), CAD already has a browser session and Projects
stores revisions. [ARCH-0003](adr/0003-hybrid-cad.md) proposes an independent
evaluation library, not a new workshop service or an installed engine.

| Target owner | Responsibility | Boundary |
| --- | --- | --- |
| Prism3D CAD | Editable sources, composition, commands, history and the agent experience | The session accepts edits and results. Host controls permissions and model requests. |
| Prism CAD (`prism3d-cad`, proposed) | [Public SDK](diagrams/cad-evaluation.md), operation contracts, adapters and qualification | Evaluates selected inputs without owning files, sessions or credentials. Original engine research is an optional provider, not a build requirement. |
| Extensions | [Verified geometry execution](diagrams/cad-execution.md) and [bounded organizer expansion](diagrams/cad-organizer-expansion.md) | The host supplies separate grants. Discovery does not execute code. The current `serial-v1` runtime is not a CAD runtime. |
| Projects and Slicer | [Saved design handoff](diagrams/cad-handoff.md) | Projects authorizes and stores the revision. Slicer maps current outputs to plate objects and owns print settings. |

### From a hardware release to plate placement

[ARCH-0004](adr/0004-hardware-catalog.md) separates reference facts from
presets and live readings. [Today's path](diagrams/hardware-use.md) is
verified on app `main`; it is not a claim about an installed alpha.

1. **Publish.** The producer tag
   [`catalog-2026.12.1`](https://github.com/prism3d-app/prism3d-hardware-catalog/tree/catalog-2026.12.1)
   corresponds to the [GHCR artifact](https://github.com/orgs/prism3d-app/packages/container/hardware-catalog/1882623184)
   with `manifest.json` and `catalog.sqlite.gz`.
2. **Adopt.** The [app generator and pin](https://github.com/prism3d-app/prism3d/blob/eef879fcfc8a90c2ea15663836d2101a6c10b94a/tools/packaging/slicer_hardware_catalog.py)
   verify the artifact type, digests and release identity during regeneration.
   Slicer builds bundle the committed JSON with attribution. Unlike the
   Filament reader, Slicer does not open the published database at runtime
   or fetch data from GHCR. See the [projection contract](https://github.com/prism3d-app/prism3d/blob/main/apps/slicer/web/src/physical-target/sources.md).
3. **Use offline.** Slicer offers model choices and only explicitly supported
   drop-in plates and nozzles for that model. With a published volume it
   shows the physical bed at scale, checks fit and uses the outline and
   keep-outs for [Arrange](https://github.com/prism3d-app/prism3d/blob/main/docs/development/slicer-arrange.md).
   A selected model without geometry has unknown fit; it does not inherit
   the unassigned editor's Snapmaker U1 reference. Selecting hardware does
   not move parts or select a preset. See the browser evidence for
   [selection](https://github.com/prism3d-app/prism3d/blob/eef879fcfc8a90c2ea15663836d2101a6c10b94a/e2e/apps/slicer/hardware-setup.browser.ts)
   and [bed display](https://github.com/prism3d-app/prism3d/blob/eef879fcfc8a90c2ea15663836d2101a6c10b94a/e2e/apps/slicer/physical-plate.browser.ts),
   plus the [Arrange checks](https://github.com/prism3d-app/prism3d/blob/eef879fcfc8a90c2ea15663836d2101a6c10b94a/e2e/apps/slicer/arrange.browser.ts).

[Collection and review](diagrams/hardware-collection.md) shows the wider
target workflow. Machines, not the catalog, owns equipment identity and
readings. [Comparing a selected setup with those readings](diagrams/hardware-comparison.md)
remains Target. The Slicer platform owns native preset validation and
[qualification](diagrams/qualification.md); a catalog entry proves neither
engine support nor the authority to print.

### Where print defaults come from

The [first SQLite release](https://github.com/orgs/prism3d-app/packages/container/print-profile-catalog/1889774901)
publishes generic printer defaults from Bambu Studio with
[source notices](https://github.com/prism3d-app/prism3d-print-profile-catalog/blob/catalog-2027.1.0/schema/release-notice.md).
Publication does not establish that either shell bundles the data.

In the [target workflow](diagrams/print-profiles.md), the catalog checks
community alternatives against Hardware and Filament. Slicer owns setup
selection and can show [each profile's credits and terms](adr/0007-print-profiles.md#show-the-terms-of-the-selected-profile-offline)
in both shells offline. Library keeps personal and workshop revisions.
Sharing a design preparation through Discover is separate from contributing
a reusable profile.

### Where the slicing experiment runs

`prism3d-slicer` owns the [frozen build and native reference](https://github.com/prism3d-app/prism3d-slicer/tree/main/engines/orca).
Prism3D [retired its duplicate recipe](https://github.com/prism3d-app/prism3d/pull/1701).
Its [test page](https://github.com/prism3d-app/prism3d/tree/main/e2e/apps/slicer/orca)
checks the standard or fine worker against app-owned digests before use.
Developers supply [local exports](https://github.com/prism3d-app/prism3d/blob/main/docs/development/orca-wasm-smoke.md)
explicitly. Normal app builds do not fetch a slicer.

The [comparison and resource tests](https://github.com/prism3d-app/prism3d/pull/1638)
preserve the stock failures. A native reference is not the optional server
executor. Neither the [test harness](diagrams/experiment.md) nor a matching
digest establishes [qualification](diagrams/qualification.md) or installs
an engine in Workspace or Workshop.

## Products are not processes

The [release entry points](https://github.com/prism3d-app/prism3d/blob/main/host/web/releases.ts)
select browser apps. [APP-0032](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0032-product-releases.md)
separates repository tags from product publication. The app's
[alpha instructions](https://github.com/prism3d-app/prism3d/blob/main/deploy/alpha/README.md)
explain how to read `release.json`. For example,
[`v2026.12.0-alpha.2`](https://github.com/prism3d-app/prism3d/releases/tag/v2026.12.0-alpha.2)
published Workshop and standalone Filament, not standalone Workspace or
Printers. That Workshop used a bundled Projects image and predates the
hardware projection and physical bed changes.

| Surface | Included responsibility | What is not implied |
| --- | --- | --- |
| Workshop | Printers, Filament and, when enabled, Workspace. The workflow profile adds Production. | No automatic federation with standalone installations. Queue access does not authorize a print. |
| Printers | Fleet, status, controls, cameras and history. | The Printers-only shell is not evidence of a standalone release. |
| Filament | Spools, places, drying and the bundled catalog. [Standalone Filament](diagrams/standalone.md) has its own Host. | No printer service is required for inventory. No Machines subscribers when that owner is absent. |
| Workspace | Projects, CAD and the Slicer editor in Workshop when enabled, or the Workspace source build. | A bundled image or source build is not a standalone package. Editing does not need a fleet, stock or a slicer executable. |

The [release shell](diagrams/shell.md) admits the session and loads published
elements through manifests. Settings presents contributions from installed
owners, not a second configuration database. Help renders app-owned pages
locally; the [public site](https://prism3d.app/) also publishes user guides
and developer references. [Automations](https://github.com/prism3d-app/prism3d/blob/main/docs/development/automations-v1.md)
has a browser contribution in selected releases and an in-process library.
That does not mean installed packages start its rule worker.

## Follow a request

1. **Access.** A human signs in to a private installation. The [Host](diagrams/identity.md)
   owns local profiles, sessions and grants. Passkeys work without an
   external provider. [Direct providers](https://github.com/prism3d-app/prism3d/blob/main/deploy/alpha/sign-in-providers.md)
   are optional, and [hosted approvals](https://github.com/prism3d-app/prism3d/blob/main/docs/development/hosted-sign-in-operator.md)
   are off by default and require a separately configured broker, not a
   public relay into the workshop. Provider proof is not membership, printer
   authority or consent to publish as a creator
   ([APP-0035](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0035-workshop-and-creator-identities.md)).
2. **Open a file.** In the bundle, [Caddy](https://github.com/prism3d-app/prism3d/blob/main/deploy/charts/prism3d/Caddyfile)
   checks the session with Host before forwarding a Projects API request.
   It passes trusted profile information, not the browser cookie.
   [Projects checks the revision](diagrams/access.md) and requests bytes
   through [Storage](diagrams/storage.md). Storage owns locations, credentials
   and physical objects, not Library membership or retention policy.
3. **Edit.** [CAD and Slicer](diagrams/editors.md) use a
   [shared viewport](https://github.com/prism3d-app/prism3d/blob/main/docs/development/shared-viewport.md),
   not each other's internals. CAD rebuilds in a browser worker and
   [saves editable sources with a separate result](https://github.com/prism3d-app/prism3d/blob/main/docs/development/cad-design-v1.md).
   Slicer reads current saved CAD bodies, not feature history, and explicitly
   [saves edited 3MF](https://github.com/prism3d-app/prism3d/blob/main/apps/slicer/help/open-model.md#save-edits-to-library)
   without replacing the source. On a remembered browser each editor can
   recover its own drafts for the same profile; neither syncs drafts as
   revisions. Slicer [recovery](https://github.com/prism3d-app/prism3d/blob/main/apps/slicer/help/open-model.md#recover-unsaved-changes)
   expires 24 hours after the last edit, rechecks access to exact Library
   inputs and does not apply a draft over a newer base. An editing lock
   can still make a revision read-only. Discover listings and connected
   accounts do not themselves grant import rights.
4. **Slice.** [Today's editor](diagrams/slicing.md) is separate from the
   [U1 test harness](diagrams/experiment.md). The [server job module](https://github.com/prism3d-app/prism3d/blob/main/docs/development/slicer-jobs.md)
   runs inside Projects when configured. It requires an explicit request
   and a verified native tool, not included in the default package. The
   [browser-engine preference](https://github.com/prism3d-app/prism3d/blob/main/docs/development/slicer-availability.md)
   can be stored today, but neither shell supplies a production browser
   provider. In the [target browser path](diagrams/target.md), preferences
   narrow approved choices and [first use](diagrams/activation.md) loads
   one eligible build. Package delivery is undecided. Browser failure
   does not authorize a server upload
   ([APP-0034](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0034-slicing.md)).
5. **Monitor equipment.** [Machines](diagrams/equipment.md) owns one session
   per physical printer, including prints begun outside Prism3D. Protocol
   adapters include Moonraker, PrusaLink and Bambu. An observed print is not
   a Production request. The [opt-in queue](https://github.com/prism3d-app/prism3d/blob/main/docs/development/production-queue.md)
   is read-only; a private upload is not a dispatch command.

## What crosses a data boundary?

Use the [owner inventory](https://github.com/prism3d-app/prism3d/blob/main/docs/development/module-boundary-inventory.md)
and [versioned contracts](https://github.com/prism3d-app/prism3d/blob/main/docs/development/module-contracts.md)
for the precise operations. A grant to call an operation never gives an app
another owner's database connection.

- [Machines publishes material and usage facts](https://github.com/prism3d-app/prism3d/blob/main/docs/development/machines-filament-cutover.md).
  Filament applies them and advances its cursor in a local transaction.
  Wakes can be missed; catch up from the owning feed. A color suggestion
  is neither a placement nor a stock reservation.
- [Filament returns print abrasiveness evidence](https://github.com/prism3d-app/prism3d/blob/023bb80ca90f53f370e2c9e65f058ae847f18974/docs/development/module-contracts.md#filament-print-abrasiveness-v1)
  to Machines for one recorded job, through a read-only grant inside the
  process ([merged in #2112](https://github.com/prism3d-app/prism3d/pull/2112)).
  It gives no access to stock or tags. Nothing counts wear from it yet.
- [Device bindings](https://github.com/prism3d-app/prism3d/blob/main/docs/development/devices-v1.md)
  distinguish printer power from climate readings at a place. Home Assistant
  is one optional provider. Reading a sensor does not permit switching power.
  Host also owns notification delivery and [AI provider configuration](https://github.com/prism3d-app/prism3d/blob/main/docs/development/README.md#ai-provider);
  Filament's invoice workflow does not own provider credentials.
- [Filament clients](catalog.md#one-color-two-workshops) use scoped API
  tokens. The Spoolman compatibility surface uses a separate address policy.
  Neither accepts a browser cookie as a machine grant.

## Today versus the target

In the [current Compose bundle](https://github.com/prism3d-app/prism3d/blob/main/compose.yaml),
Caddy is the entry point, the Workshop process mounts Filament, and the
Projects process hosts Storage and optional server jobs. Private staging
and connected-target checks are distinct interfaces, not public routes.
The [deployment guide](https://github.com/prism3d-app/prism3d/blob/main/deploy/alpha/deployment.md)
lists each owner's persistent SQLite file and optional PostgreSQL setting.
Do not share files or interpret database failure as an omitted module.

The [target composition](diagrams/composition.md) selects Rust modules in
one application process per release. This is a direction in
[APP-0010](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0010-running-services.md),
not a description of the current container count. Observations is not yet
registered as the common measurements owner. Home Assistant integration
is distinct from [shipping a Supervisor App](https://github.com/prism3d-app/prism3d/blob/main/docs/development/home-assistant-releases.md).

The [target dispatch sequence](diagrams/handoff.md) requires a protected
input from Projects, a reservation and explicit confirmation in Production,
and a final authority check in Machines. The
[dispatch contract](https://github.com/prism3d-app/prism3d/blob/main/docs/development/protected-dispatch-v1.md)
does not turn the current read-only queue into a start command.

The [target wear sequence](diagrams/wear.md) ends with Machines accounting for
nozzle wear. Today only the evidence read is in place
([ARCH-0006](adr/0006-filament-abrasiveness.md)). Wear hours and matching
usage to fitted parts are not.

Hardware and editor paths reviewed against
[Prism3D `eef879fcf`](https://github.com/prism3d-app/prism3d/tree/eef879fcfc8a90c2ea15663836d2101a6c10b94a).
When wiring changes, check the release entry points and packaging before
moving a view from Target to Today. Track scope in the
[organization Project](https://github.com/orgs/prism3d-app/projects/1),
not by treating a diagram as a release manifest.
