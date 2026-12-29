<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Independent printer fixtures

Examples of qualification inputs, not a compatibility list. The same U1 plate exercises two engines. Each uses its own profiles and native reference. One passing result cannot stand in for the other.

```mermaid
flowchart LR
  n_u1["Snapmaker U1 plate"]
  n_centauri["Centauri Carbon plates"]
  n_h3c["Bambu H3C plate"]
  n_prusaPlate["Prusa test plates"]
  n_orca["Stock OrcaSlicer"]
  n_snapmaker["Snapmaker Orca"]
  n_elegoo["ELEGOO Slicer"]
  n_bambu["Bambu Studio"]
  n_prusa["PrusaSlicer"]
  n_u1 -->|"Stock presets"| n_orca
  n_u1 -->|"Vendor presets"| n_snapmaker
  n_centauri -->|"Carbon and Carbon 2"| n_elegoo
  n_h3c -->|"Sliced 3MF"| n_bambu
  n_prusaPlate -->|"G-code and BGCODE"| n_prusa
```

[All views](../../README.md)
