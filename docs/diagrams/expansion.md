<!-- Generated from architecture/. Do not edit this page directly. -->

# Deferred: four expansion candidates

Bambu Studio and stock OrcaSlicer are ancestry anchors, not additional candidates. QIDI Studio and OrcaSlicer are siblings. Flash Studio Desktop was formerly Orca-Flashforge.

```mermaid
flowchart TB
  n_bambu["Bambu Studio (proposed)"]
  n_orca["Stock OrcaSlicer (proposed)"]
  n_qidi["QIDI Studio (deferred)"]
  n_flash["Flash Studio Desktop (deferred)"]
  n_creality["Creality Print (deferred)"]
  n_anycubic["Anycubic Slicer Next (deferred)"]
  n_bambu -->|"Derived distribution"| n_orca
  n_orca -->|"Manufacturer fork"| n_flash
  n_orca -->|"Manufacturer fork"| n_creality
  n_bambu -->|"Manufacturer fork"| n_qidi
  n_orca -->|"Manufacturer fork"| n_anycubic
```

[All views](../../README.md)
