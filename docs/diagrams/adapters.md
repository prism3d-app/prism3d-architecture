<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: One plate protocol for browser and native adapters

These arrows show development contracts, not load order. Browser callers use the public SDK. Engine authors compile Slic3r bindings with one pinned upstream or implement the protocol directly. The optional server adapter follows the same plate semantics with a verified native tool, not a browser package. Worker messages and HTTP jobs can differ. Each build must prove its own capabilities.

```mermaid
flowchart TB
  n_app["Prism3D"]
  n_consumer["Standalone caller"]
  n_jobs["Server slicer jobs (optional)"]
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
  n_jobs -->|"Native adapter conforms"| n_plateProtocol
  n_familySdk -->|"Defaults and hooks"| n_familyExtension
  n_familyExtension -->|"Implements"| n_plateProtocol
  n_independent -->|"Implements directly"| n_plateProtocol
  n_inputs -->|"Pinned upstream"| n_familyExtension
  n_familyExtension -->|"One isolated build"| n_browser
```

[All views](../../README.md)
