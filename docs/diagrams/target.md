<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Local slicing in Prism3D

This is the target product path, not the stock Orca test harness. Prism3D owns selection and permissions. Extensions verifies the package. The public SDK runs one plate with the selected build. No separate Slic3r runtime or Store dependency is required by the SDK. Package delivery remains open.

```mermaid
flowchart TB
  n_app["Prism3D"]
  n_delivery["Engine package"]
  n_sdk["Public slicing SDK"]
  n_verifier["Verifier"]
  n_runtime["Slicer worker"]
  n_adapter["Selected adapter"]
  n_output["Slice and recipe"]
  n_app -->|"One prepared plate"| n_sdk
  n_app -->|"Host grant and exact pin"| n_verifier
  n_delivery -->|"Signed package"| n_verifier
  n_sdk -->|"Bounded invocation"| n_runtime
  n_verifier -->|"Verified assets"| n_runtime
  n_runtime -->|"Validated input"| n_adapter
  n_adapter -->|"Complete output only"| n_output
```

[All views](../../README.md)
