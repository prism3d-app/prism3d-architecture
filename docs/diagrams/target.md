<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Local slicing in Prism3D

Prism3D owns permissions and selection. Its host uses Extensions to verify packages and the SDK to run one plate. The SDK itself has no Store dependency. How packages reach the host remains open.

```mermaid
flowchart TB
  n_app["Prism3D"]
  n_delivery["Engine package"]
  n_sdk["Headless SDK"]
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
