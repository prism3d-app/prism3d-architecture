<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Expand the organizer without running geometry

Proposed organizer-only profile. Discovery stays inert. One expansion uses the same admission slot as geometry. The SDK validates numeric steps or field errors. Geometry evaluation and publication still need separate authorization.

```mermaid
sequenceDiagram
  autonumber
  participant n_geometry as CAD session
  participant n_cadSdk as Prism CAD SDK
  participant n_app as Prism3D
  participant n_verifier as Verifier
  participant n_organizerRuntime as Disposable organizer worker
  n_geometry->>n_cadSdk: Discover declaration as data
  n_cadSdk-->>n_geometry: Controls and dependencies
  n_geometry->>n_app: Request expansion for exact pin
  n_app->>n_app: Check grant and qualification
  n_app->>n_app: Reserve shared CAD slot and bytes
  n_app->>n_verifier: Verify declaration and executable
  n_verifier-->>n_app: Verified pin and bytes
  n_app-->>n_cadSdk: Preview with values and selected provider description
  n_cadSdk->>n_app: Call trusted executor
  n_app->>n_organizerRuntime: Run with scalars and fresh job identity
  n_organizerRuntime-->>n_app: Typed step or field error
  n_app->>n_organizerRuntime: Dispose invocation worker
  n_app-->>n_cadSdk: Bounded reply with matching identity
  n_cadSdk->>n_app: Validated recipe or field error
  n_app->>n_app: Recheck authority and revision
  n_app->>n_app: Settle remaining job charges
  n_app-->>n_geometry: Current candidate or refusal
```

[All views](../../README.md)
