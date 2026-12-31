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
| Extensions | [Verified package execution](diagrams/cad-execution.md) | The host supplies the grant. The current `serial-v1` runtime is not a CAD runtime. |
| Projects and Slicer | [Saved design handoff](diagrams/cad-handoff.md) | Projects authorizes and stores the revision. Slicer maps current outputs to plate objects and owns print settings. |

### Proposed hardware catalog boundaries

[ARCH-0004](adr/0004-hardware-catalog.md) proposes a second reference
catalog. It is not a workshop service. Its
[repository](https://github.com/prism3d-app/prism3d-hardware-catalog) holds no data yet.

| Target owner | Responsibility | Boundary |
| --- | --- | --- |
| Hardware catalog (`prism3d-hardware-catalog`, proposed) | [Printers and the parts that fit them](diagrams/hardware-collection.md), model identities, a graded source for each value, published conflicts and the record of which sites may be read | Publishes a versioned, permissively licensed index. It holds no presets, readings or material list, and refers to Filament catalog type IDs. |
| Prism3D Slicer | [The chosen setup](diagrams/hardware-use.md), its comparison with readings and the pinned release | Bundles one reviewed release. Printers keeps equipment identity and readings. |
| Slicer platform | Native presets and their qualification | Finds presets through the catalog's aliases. It never treats a preset as a hardware fact. |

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
select browser apps. The [release matrix](https://github.com/prism3d-app/prism3d/blob/main/deploy/alpha/README.md)
determines what is actually distributed. A buildable entry point does not
guarantee a published standalone package.

| Surface | Included responsibility | What is not implied |
| --- | --- | --- |
| Workshop | Printers, Filament and, when enabled, Workspace. The workflow profile adds Production. | No automatic federation with standalone installations. Queue access does not authorize a print. |
| Printers | Fleet, status, controls, cameras and history. | The Printers-only shell is not evidence of a standalone release. |
| Filament | Spools, places, drying and the bundled catalog. [Standalone Filament](diagrams/standalone.md) has its own Host. | No printer service is required for inventory. No Machines subscribers when that owner is absent. |
| Workspace | Projects, CAD and the Slicer editor. | No fleet, stock, server slicer executable or production engine is required to edit a file. |

The [release shell](diagrams/shell.md) admits the session and loads published
elements through manifests. Settings presents contributions from installed
owners, not a second configuration database. Help renders app-owned pages
locally; the [public site](https://prism3d.app/) also publishes user guides
and developer references. [Automations](https://github.com/prism3d-app/prism3d/blob/main/docs/development/automations-v1.md)
has a browser contribution in selected releases and an in-process library.
That does not mean installed packages start its rule worker.

## Follow a request

1. **Access.** A human signs in to a private installation. The [Host](diagrams/identity.md)
   owns local profiles, sessions and grants. An optional provider proves
   identity, not membership, printer authority or the right to publish as a
   creator. [Hosted approvals](https://github.com/prism3d-app/prism3d/blob/main/docs/development/hosted-sign-in-operator.md)
   require separate configuration; they are not a public relay into the workshop.
2. **Open a file.** In the bundle, [Caddy](https://github.com/prism3d-app/prism3d/blob/main/deploy/charts/prism3d/Caddyfile)
   checks the session with Host before forwarding a Projects API request.
   It passes trusted profile information, not the browser cookie.
   [Projects checks the revision](diagrams/access.md) and requests bytes
   through [Storage](diagrams/storage.md). Storage owns locations, credentials
   and physical objects, not Library membership or retention policy.
3. **Edit.** [CAD and Slicer](diagrams/editors.md) use a
   [shared viewport](https://github.com/prism3d-app/prism3d/blob/main/docs/development/shared-viewport.md),
   not each other's internals. CAD rebuilds geometry in a session worker.
   Projects stores revisions. Discover can query search providers, but a
   listing or connected account does not itself grant import rights.
4. **Slice.** [Today's editor](diagrams/slicing.md) is separate from the
   [U1 test harness](diagrams/experiment.md). The [server job module](https://github.com/prism3d-app/prism3d/blob/main/docs/development/slicer-jobs.md)
   runs inside Projects when configured. It requires an explicit request
   and a verified native tool, not included in the default package. The
   [target browser path](diagrams/target.md) is separate: personal availability
   in Settings narrows approved choices; [first use](diagrams/activation.md)
   loads one eligible build. Package delivery is undecided. Neither path
   silently falls back to the other.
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

Reviewed against [Prism3D `5260a56`](https://github.com/prism3d-app/prism3d/tree/5260a564c7536f1b49732bd1659de0bc4b3fe6cd).
When wiring changes, check the release entry points and packaging before
moving a view from Target to Today. Track scope in the
[organization Project](https://github.com/orgs/prism3d-app/projects/1),
not by treating a diagram as a release manifest.
