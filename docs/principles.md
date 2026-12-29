# Shared engineering principles

These principles guide cross-repository review. Each implementation repository
owns its commands, enforcement, thresholds and local instructions.

| When a change affects… | Ask for… |
| --- | --- |
| Ownership | One named owner of each decision and contract. Use public entry points, not a sibling checkout, shared private tables or a copy of another app's internals. |
| Data or execution | The inputs crossing the boundary, the authority that permits it, where it runs and what happens on cancellation or loss of access. |
| Compatibility | Versions and immutable identities, a consumer test and a refusal or recovery path. A new default must not silently change saved work. |
| Dependencies and releases | Pinned, reproducible inputs, license and source review, verification at the point of use and a rollback path. |
| JavaScript and TypeScript tooling | Use Bun by default for dependency management, scripts and tests. Commit `bun.lock` and use frozen installs in CI. Document any tooling-specific runtime requirements or exceptions in the owning repository. |
| Evidence | Tests in the owning project that exercise success, failure and recovery. A diagram, signature or successful build is not proof of product behavior. |

For [browser-first slicing](https://github.com/prism3d-app/prism3d-architecture/issues/1),
the host decides whether the person may use a package. The verifier checks
its identity. An independent comparison establishes what a build supports.
Passing one check cannot stand in for the others. In particular, personal
Settings do not install an engine, and a failed browser job does not authorize
a server upload.

When a proposal changes one of these boundaries, review the
[decision](adr/README.md) and the corresponding view together. Leave open
questions, such as how engine packages are delivered, explicitly undecided.
