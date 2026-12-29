<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Stock Orca U1 test harness

The developer test page in prism3d uses its own local build. Separately, prism3d-slicer checks the same standard worker digests. Neither path is a product route. Stock Orca produced G-code, but toolpaths diverged and large jobs timed out.

```mermaid
flowchart TB
  n_fixture["Synthetic STL or 3MF"]
  n_proofBuild["In-tree Orca build"]
  n_standaloneBuild["Standalone Orca build"]
  n_proofHarness["Prism3D test page"]
  n_proofCheck["Slicer CI check"]
  n_proof["Stock Orca U1 proof"]
  n_proofPins["Expected worker digests"]
  n_sample["Test G-code"]
  n_fixture -->|"Test input"| n_proofHarness
  n_proofBuild -->|"Local WASM and glue"| n_proofHarness
  n_standaloneBuild -->|"Independent build"| n_proofCheck
  n_proofHarness -->|"Checks local files"| n_proofPins
  n_proofCheck -->|"Checks same pins"| n_proofPins
  n_proofHarness -->|"Checked triangles"| n_proof
  n_proof -->|"Exports locally"| n_sample
```

[All views](../../README.md)
