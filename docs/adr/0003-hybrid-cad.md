# Compose independent bodies through a headless CAD SDK

- Status: proposed
- Deciders: coffeehorn
- Date: 2026-12-30

## Context and Problem Statement

A sculpted figure sits on a dimensioned base. Changing the magnet diameter
must not replace the sculpt. Reshaping the tip must not rewrite the base.
How can different geometry engines evaluate the same design and produce
either one joined object or two detachable parts for Slicer?

[Today](../diagrams/editors.md), the browser CAD session rebuilds a design
and Projects stores its revisions. The [composition experiment](https://github.com/prism3d-app/prism3d/issues/1733)
used a test-only step. It did not qualify an SDK, extension or print.

## Decision Drivers

- A person and an optional agent need one checked, undoable history.
- An independent caller must be able to evaluate geometry without a
  workshop, account, printer, AI provider or sibling checkout.
- An engine change can alter dimensions, face references or connectivity
  even when both engines report success.
- Slicer needs current geometry, not an editor session or a CAD engine.

## Considered Options

- Compose independent sources through a headless SDK.
- Convert every body to one editable representation.
- Keep engine-specific operations inside the editor.

## Decision Outcome

Choose **composition through a headless SDK**. Keep the user's design,
the recipe for evaluating it and the resulting geometry distinct.

### The application owns edits

Prism3D owns the native document, body identities, relationships, edit
lock, drafts and undo. The [agent](https://github.com/prism3d-app/prism3d/blob/main/docs/development/cad-turns.md)
proposes the same commands a person can use. The CAD session checks
access, turn, design state and arguments. Host owns model credentials
and requests. Neither an agent nor a document can authorize an engine.

Keep ordered parametric steps alongside editable organic sources.
Commit changed source bytes and their references together. Retain immutable
assets needed by undo, redo and in-flight saves. A preview stroke is not
a committed edit. Switching tools does not convert a body. Anchor the
pockets to named axes, not triangle positions in a particular mesh.

### The SDK owns evaluation

The [public SDK](../diagrams/cad-evaluation.md) defines versioned operations,
adapters, diagnostics and qualification fixtures. The caller supplies
bounded, immutable inputs and an execution policy. The SDK returns
validated geometry with provenance or an explicit refusal. It neither
opens Projects files nor owns a second copy of the editing history.
Version the public contract independently of engine releases. Reject an
unsupported operation version, input representation or required capability
before evaluating. Keep implementation handles inside their owning worker.

Choose providers by capability. Keep compatible solid operations on solids.
For a mixed join, tessellate to the required accuracy without replacing
the solid source. Validate dimensions and connectivity, not just volume.
A point contact or disconnected shells cannot satisfy a one-body join.
For detachable parts, preserve both identities and cut matching recesses.
Never emit the cutters as printable objects.

Record the adopted recipe in the hashed design: source digests, ordered
operands, transforms, units, tolerances, operation versions and exact
engine, adapter and extension build identities. Bind caches and saved
results to those inputs. Runtime handles never identify saved features.
An unsupported operation or ambiguous reference requires repair, not an
approximation or a guess.

Defaults apply to new work. Compare an alternative on a separate rebuild,
report differences and adopt a successful candidate only on confirmation,
as one undoable edit. Rollback restores a choice, not a revoked permission.
An unavailable provider blocks dependent operations, not edits proven
independent. If an unknown step hides its dependencies, preserve the
document read-only rather than risk losing work.

### The host controls execution

In Prism3D the session stays authoritative. For an [engine extension](../diagrams/cad-execution.md),
the browser host checks the grant and qualification for the operation,
build and target. [Extensions](https://github.com/prism3d-app/prism3d-extensions)
verifies the approved pin and supplies isolated execution under
[APP-0036](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0036-extension-store.md).
Bundling, caching and offline use do not bypass approval or revocation.
An expired offline approval cannot start a new invocation.

Start with bounded requests to a disposable worker. Pass only the selected
inputs, never application access, credentials or arbitrary JavaScript.
Account for resident kernels, intermediate geometry, copies and undo
before admitting work. Cancel, timeout, trap or withdrawal terminates
execution and discards partial results. Before accepting a reply, check
the invocation, current grant, design state and recipe again. Loss of
session access also closes the design and hides its view. Never retry
with another engine or upload the design automatically.

The existing `serial-v1` runtime cannot run this workload. A CAD runtime
contract needs review before enabling extensions. Persistent engine state
between invocations would need a separate lifetime and cancellation decision.

The [initial CAD runtime profile review](../cad-runtime-admission.md)
proposes one opt-in Manifold difference profile and one active invocation
per cooperating origin and browser storage partition. It does not change
the fixture runtimes or authorize production execution.

The [mesh profiles proposal](../cad-mesh-profiles.md) adds separately
reviewed provider-operation pairs to that boundary for test evidence.
It keeps placed design-mm operands, an explicit provider choice and
the same one-job admission policy.

The [PlaneGCS sketch profile proposal](../cad-sketch-profile.md) applies
the same policy to one bounded constraints source. It keeps conflict
diagnostics separate from solved geometry and does not authorize an app binding.

The [organizer expansion proposal](../cad-organizer-expansion.md) reuses
that admission policy for a separate, non-geometry job. Discovery stays
inert, and a validated recipe needs its own downstream admission before
any geometry evaluation.

### Projects stores the revision; Slicer owns the plate

Save the editable sources and a separate last good result in
[one revision](../diagrams/cad-handoff.md). When the person opens a design
in Slicer, identify it by revision ID, not a mutable design or a storage URL.
Projects checks access on that read. A drawing can double as
manufacturing geometry only if it passes the same checks. On failure
keep the edits and label an older result stale. Slicer may read current
validated bodies without running the producer. Missing or stale results
cannot be used. A ban on executing a build does not itself recall saved
data; any product recall policy is a separate decision.

Map revision and output body ID to Slicer objects and instances, not by
list order. Preserve the assembled pose once and allow independent placement
of detachable parts. Do not silently transfer paint by triangle number
after remeshing. A mesh handoff is sufficient for FDM. Direct sectioning
is [separate research](https://github.com/prism3d-app/prism3d/issues/1731).

### Consequences

This avoids reconstructing sculpt history or requiring every engine to
understand every source. It costs additional validation and memory.
The trial's local operation relied on a prepared seam. It does not justify
assuming arbitrary meshes can be split or rejoined safely.

### Confirmation

Roll out in this order, without changing the Today views until there is
implementation evidence:

1. Exercise the real CAD session, draft recovery and save path. Rebuild
   from source without the result. Change a pocket, undo, edit the tip,
   and verify the other source and measured fit. Test a failed write.
2. Run the same fixture through the packaged SDK alone and in Workspace
   and Workshop. Verify person and agent parity, both output modes,
   independent placement after reordering, a failed join, stale refusal
   and recovery. Check a tolerance-only or engine-only change invalidates
   old results. Refuse a switch that loses a reference.
3. Before enabling an alternative, qualify each capability on the exact
   build and browser target. Compare with independent geometric references,
   check resource limits on irregular meshes and review licenses, notices
   and corresponding sources for the exact artifacts.
   Original Rust research has the same requirements and is not a prerequisite.
4. Before enabling extension execution, demonstrate blocked pins, expiry,
   withdrawal during work, cancellation, a late reply, access loss and
   recovery with a fresh authorized worker. Approval alone is not qualification.

## Pros and Cons of the Options

### Compose independent sources through a headless SDK

Keeps source editability and supports other callers. Requires explicit
compatibility rules and consumer tests across repositories.

### Convert every body to one editable representation

Simplifies interchange but loses either exact features or freeform detail.
The shared representation is needed for the result, not for every edit.

### Keep engine-specific operations inside the editor

Avoids a public contract but couples independent geometry implementations
and qualification to the application's build and release cycle.

## More Information

[Initiative #18](https://github.com/prism3d-app/prism3d-architecture/issues/18) ·
[Architecture review #19](https://github.com/prism3d-app/prism3d-architecture/issues/19) ·
[Owner map](../ecosystem.md#proposed-cad-boundaries) ·
[APP-0033](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0033-browser-cad.md) ·
[App composition proposal](https://github.com/prism3d-app/prism3d/issues/1761) ·
[APP-0037](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0037-slicing-sdk.md)

## Amendments

None.
