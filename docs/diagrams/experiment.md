<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Stock Orca U1 test harness

prism3d-slicer owns the frozen build. The Prism3D test page checks local exports against its own pins. This is not a product route. Stock Orca produced G-code, but toolpaths diverged and large jobs timed out.

```mermaid
flowchart TB
  n_fixture["Synthetic STL or 3MF"]
  n_standaloneBuild["Standalone Orca build"]
  n_proofHarness["Prism3D test page"]
  n_proofCheck["Slicer CI check"]
  n_proofPins["App fixture digests"]
  n_proof["Stock Orca U1 proof"]
  n_sample["Test G-code"]
  n_fixture -->|"Test input"| n_proofHarness
  n_standaloneBuild -->|"Local WASM and glue"| n_proofHarness
  n_standaloneBuild -->|"Verify build locks"| n_proofCheck
  n_proofHarness -->|"Checks before use"| n_proofPins
  n_proofHarness -->|"Checked triangles"| n_proof
  n_proof -->|"Exports locally"| n_sample
```

[All views](../../README.md)
