# Initial CAD runtime profile review

**Proposed for owner review.** This narrows the first implementation under
[ARCH-0003](adr/0003-hybrid-cad.md) and
[APP-0036](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0036-extension-store.md).
In [Today](diagrams/editors.md) the CAD session owns the design. The
[synthetic CAD contract](https://github.com/prism3d-app/prism3d-extensions/blob/ba59675/CAD.md)
and [signed Manifold trial](https://github.com/prism3d-app/prism3d-extensions/blob/ba59675/tools/manifold/README.md)
do not implement the production admission path shown in
[Target](diagrams/cad-execution.md). No change to `cad-v1`, `serial-v1` or
`slice-v1`, and no new registry, production keys, grants or enabled builds.

## Start with one reviewed operation

Use the trial's locked [Manifold bridge](https://github.com/prism3d-app/prism3d-cad/blob/05b1bb4fb9885505204ba4bbecf895148711ab5b/engines/manifold/artifacts.sha256)
as the candidate for `mesh.difference` version 1 only. Accept two ordered,
already placed `mesh.xyz32.tri32.v1` design-mm operands (stock then tool),
empty parameters and references, and one named output of the same format.
Keep the trial ceilings: 64 KiB per operand, 256 KiB output, fixed private
32 MiB linear memory, a 10 s job deadline including startup and compilation,
and no tolerance tighter than 0.001 mm. These are candidate limits, not a
process-memory allocation or an accuracy guarantee for arbitrary geometry.
Do not enable union, intersection, local transforms, dense jobs or fallback.

Verify signed metadata and exact module and data bytes through the existing
Extensions verifier. Bind the immutable package and manifest, exact engine,
release-owned adapter and worker, ABI, target, ordered ports, limits and
tolerance to the independent qualification and current host grant. Admit
only approved artifacts. Before instantiation, require no imports, no
start, the exact reviewed table declarations and limits, one non-shared
wasm32 memory with min and max of 512 pages, and exact export names and
types from the locked build. The reviewed bridge accesses `_initialize`,
`operandA`, `operandB`, `combine`, `resultMesh` and `memory` in the worker;
pointers do not cross back to the host. The package supplies no JavaScript.
The approval inventory must name and verify actual source, notices,
licenses, toolchain inputs and any corresponding-source obligations.

| Family | Disposition after the first profile |
| --- | --- |
| Other mesh operations and Clipper2 | Separate operation and build qualification. Clipper2's straight convex grid prisms and refusal of off-grid intersections are not Manifold's domain. |
| PlaneGCS | Separate sketch profile: `_initialize`, `coordinates`, `constraints`, `tags` and `solveSketch`; one bounded constraints input and a named solution or conflict diagnostics. Require its own reviewed module shape and tolerance. |
| Solidcore | Separate `reserve`, `bracket` and `holes` bridge review. Bracket has zero inputs; holes supports one named stock body and one hole in the qualified subset. Its 64 MiB module cap and 1 GiB SDK working reservation are not interchangeable. |
| OpenCascade | No-go for the pinned browser build as-is: 53 function imports and a 4 GiB declared maximum. A successful run under a process cap does not bound the module. Require a bounded build, audited host-only glue and separate import, license/source and qualification review. |
| Organizer | Inert discovery stays inert. A separate reviewed executor may receive only declared bounded values and request identity, not source geometry or package scripts. Every expanded recipe requires independent downstream admission. |

See the [per-family evidence](https://github.com/prism3d-app/prism3d-extensions/issues/18#issuecomment-8238202500).
None of these deferred families is approved by analogy.

## Serialize admission, not just worker startup

Use one admission authority for cooperating CAD hosts within the same
origin and browser storage partition. Hold a shared Web Lock from admission
through settlement; commit an active reservation to the owner ledger before
work starts. That record survives an unexpected lock release, and retained
allocations stay charged after a normal release. Do not queue implicitly.
Refuse new work when another invocation is active, the ledger is unavailable
or uncertain, or the requested reservation does not fit. Independent edits
need not wait for a provider. Cross-origin, cross-installation and device-wide
memory guarantees are outside this boundary.

1. **Reserve before evaluation.** From metadata only, the host checks
   current selection, exact pins, grant, qualification and supported recipe.
   Acquire the slot and reserve before allocating package verification
   buffers, reading selected geometry or invoking the SDK. SDK adapter
   `open()` is too late. Include measured browser/compiler headroom,
   worker scratch, copies, results and validation, plus ledger charges
   for existing geometry, undo, drafts, cache and other admitted work.
   Bound package delivery separately and charge its buffers here. A target
   without measured headroom or enforceable allocation limits stays disabled.
2. **Run and fence.** Use one fresh worker. Carry the invocation ID and
   original recipe digest and bind the reservation to the current authority
   and revision. Check approval expiry, current catalog, grant and exact
   pin before dispatch, during work, on receipt and after asynchronous
   validation. Abort on withdrawal, cancellation, timeout, trap or loss
   of access. Browser timer delivery is not a hard real-time guarantee:
   an expired reply must still be refused. Reauthorize after freeze or
   navigation before resuming use. A cache hit is never authorization.
   Leave SDK result retention off for this profile.
3. **Settle after validation.** Worker disposal stops delivery, not the
   host charge. Keep the charge through final host checks and disposal or
   atomic handoff of retained bytes to a charged history/cache owner.
   Discard partial, duplicate, mismatched and late replies. A released
   lock, elapsed lease, reloaded tab, or call to `terminate()` is not
   proof of reclaimed process memory. On owner crash or uncertain
   cleanup, block further jobs until a reviewed recovery path accounts
   for the outstanding reservation. If the target cannot establish
   either recovery or bounded retirement headroom, do not admit it.

The host owns admission, grant, qualification selection and adoption.
Extensions verifies the signed pin and artifacts and enforces the worker
profile. The SDK checks the recipe, input/output representations and
geometry; it does not own the aggregate ledger. Serial admission trades
throughput for a bounded first test. Parallel jobs or a coordinator across
origins need a separate authority, accounting and crash-recovery decision.

## Evidence required before rollout

- Test an installed, offline packed consumer with test authorities only.
  Match independent native bytes and dimensions on supported cuts, and
  refuse disconnected boundaries, unsupported placement, operand order
  mismatches against the bound recipe and wrong profile metadata. Assert
  authorization and aggregate refusal happen before geometry reads, worker
  creation or instantiation as applicable; semantic geometry refusals may
  require input reads.
- Race two otherwise admissible tabs. Exercise owner loss, worker crash,
  freeze/restore, failed ledger reads or writes, late replies and retained
  results. Show that neither a freely acquirable lock nor an elapsed
  timeout resets unknown charges. Demonstrate a fresh admitted retry
  after accounted cleanup and measure peak including reads, copies,
  validation and cancellation, not just the Wasm buffer.
- Test cache hits, expiry, in-flight withdrawal, lost access and offline
  rollback to a revoked pin. An offline host cannot see a new revocation
  until refresh. Once known, never accept an older catalog to undo it.
  Disable the profile on rollback without changing saved editable sources,
  restoring old approvals or substituting a provider.
- Use the results for the next profile review, not as evidence that
  Workspace, Workshop, the organizer or releases are ready.

**Decision requested:** accept the single-operation, single-slot design
for the first implementation, with a fail-closed outcome where recovery
or target headroom is unproven; or request a larger scope and a separate
design. [Extensions #18](https://github.com/prism3d-app/prism3d-extensions/issues/18)
owns approval of the boundary. [#19](https://github.com/prism3d-app/prism3d-extensions/issues/19)
and [#23](https://github.com/prism3d-app/prism3d-extensions/issues/23) stay
blocked during review. No production implementation or activation follows
from this proposal alone.
