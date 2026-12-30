<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Run an approved geometry extension

One successful browser invocation. Prism3D grants access, checks qualification and uses the shared verifier. The isolated worker owns no design state. Cancellation or withdrawal discards the reply without substituting an engine.

```mermaid
sequenceDiagram
  autonumber
  participant n_geometry as CAD session
  participant n_app as Prism3D
  participant n_verifier as Verifier
  participant n_cadSdk as Prism CAD SDK
  participant n_cadRuntime as Isolated CAD worker
  n_geometry->>n_app: Request capability and build
  n_app->>n_app: Check grant and qualification
  n_app->>n_verifier: Verify exact package pin
  n_verifier-->>n_app: Verified assets
  n_app-->>n_geometry: Authorized runner
  n_geometry->>n_cadSdk: Bounded inputs and recipe
  n_cadSdk->>n_cadRuntime: Run through granted runner
  n_cadRuntime-->>n_cadSdk: Result and diagnostics
  n_cadSdk-->>n_geometry: Validated result and provenance
  n_geometry->>n_geometry: Check access, state and recipe
```

[All views](../../README.md)
