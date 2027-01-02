# Review the PlaneGCS sketch profile

**Proposed for owner review.** [Extensions #21](https://github.com/prism3d-app/prism3d-extensions/issues/21)
needs a signed test binding for the standalone PlaneGCS solver. [Today](diagrams/editors.md)
the session owns the sketch and decides whether to adopt the result.
This proposal adds a profile to the [Target execution path](diagrams/cad-execution.md)
under [ARCH-0003](adr/0003-hybrid-cad.md) and
[APP-0036](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0036-extension-store.md).
The [initial boundary](cad-runtime-admission.md) deferred the sketch profile.
The SDK's standalone conformance does not approve a package or grant.

## One exact solver and operation

Use the CAD SDK at `6659164fe605b3dc8371d70865b68a6dfe510a6d` and its
[locked `solver.wasm`](https://github.com/prism3d-app/prism3d-cad/blob/6659164fe605b3dc8371d70865b68a6dfe510a6d/engines/planegcs/artifacts.sha256)
(397,486 bytes, SHA-256
`53fe03e6b8d60b2236aa9ee0db17870f207a18a43fa000a16fd48b55d868e5a5`).
The fixed rectangle probe is a different binary, not a fallback.
Use `sketch.solve/1` only: one immutable UTF-8 `sketch.constraints.v1` source
in its design-mm XY plane and one caller-named `sketch.solution.v1` output.
There is no placement at this boundary. The caller resolves guides and
named dimensions before admission and owns the saved source, formulas and
last accepted result.

Use the [SDK's existing v1 domain](https://github.com/prism3d-app/prism3d-cad/blob/6659164fe605b3dc8371d70865b68a6dfe510a6d/engines/planegcs/README.md#solve-a-sketch):
at most 32 KiB of source, 121 reference IDs, 16 points, 16 lines, 8 rounds,
16 fixed guides, 64 constraints and one optional whole-sketch translation.
Return at most 8 KiB. Refuse a tolerance tighter than `0.0000001 mm`.
Use a 10 s total invocation deadline, including verification, loading and
result checks. These are candidate caps, not coverage of every relation at
its limit or an interactive drag latency promise. A move of one endpoint,
unresolved references and unsupported equations are outside this profile.

Before instantiation, attest the exact digest and module shape:

| Item | Locked module |
| --- | --- |
| Imports and start | Neither |
| Memory | One non-shared wasm32 memory, min and max 512 pages (32 MiB) |
| Table | One `funcref` table, min and max 408 entries |
| Entries used by the SDK | `memory`, `_initialize()`, `coordinates() -> i32`, `constraints() -> i32`, `tags() -> i32`, `solveSketch(i32, i32, i32) -> i32` |
| Other exports, checked but not used by the host | `__indirect_function_table`, `setThrew(i32, i32)`, `_emscripten_stack_restore(i32)`, `emscripten_stack_get_current() -> i32` |

The host supplies reviewed worker code. The package supplies no JavaScript,
network capability or toolchain glue, and receives no ambient imports.
Bridge addresses and native constraint tags stay inside the worker.

## Reuse admission, not another provider's authorization

Bind the exact package, module, ABI, ordered ports, operation/version,
tolerance, limits, SDK adapter and worker digests, and Linux ARM64 Chromium
target. Check the current signed catalog, host grant and qualification
independently, including on a cache hit. Check selection and recipe metadata
before reading the sketch or creating the worker; check the verified package
and ABI before instantiation. Semantic source refusals may require reading
the sketch. Neither an organizer nor a mesh grant can run the solver.

Reuse the [single-slot CAD ledger and accounting rules](cad-runtime-admission.md#serialize-admission-not-just-worker-startup).
For the first isolated trial, use the existing mesh trial's conservative
1 GiB no-swap ceiling, 192 MiB resident charge, 416 MiB per invocation
including retirement, and 42 MiB package delivery cap. The 32 MiB Wasm
memory is only one part of that charge. Include package copies, compiler
and worker buffers, the SDK's constraint mapping and result validation.
Measure end-to-end peak and latency; a target with unproven room remains
unqualified. Do not queue work or free a charge merely because the worker
was terminated.

Use a fresh worker per call. Fence startup, dispatch and delivery by the
current grant, catalog, request identity, recipe digest and revision.
Cancellation, expiry, withdrawal, a trap, staleness or partial output must
not publish a result. Discard the worker. Recovery requires a fresh authorized
invocation and accounted capacity; a rollback cannot undo revocation.

## Evidence required for this binding

1. Build cleanly from the [locked source, toolchain and notice inputs](https://github.com/prism3d-app/prism3d-cad/blob/6659164fe605b3dc8371d70865b68a6dfe510a6d/engines/planegcs/build.json).
   Bind actual PlaneGCS source and LGPL notice, the synchronous QR change,
   Eigen and Boost inputs and notices, and the build recipe. Keep packages
   ephemeral. Distribution needs a separate exact-binary license review,
   including corresponding source and replacement or relinking obligations.
2. Through the packed SDK, match the independent native stream and analytic
   dimensions within `0.0000001 mm` for the constrained edit. Verify the
   projected move and its exact-mode refusal, named dimensions and unchanged
   source, anchored and underconstrained degrees of freedom, redundant but
   consistent equations, and contradictory references. Check local rank
   and residuals; a conflict returns the caller's IDs, never a geometry Blob.
3. Verify release and offline cache and reject wrong capabilities, altered
   artifacts, expiry and known revocation. Test an active cancellation,
   timeout, trap, stale reply, loss of grant and withdrawal, then an explicit
   authorized retry after accounted cleanup. Include a competing admission
   and assert its refusal before either input reads or startup. Record exact
   digests, deadlines, package and copy bounds, measured peak and any no-go.

**Decision requested:** approve this exact test-only PlaneGCS binding for
[#21](https://github.com/prism3d-app/prism3d-extensions/issues/21).
Do not extend `serial-v1`, add an app binding, qualify a production target,
or authorize distribution. [CAD #95](https://github.com/prism3d-app/prism3d-cad/issues/95)
still depends on the broader [Extensions #17](https://github.com/prism3d-app/prism3d-extensions/issues/17)
work, including the separate solid profile.
