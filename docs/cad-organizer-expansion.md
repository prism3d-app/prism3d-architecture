# Bounded organizer expansion

**Proposed for owner review.** [Architecture #18](https://github.com/prism3d-app/prism3d-architecture/issues/18)
and [Extensions #24](https://github.com/prism3d-app/prism3d-extensions/issues/24)
need a separate execution boundary under [ARCH-0003](adr/0003-hybrid-cad.md)
and [APP-0036](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0036-extension-store.md).
[Architecture #32](https://github.com/prism3d-app/prism3d-architecture/pull/32)
reviewed only Manifold `mesh.difference/1` at `62ea464`; reuse its
[admission and lifetime policy](cad-runtime-admission.md), not its operation
approval, grant or ABI. This is an expansion proposal, not a geometry
profile, implementation, enablement or publication decision.

## Keep discovery inert

[Today](diagrams/editors.md) the CAD session owns the design. The
[Extensions data reader](https://github.com/prism3d-app/prism3d-extensions/blob/a4f604c31e3508f4f37ef47e73ff0bea65ba3057/CAD.md#inspect-a-generator-without-execution)
checks a signed declaration and empty Wasm marker for `cad-data-v1`, refuses
`expansion: "executor"` and starts no worker. Keep that contract and its
data-only substitution path unchanged. The SDK's `discover` can parse an
executor-mode declaration as inert data, but does not resolve availability
or load code. For the proposed profile, discovery inspects only verified
metadata and the declaration, with no executable fetch, compilation or
worker. Missing execution approval does not make controls executable.
The host renders its own controls and resolves formulas to scalar values.

The [SDK organizer example](https://github.com/prism3d-app/prism3d-cad/blob/c4188786ad38a74cff4d197d512525cab8045328/docs/organizer.md)
is a TypeScript callback with synthetic pins. It defines reference behavior
for `organizer/1`; it is neither a signed executable nor an approved
browser build. Its one zero-input dependency, `fixture.organizer/1`,
produces the named `bin` port in `mesh.xyz32.tri32.v1` at 0.001 mm
tolerance. Those are recipe declarations, not authority to run a provider.

## Bind the profile before running it

Use one distinct execution profile, `organizer-expand-v1`, under the
existing APP-0036 verifier and registry. Do not extend the data reader or
reinterpret `serial-v1`, `slice-v1` or synthetic `cad-v1`. Older readers
must refuse the unfamiliar profile, not treat it as data-only or geometry.

| Check | Owner and binding |
| --- | --- |
| Package identity and approval | Extensions verifies the approved registry and immutable signed manifest (publisher, package ID/version and digest). The manifest binds the **original UTF-8** declaration and exact Wasm bytes by digest. A signed compatibility record selects `organizer/1`, generator protocol 1, the exact ABI, target, resource envelope and expected release-owned adapter and worker digests. Look up the installed pin independently of the declaration; recheck all bytes at point of use, including cache hits. |
| Qualification | Independent evidence for that exact declaration, executable, actual host adapter/worker, ABI, target and limits. Match the loaded host build, not a label in the manifest. Record source, toolchain, licenses/notices and reproducible artifact provenance. No reviewed binary exists by virtue of this proposal. |
| Grant | The host independently grants this expansion profile to the current caller, selection and purpose. Bind the job to the exact same identities and current authority. A valid signature, installation, cache hit or passing qualification is not a grant, and an expansion grant is not a geometry or save grant. |

Map the manifest digest to the SDK `packageSha256`, the original
declaration digest to `declarationSha256`, and the Wasm digest to
`buildSha256`. The adapter, worker, runtime and target are additional
trusted host bindings, not fields the SDK pin attests. A declaration byte
change (even whitespace), build change or different adapter requires review
of the new exact binding; never silently update a document's selection.

## Choose an ABI for one command

The [public SDK contract](https://github.com/prism3d-app/prism3d-cad/blob/c4188786ad38a74cff4d197d512525cab8045328/docs/generator.md)
already accepts a trusted `execute(job)` callback. Its result is bounded JSON
containing numeric steps or a structured field diagnosis. That SDK contract
does not have to become the Wasm wire format.

| Approach | What it buys and costs |
| --- | --- |
| Core Wasm scalars and a result tag | Seven typed inputs and one result. The reference's success parameters are the same inputs, with toggles encoded as 0/1; the binary only needs to decide whether the combination is valid. No guest memory exchange, parser or dynamic dispatch. Cannot return computed parameters or variable steps. |
| Fixed binary records in one private Wasm page | Could return computed numeric values with no JSON parser in the guest. Adds a memory layout, writes, copies, length and bounds checks and tests for partially written records. Use only if a later command actually needs computed output values. |
| Bounded UTF-8 JSON in Wasm memory | Can carry the existing reply shape directly and support more commands. Adds serialization and parsing in the sandbox and a larger boundary: pointer/length, decoding and arbitrary keys and nesting before SDK validation. Not needed for this command. |

**Choose scalars and a tag for this candidate.** Require one core Wasm
export, `expand(i32, i32, i32, f64, i32, i32, i32) -> i32`. The order
is `columns`, `rows`, `heightUnits`, `wallMm`, `dividers`, `lip`, `magnets`.
Check every input against the pinned declaration before conversion; counts
are bounded integers, `wallMm` is finite in range, and booleans alone
convert to 0/1. No imports, start function, memories, tables, data or
element segments, other exports, or package-supplied glue. Verify module
shape before instantiation. A locked build must demonstrate that shape;
do not relax it to make a toolchain output fit.

`0` succeeds: the trusted worker adapter emits one typed numeric step
for `bin`, with the seven fixed keys and the checked values. Tags `1`,
`2` and `3` map respectively to `invalidCombination` with
`[columns, dividers]`, `[rows, wallMm, lip]` and `[columns, wallMm, lip]`.
All other tags fail. The guest chooses the tag, never strings, operation
names, tolerances, ports, parameters on success, or what runs next.
The packed SDK still checks declaration, provider signature, reply
shape, field IDs, output ID and recipe limits. Out-of-range or undeclared
inputs are SDK/host field errors without a worker, not extra guest tags.

Provisional ceilings for the test candidate: 16 KiB Wasm, one call, one
step, at most 2 KiB for SDK reply JSON and separately for the resulting
recipe, and 1 s from admission covering package verification, startup,
compilation, execution and validation. Apply tighter qualified limits
where needed. Bound metadata and delivery buffers as well. These ceilings
do not specify the host byte reservation or prove a browser memory peak.
Commands with computed parameters, input ports, arbitrary steps, scripts,
custom controls or host calls are not part of this profile.

## Run one job; return a candidate, not authority

1. From metadata, check current exact selection, grant and qualification.
   Acquire the **same** one-active-job slot as geometry for the cooperating
   browser origin and storage partition; no queue or separate expansion
   allowance. Commit the reservation before execution-path package buffers,
   `Generator.preview()` or worker creation. Reserve measured headroom for
   verification, compiler/browser, host and worker copies, validation and
   retirement against current resident and retained charges. No geometry
   reads or source descriptors for this command.
2. Use the packed SDK's `Generator.preview()` with the original declaration,
   values, no sources, and the independently selected provider description.
   The SDK can check compatibility against that description without
   authorizing a geometry job. The trusted callback keeps the SDK's wider
   job object on the host. Apart from verified executable bytes, the new
   disposable worker gets only the declared scalars and SDK `id` and
   `requestSha256`. The ID is fresh even when the same checked request has
   the same digest; neither field grants authority. Keep them in the
   trusted worker message envelope, not Wasm arguments; never pass pins,
   session, document, formula text, source IDs, geometry, or model access.
   The host handles aborts and deadlines; there are no guest callbacks.
3. Accept at most one bounded typed reply, from the expected worker, with
   both matching identity fields. Return it through the trusted callback
   as SDK reply JSON. Fence dispatch, in-flight work, receipt and the
   outcome after asynchronous SDK validation (including field diagnoses)
   by current access, selection, catalog/expiry, qualification, job and
   design revision. Terminate on any exit; discard malformed, duplicate,
   stale, late or partial replies. Never return a candidate after expiry
   even if the browser delivered the timer late. The SDK can stop waiting
   before the worker and its buffers are accounted for. Hold the charge
   until accounted disposal or atomic charged handoff, not just SDK
   completion, worker termination or lock release. Unknown recovery or
   unproven retirement headroom fails closed.
4. Return a validated candidate only after settlement and a final freshness
   check. The host separately admits any downstream geometry under its own
   exact provider grant, qualification, reservation and SDK validation;
   never hand the expansion reservation or grant to it. Adoption into
   history, saving or publishing a design/result still require current
   access, revision and explicit host policy. Preserve editable sources
   and the last good result on refusal.
   A saved ordinary recipe can be evaluated without re-expansion if its
   provider is still authorized. Never regenerate, substitute, publish or
   upload by fallback.

## Evidence before any enablement

Use test authorities only, an exact reproducible test Wasm build reviewed
for this profile and a clean, installed packed SDK consumer. Record the
browser/target, exact pins and host build, limits and measured peaks.
The following are required results, not tests this proposal ran:

| Evidence owner | Success, refusal and recovery |
| --- | --- |
| Extensions, with the SDK consumer | Show inert discovery and data-only preview fetch no executor module and start no worker. Run the default and resized bin expansions, compare exact numeric steps, and check the divider and clearance diagnoses and corrected retry against the reference. Refuse a reserialized declaration, swapped binary or host adapter, mismatched command/version/profile, missing grant or qualification, invalid module shape, unknown tag, oversized or malformed replies, wrong port, undeclared operations and script payloads. A hostile reply must not pass the adapter/SDK boundary. |
| Extensions and host admission owner | Race expansion versus geometry across tabs: one slot, no queue, no work before reservation. Measure isolated browser/process peak including verification, compilation, copies, validation, cancellation and retained/retiring charges. Exercise loop timeout, trap, cancellation, access loss, cross-tab withdrawal, freeze/restore, expired, duplicate and stale identities, failed ledger settlement and owner loss. A late message or released lock must not reopen admission; retry explicitly with a fresh identity only after charges are accounted and authority is current. |
| Extensions and host authority owner | Offline, refuse a missing exact executable, expired approval and rollback past a known revocation. Reopen an exact verified pin only while approval and host authority remain current. An offline host cannot learn a new revocation until refresh. Disable the profile on rollback without reviving old approvals, substituting a build or changing saved sources. |
| SDK and application integration owners | Demonstrate expansion succeeds with a compatible description but no geometry execution grant, and evaluation is still refused. Show grants are not interchangeable, recipes retain named ports, authorized saved-recipe replay invokes no generator, and neither expansion nor evaluation publishes a candidate. Keep downstream geometry and shell acceptance in [CAD #94](https://github.com/prism3d-app/prism3d-cad/issues/94) and its consumers. |

**Decision requested:** Should Extensions, SDK and application owners
approve the one-command scalar/tag boundary for an isolated test candidate
in #24, using shared fail-closed admission and separate downstream grants?
If the exact module, adapter, target or recovery cannot be qualified, keep
execution disabled. A richer ABI, production integration or grant,
release, signing service or distribution requires separate review.
