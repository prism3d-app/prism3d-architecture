<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Qualification for one build and target

Compare each candidate to its own native reference. A report is evidence, not a release or permission to run. An unexplained difference or resource failure blocks that combination.

```mermaid
flowchart TB
  n_inputs["Pinned source and presets"]
  n_native["Native reference"]
  n_browser["Browser candidate"]
  n_compare["Differential tests"]
  n_limits["Resource and recovery tests"]
  n_evidence["Qualification report"]
  n_inputs -->|"Independent path"| n_native
  n_inputs -->|"Adapter build"| n_browser
  n_native -->|"Reference output"| n_compare
  n_browser -->|"Same fixture"| n_compare
  n_browser -->|"Large jobs"| n_limits
  n_compare -->|"Toolpath differences"| n_evidence
  n_limits -->|"Measured bounds"| n_evidence
```

[All views](../../README.md)
