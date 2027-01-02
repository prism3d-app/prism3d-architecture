<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Run an approved CAD extension

Proposed browser path for operations such as mesh composition and sketch solving. An exact provider and operation select one reviewed profile, not a grant for compatible alternatives. One active CAD job per cooperating origin and storage partition. The host reserves resources before source reads and holds the charge through validation and disposal or handoff. Cancellation or withdrawal discards the reply without substituting an engine.

```mermaid
sequenceDiagram
  autonumber
  participant n_geometry as CAD session
  participant n_app as Prism3D
  participant n_verifier as Verifier
  participant n_cadSdk as Prism CAD SDK
  participant n_cadRuntime as Isolated CAD worker
  n_geometry->>n_app: Request exact provider and operation
  n_app->>n_app: Check profile, grant and qualification
  n_app->>n_app: Reserve job and bytes
  n_app->>n_verifier: Verify exact package pin
  n_verifier-->>n_app: Verified assets
  n_app-->>n_geometry: Authorized runner
  n_geometry->>n_cadSdk: Bounded inputs and recipe
  n_cadSdk->>n_cadRuntime: Run through granted runner
  n_cadRuntime-->>n_cadSdk: Result and diagnostics
  n_cadSdk->>n_cadRuntime: Dispose invocation worker
  n_cadSdk-->>n_geometry: Validated result and provenance
  n_geometry->>n_app: Recheck grant, revision and recipe
  n_app-->>n_geometry: Accept current result only
  n_geometry->>n_geometry: Adopt into charged history or discard
  n_geometry->>n_app: Report handoff or disposal
  n_app->>n_app: Settle remaining job charges
```

[All views](../../README.md)
