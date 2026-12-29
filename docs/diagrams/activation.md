<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Load one engine on first use

Settings reads metadata only. Enabling an engine is a personal preference, not an install or a grant. This is the successful path. A disabled or revoked pin leaves the plate editable. Failure never triggers a model upload or another engine.

```mermaid
sequenceDiagram
  autonumber
  participant n_user as Workshop user
  participant n_app as Prism3D
  participant n_verifier as Verifier
  participant n_sdk as Public slicing SDK
  participant n_runtime as Slicer worker
  n_user->>n_app: Enable in Settings
  n_user->>n_app: Slice one plate
  n_app->>n_verifier: Check grant and pin
  n_verifier-->>n_app: Verified assets
  n_app->>n_sdk: Plate and approved assets
  n_sdk->>n_runtime: Run isolated job
  n_runtime-->>n_sdk: Bounded output
  n_sdk-->>n_app: Artifact and recipe
  n_app-->>n_user: Preview locally
```

[All views](../../README.md)
