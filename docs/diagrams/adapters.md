<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Public slicing SDK and Slic3r adapter SDK

These arrows show development contracts, not load order. Applications use the public SDK. Engine authors compile the Slic3r lifecycle and distribution-specific bindings with one pinned upstream at a time. Unrelated engines implement the plate protocol directly.

```mermaid
flowchart TB
  n_app["Prism3D"]
  n_consumer["Standalone caller"]
  n_familySdk["Slic3r adapter SDK"]
  n_independent["Non-Slic3r engine"]
  n_inputs["Pinned source and presets"]
  n_sdk["Public slicing SDK"]
  n_familyExtension["Distribution extension"]
  n_plateProtocol["One-plate protocol"]
  n_browser["Browser candidate"]
  n_app -->|"One prepared plate"| n_sdk
  n_consumer -->|"One prepared plate"| n_sdk
  n_sdk -->|"Speaks"| n_plateProtocol
  n_familySdk -->|"Defaults and hooks"| n_familyExtension
  n_familyExtension -->|"Implements"| n_plateProtocol
  n_independent -->|"Implements directly"| n_plateProtocol
  n_inputs -->|"Pinned upstream"| n_familyExtension
  n_familyExtension -->|"One isolated build"| n_browser
```

[All views](../../README.md)
