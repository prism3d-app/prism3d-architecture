<!-- Generated from architecture/. Do not edit this page directly. -->

# Proposed: local slicing in Prism3D

Prism3D owns permissions and selection. Its host uses Extensions to verify packages and the SDK to run one plate. The existing verifier does not make the proposed runtime available. The SDK itself has no Store dependency.

```mermaid
flowchart TB
  n_app["Prism3D (implemented)"]
  n_delivery["Package delivery (undecided)"]
  n_sdk["Headless SDK (proposed)"]
  n_verifier["Verifier (implemented)"]
  n_runtime["Slicer worker (proposed)"]
  n_adapter["Selected adapter (proposed)"]
  n_output["Slice and recipe (proposed)"]
  n_app -->|"One prepared plate"| n_sdk
  n_app -->|"Host grant and exact pin"| n_verifier
  n_delivery -->|"Signed package"| n_verifier
  n_sdk -->|"Bounded invocation"| n_runtime
  n_verifier -->|"Verified assets"| n_runtime
  n_runtime -->|"Validated input"| n_adapter
  n_adapter -->|"Complete output only"| n_output
```

[All views](../../README.md)
