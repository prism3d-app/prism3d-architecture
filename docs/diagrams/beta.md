<!-- Generated from architecture/. Do not edit this page directly. -->

# Proposed: five Beta Ready targets

Arrows show ancestry, not calls or shared approval. Each distribution needs its own native reference. Stock OrcaSlicer with a U1 preset is not Snapmaker Orca.

```mermaid
flowchart TB
  n_prusa["PrusaSlicer (proposed)"]
  n_bambu["Bambu Studio (proposed)"]
  n_orca["Stock OrcaSlicer (proposed)"]
  n_snapmaker["Snapmaker Orca (proposed)"]
  n_elegoo["ELEGOO Slicer (proposed)"]
  n_prusa -->|"Derived distribution"| n_bambu
  n_bambu -->|"Derived distribution"| n_orca
  n_orca -->|"Manufacturer fork"| n_snapmaker
  n_orca -->|"Manufacturer fork"| n_elegoo
```

[All views](../../README.md)
