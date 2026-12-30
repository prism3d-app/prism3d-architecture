<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: From editable sources to printable parts

CAD saves sources and a separate result in one revision. Slicer reads only current output bodies for manufacturing, never the feature history. A joined figure is one body. A detachable base keeps its own identity and placement.

```mermaid
sequenceDiagram
  autonumber
  participant n_cad as CAD
  participant n_geometry as CAD session
  participant n_cadSdk as Prism CAD SDK
  participant n_slicer as Slicer editor
  participant n_projects as Projects service
  n_cad->>n_geometry: Person or agent command
  n_geometry->>n_geometry: Check access, turn and state
  n_geometry->>n_cadSdk: Evaluate affected bodies
  n_cadSdk-->>n_geometry: Checked geometry and provenance
  n_geometry->>n_geometry: Validate fit and connectivity
  n_geometry-->>n_cad: Sources, recipe and current bodies
  n_cad->>n_projects: Save design
  n_projects-->>n_cad: Revision ID
  n_slicer->>n_projects: Open selected revision by ID
  n_projects-->>n_slicer: Saved design bytes
  n_slicer->>n_slicer: Check freshness and map body IDs
```

[All views](../../README.md)
