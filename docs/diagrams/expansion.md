<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Engine family tree

All nine distributions use the same public protocol. Arrows show source ancestry, not runtime dependencies. QIDI Studio and OrcaSlicer are siblings. Flash Studio Desktop was formerly Orca-Flashforge.

```mermaid
flowchart LR
  n_prusa["PrusaSlicer"]
  n_bambu["Bambu Studio"]
  n_orca["Stock OrcaSlicer"]
  n_qidi["QIDI Studio"]
  n_snapmaker["Snapmaker Orca"]
  n_elegoo["ELEGOO Slicer"]
  n_flash["Flash Studio Desktop"]
  n_creality["Creality Print"]
  n_anycubic["Anycubic Slicer Next"]
  n_prusa -->|"Fork"| n_bambu
  n_bambu -->|"Fork"| n_orca
  n_bambu -->|"Fork"| n_qidi
  n_orca -->|"Fork"| n_snapmaker
  n_orca -->|"Fork"| n_elegoo
  n_orca -->|"Fork"| n_flash
  n_orca -->|"Fork"| n_creality
  n_orca -->|"Fork"| n_anycubic
```

[All views](../../README.md)
