<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Stock Orca U1 test harness

This offline experiment has no product route. It produced G-code, but native and browser toolpaths diverged and large jobs timed out. The test does not qualify an engine or exercise a manufacturer fork.

```mermaid
flowchart TB
  n_fixture["Synthetic STL or 3MF"]
  n_proofHarness["Browser test harness"]
  n_proof["Stock Orca U1 proof"]
  n_sample["Test G-code"]
  n_fixture -->|"Test input"| n_proofHarness
  n_proofHarness -->|"Checked triangles"| n_proof
  n_proof -->|"Exports locally"| n_sample
```

[All views](../../README.md)
