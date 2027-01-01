<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Browser editors and the Library

CAD rebuilds design geometry in a browser worker. Projects authorizes access to exact revisions and owns explicit saves; a draft is not a Library revision. Each editor keeps its own recoverable drafts in a remembered browser for the same local profile, not on a shared browser. Recovery does not grant write access. The Slicer editor is distinct from optional server jobs.

```mermaid
flowchart LR
  n_cad["CAD"]
  n_slicer["Slicer editor"]
  n_libraryUI["Projects"]
  n_geometry["CAD session"]
  n_viewport["Shared 3D viewport"]
  n_browserDrafts["Local browser drafts"]
  n_projects["Projects service"]
  n_cad -->|"Rebuild design"| n_geometry
  n_cad -->|"Render geometry"| n_viewport
  n_slicer -->|"Render plate and preview"| n_viewport
  n_cad -->|"Unsaved design"| n_browserDrafts
  n_slicer -->|"Unsaved plate edits"| n_browserDrafts
  n_libraryUI -->|"Library and Discover"| n_projects
  n_cad -->|"Open and save design revisions"| n_projects
  n_slicer -->|"Open revisions and save 3MF"| n_projects
```

[All views](../../README.md)
