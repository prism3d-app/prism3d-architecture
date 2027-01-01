<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Workshop and Workspace

These are browser surfaces, not processes or a list of published packages. The Workshop bundle can omit Projects. Workspace groups Projects, CAD and Slicer. The Workspace and Printers-only source entry points do not imply standalone packages. Production queue visibility and Automations contributions depend on the release profile.

```mermaid
flowchart TB
  n_workshop["Workshop bundle"]
  n_printersUI["Printers"]
  n_filamentUI["Filament app"]
  n_workspace["Workspace"]
  n_libraryUI["Projects"]
  n_cad["CAD"]
  n_slicer["Slicer editor"]
  n_workshop -->|"Fleet and control"| n_printersUI
  n_workshop -->|"Inventory"| n_filamentUI
  n_workshop -->|"When Projects is enabled"| n_workspace
  n_workspace -->|"Manage files"| n_libraryUI
  n_workspace -->|"Model parts"| n_cad
  n_workspace -->|"Prepare plates"| n_slicer
```

[All views](../../README.md)
