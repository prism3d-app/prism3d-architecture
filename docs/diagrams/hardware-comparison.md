<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Compare chosen hardware with equipment readings

Machines owns equipment identity and readings. A reading can be compared with the chosen setup without changing the selection or the catalog. Offline selection does not need a reading. A match does not grant print authority or establish engine qualification.

```mermaid
flowchart TB
  n_hardwareBundle["Bundled JSON projection"]
  n_machines["Machines"]
  n_slicer["Slicer editor"]
  n_hardwareBundle -->|"Offline setup and geometry"| n_slicer
  n_machines -->|"Observed setup for comparison"| n_slicer
```

[All views](../../README.md)
