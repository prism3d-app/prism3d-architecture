<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Browser editors and the Library

CAD runs geometry in a browser worker. Projects owns saved files and revisions. The Slicer editor is distinct from optional server jobs. A job service does not mean a verified engine is installed.

```mermaid
flowchart LR
  n_cad["CAD"]
  n_slicer["Slicer editor"]
  n_libraryUI["Projects"]
  n_geometry["CAD session"]
  n_viewport["Shared 3D viewport"]
  n_projects["Projects service"]
  n_cad -->|"Rebuild design"| n_geometry
  n_cad -->|"Render geometry"| n_viewport
  n_slicer -->|"Render plate and preview"| n_viewport
  n_libraryUI -->|"Library and Discover"| n_projects
  n_cad -->|"Saved design"| n_projects
  n_slicer -->|"Open and save"| n_projects
```

[All views](../../README.md)
