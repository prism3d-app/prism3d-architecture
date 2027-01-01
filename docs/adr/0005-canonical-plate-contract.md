# Share one plate invocation across browser and native slicers

- Status: proposed
- Deciders: coffeehorn
- Date: 2027-01-01

## Context and Problem Statement

Can the editor ask a browser worker or a server to slice the same plate
without changing what an override means?

[Today](../diagrams/slicing.md), optional [native jobs](https://github.com/prism3d-app/prism3d/blob/main/docs/development/slicer-jobs.md)
use `slicer_v2` with prepared STL or 3MF and native string overrides.
The independent browser SDK's [Protocol 1](https://github.com/prism3d-app/prism3d-slicer/blob/main/docs/plate-protocol.md)
checks typed overrides and separate mesh inputs. Neither the protocol nor
the [browser experiment](../diagrams/experiment.md) establishes production
browser availability or parity with the server.

## Decision Drivers

- A change of engine or location must not silently change saved work.
- A browser capability or recipe cannot authorize a server job.

## Considered Options

- Share one versioned invocation, with separate transports.
- Translate every engine through a universal profile.
- Define plate behavior independently for each location.

## Decision Outcome

Use **one versioned, canonical invocation per immutable plate**, starting
from Protocol 1. `prism3d-slicer` owns the public protocol and examples.
[Browser and native adapters](../diagrams/adapters.md) agree on meaning
and refusal, not HTTP payloads, worker messages or identical toolpaths.
A queue can group invocations without asking an engine to split a project.

### What a caller can rely on

1. **Describe** capabilities for one exact distribution, build, runtime,
   printer, nozzle, native profile set and output format. Report supported
   features, setting types, units, ranges, scopes, dependencies and limits.
2. **Validate and prepare** bounded geometry, transforms, material assignments,
   paint, modifiers and layer changes. Preserve stable plate, object, part
   and feature identities. Check typed overrides, distinguishing automatic
   from explicit values. Return effective settings and a
   [pinned recipe](https://github.com/prism3d-app/prism3d-slicer/blob/main/docs/recipe-identity.md)
   or typed diagnostics identifying the affected input and reason.
3. **Slice** only after rechecking access, protocol, selection, build and
   profile pins and the separate digests of the plate, effective settings
   and explicit overrides. Reject stale recipes. The runtime reports
   progress and cancels by invocation ID. Discard late, cancelled, failed
   or stale replies. Accept only a complete, bounded artifact in the
   declared format with verified length, digest and matching recipe.
   Keep unknown estimates distinct from zero.

The common operations are `describe`, `validate`, `slice` and `cancel`.
An invocation ID identifies work to cancel, not a saved recipe. A worker
may terminate immediately; a server may acknowledge cancellation before
cleanup finishes. Neither may report the cancelled invocation as a success.
The server's job ID, access checks and expiry are not engine settings.

### Who interprets a setting?

The app owns global → plate → part inheritance, the original engine-specific
values and review of proposed translations. It projects the applicable
changes for one plate without copying global values into every plate in
the document. Reset removes an override; it does not set zero or freeze
the current parent value. Adapters resolve and validate native profile
chains and declare which meanings they support.

For example, for an explicit **0.42 mm outer wall width** on one part,
the adapter needs both the outer-wall role and part scope. The OrcaSlicer
binding `outer_wall_line_width` and PrusaSlicer binding
`external_perimeter_extrusion_width` can represent the same fixed width
where supported. A general bead width cannot. Nor can we copy `100%`:
OrcaSlicer measures it against nozzle diameter, PrusaSlicer against layer
height. A reviewed mapping must preserve the unit, role, scope and what
the value follows. Never widen a local override to the whole plate.

Keep unsupported values in the editable document, explain the conflict
and refuse an unrepresentable request. Do not flatten it or silently
substitute defaults. An explicit switch requires fresh validation.

### Who may run it?

Prefer [browser WASM](../diagrams/target.md). The SDK needs no Prism3D
service. The host checks grants and qualification and uses verified assets
in an isolated worker. No failure triggers a fallback, installation or upload.

Check server availability and show the build, data and retention before
obtaining consent to upload. The native service treats the client, including
its recipe, as untrusted. It reauthorizes the request, verifies input bytes,
independently resolves and pins server build, adapter, target and profile
IDs and digests, and enforces its own limits. Its built-in adapter revalidates
settings and runs only a verified, isolated native executable, never a
browser package or client command. Neither executor connects to or syncs
with a printer.

### Consequences

One editor can explain both paths. Each adapter must prove its supported
subset. A server that cannot preserve a feature in STL or 3MF must refuse
it, even if the browser supports it.

### Confirmation

1. Review shared examples in `prism3d-slicer` against Protocol 1 first.
   If a required meaning (for example an automatic value or a feature ID)
   cannot be expressed, refuse it until the protocol owner versions the
   change and consumers agree. Do not extend closed messages privately.
2. Run shared examples through the standalone SDK and native adapter.
   On a two-part plate, verify only the selected part gets the outer wall
   width or the adapter refuses it. Expect refusal for a changed percentage
   basis, stale pins or tampered input. Compare effective settings and
   diagnostics, not byte equality across engines.
3. Enable only independently [qualified combinations](../diagrams/qualification.md).
   In the app, verify switch-back restores originals, browser failure sends
   nothing and cancellation publishes nothing. Withdraw a failing combination
   without rewriting saved plates.

## Pros and Cons of the Options

### Shared invocation

Reuses the public protocol but requires conformance checks across runtimes.

### Universal profile

Simplifies controls by hiding differences that affect the print.

### Independent behavior

Avoids coordination but makes execution location change the meaning of edits.

## More Information

[Initiative #1](https://github.com/prism3d-app/prism3d-architecture/issues/1) ·
[APP-0034](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0034-slicing.md) ·
[APP-0037](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0037-slicing-sdk.md) ·
[Native presets and hardware facts](0004-hardware-catalog.md#presets-stay-with-the-engines)

## Amendments

None.
