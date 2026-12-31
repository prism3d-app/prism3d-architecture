<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Preview a sculpt stroke without editing the model

Proposed display path for one gesture. Repeat only input checks and drawing during motion. The viewport returns no geometry. With or without a preview, CAD checks the final command from the original source before one undoable edit.

```mermaid
sequenceDiagram
  autonumber
  participant n_cad as CAD
  participant n_geometry as CAD session
  participant n_cadSdk as Prism CAD SDK
  participant n_viewport as Shared 3D viewport
  n_cad->>n_geometry: Request preview for one selection
  n_geometry->>n_geometry: Check revision, access and protection
  n_geometry->>n_cadSdk: Prepare once in a disposable worker
  n_cadSdk-->>n_geometry: Display coefficients only
  n_geometry-->>n_cad: Current display data and limits
  n_cad->>n_viewport: Upload once for one occurrence
  n_cad->>n_cad: Check current input and exclusions
  n_cad->>n_viewport: Latest stroke parameters
  n_viewport->>n_viewport: Draw one provisional frame
  n_cad->>n_viewport: Clear effect on stroke end
  n_cad->>n_geometry: Submit final command, not pixels
  n_geometry->>n_cadSdk: Rebuild from retained sources
  n_cadSdk-->>n_geometry: Checked result and evidence
  n_geometry->>n_geometry: Recheck and adopt once
  n_geometry-->>n_cad: New authoritative drawing
```

[All views](../../README.md)
