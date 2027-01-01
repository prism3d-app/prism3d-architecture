# Review the next mesh operation profiles

**Proposed for owner review.** [Extensions #22](https://github.com/prism3d-app/prism3d-extensions/issues/22)
needs signed, opt-in host bindings for Manifold and Clipper2 on their
supported overlap. [Today](diagrams/editors.md) the CAD session rebuilds
geometry; this changes only the [Target execution profile selection](diagrams/cad-execution.md).
Follow [ARCH-0003](adr/0003-hybrid-cad.md) and
[APP-0036](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0036-extension-store.md).

[Architecture PR #32](https://github.com/prism3d-app/prism3d-architecture/pull/32)
reviewed only Manifold `mesh.difference/1`. Its
[admitted offline run](https://github.com/prism3d-app/prism3d-extensions/issues/22#issuecomment-8289182113)
matched the native cut and refused a competing tab before source reads.
The CAD SDK's [two-provider controls](https://github.com/prism3d-app/prism3d-cad/blob/c4188786ad38a74cff4d197d512525cab8045328/engines/clipper2/README.md)
independently exercise the geometry. Neither result authorizes any new
operation, provider, target or production use.

## Choose exact profiles, not a shared capability grant

Keep the existing Manifold difference profile and pin unchanged. Review
these next candidates in order:

| Candidate | Initial scope and input domain |
| --- | --- |
| Manifold union, then intersection | Reuse the exact `boolean.wasm` from [the existing lock](https://github.com/prism3d-app/prism3d-cad/blob/05b1bb4fb9885505204ba4bbecf895148711ab5b/engines/manifold/artifacts.sha256). Qualify `mesh.union/1` and `mesh.intersection/1` separately, with one outward closed, positively wound indexed shell per operand and placed coordinates within ±256 mm. Difference remains a regression control, not new authority. |
| Clipper2 difference, then union and intersection | Use only the exact `prisms.wasm` from [the Clipper2 lock](https://github.com/prism3d-app/prism3d-cad/blob/c4188786ad38a74cff4d197d512525cab8045328/engines/clipper2/artifacts.sha256). Accept straight convex XY prisms extruded along Z, with two matching rings, 3–64 outline corners, no cap interior vertices and at most 128 vertices and 252 triangles per operand. Design coordinates must be within ±256 mm on the 1/4096 mm grid. Reject an off-grid intersection without snapping even if both operands are on-grid. Do not assume a valid output can serve as a Clipper2 operand. |

**Keep placement outside these profiles.** Pass two ordered, immutable,
already placed `mesh.xyz32.tri32.v1` operands in design mm and require one
caller-named output of the same representation. No parameters, native
handles or feature references cross this boundary. Keep the difference
direction as stock minus tool. For the independent-placement control,
prepare the stock and cutter separately with known transforms, convert
each once upstream, and send the same placed bytes in the same order
to both providers. Check placed coordinates against an independent
reference. The host retains authored transforms and units alongside the
SDK provenance for the exact placed input digests. Reject a local-frame
request at this binding rather than guessing, transforming a second time,
or widening the currently tested trust boundary.

Use the existing registry, verifier and one-job reservation ledger.
Bind, grant and qualify the exact provider, operation/version, ordered
ports, ABI, immutable package/manifest/build digests, release-owned
adapter and worker, target, tolerance, and resource envelope. Shared
transport, equal symbols, a matching operation name or an installed,
verified artifact never implies authorization for another row. Reuse
trusted host code where compatible, not a broad `mesh.*` grant, a new
registry, fallback, package JavaScript or ambient imports. Use no second
worker for comparisons: reserve separately for each sequential trial,
including already retained outputs.

The initial test ceilings are 64 KiB per operand, 256 KiB output, at
most 1,024 output triangles for the independent inspection, fixed
private 32 MiB wasm32 memory and a 10 s invocation deadline. Refuse
tolerances tighter than 0.001 mm; this is not an accuracy guarantee
for arbitrary models. Bound verification and delivery buffers separately.
Before instantiation, attest the exact ABI and compiled module shape:
no imports or start, the reviewed table bounds and function types,
one non-shared memory with min/max 512 pages, and the exact export set.
The ABI attestation and actual package/adapter/source inventory must
match the selected build. Do not infer Clipper2's full shape or license
review from Manifold. Fix the first test target to the locked Linux
ARM64 Chromium consumer; record actual process peaks and retirement
headroom before any supported-target claim. Retain the initial
[fail-closed accounting and lifetime rules](cad-runtime-admission.md#serialize-admission-not-just-worker-startup).

## Decide success and refusal by operation

Require one complete, nonempty, connected and outward closed boundary
with no self-crossings. Union requires positive-volume overlap; gaps and
point, edge or face contact do not join. Intersection has no usable result
when the overlap has no volume. Difference can legitimately leave the
stock unchanged when the tool merely touches it; compare that stock
against a known reference instead of requiring a cut. Reject an empty
difference, a split, or a separate nested cavity shell. Missing
topology, incompatible volumes/units, ambiguous selection or malformed
geometry are refusals, not repair requests or reasons to swap engines.
Do not impose a common byte layout on two different triangulations.

## Evidence and rollout

1. In the packed offline consumer, run the existing signed Manifold
   difference path unchanged, then attest and exercise the new
   Manifold profiles one at a time. Bind separate test approvals and
   include a negative for a union request under a difference-only grant.
   Match the independent native result for identical indexed inputs.
2. Build and verify the Clipper2 package and reviewed host glue separately,
   with immutable source, toolchain and actual notices. For each operation
   measure the shared clipped-prism control with expected volumes 29,
   21 and 2 mm³ for union, difference and intersection. Require oriented
   planar boundary agreement with Manifold on the common domain, volume
   within 0.001 mm³, and independent bounds, winding, component count,
   landmarks and thin-wall checks. Include contact-only, a gap, a hole
   in the source boundary, split/nested outputs, invalid frame and
   both off-grid operand and off-grid intersection controls. Label
   unsupported cases per provider; never repair, round or retry them
   through a different provider automatically.
3. On each exact binding record build and input digests, target, end-to-end
   timing, peak/retirement bytes and validation. Prove wrong profile,
   missing headroom or revoked authority denies before protected input
   reads. Exercise offline cache, expiry, cancellation during an active
   job, stale or partial replies, cross-tab contention and withdrawal.
   Retry only from fresh authorized work with accounted capacity.
   Rollback disables the profile without undoing revocation, rewriting
   saved source, or publishing a package.

**Decision requested:** approve the next Manifold operation tests and
the bounded Clipper2 profile as separate test-authority bindings in
[#22](https://github.com/prism3d-app/prism3d-extensions/issues/22), keeping
placement outside, no fallback, and no new engine or worker lifetime.
Either step may fail qualification independently. This proposal does
not change Today, authorize enablement or distribution, or unblock
[CAD #94](https://github.com/prism3d-app/prism3d-cad/issues/94) by itself.
