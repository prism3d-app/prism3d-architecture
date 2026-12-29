<!-- Generated from architecture/. Do not edit this page directly. -->

# Proposed: qualification for one build and target

Compare each candidate to its own native reference. A report is evidence, not a release or permission to run. An unexplained difference or resource failure blocks that combination.

```mermaid
flowchart TB
  n_inputs["Pinned source and presets (proposed)"]
  n_native["Native reference (proposed)"]
  n_browser["Browser candidate (proposed)"]
  n_compare["Differential tests (proposed)"]
  n_limits["Resource and recovery tests (proposed)"]
  n_evidence["Qualification report (proposed)"]
  n_inputs -->|"Independent path"| n_native
  n_inputs -->|"Adapter build"| n_browser
  n_native -->|"Reference output"| n_compare
  n_browser -->|"Same fixture"| n_compare
  n_browser -->|"Large jobs"| n_limits
  n_compare -->|"Toolpath differences"| n_evidence
  n_limits -->|"Measured bounds"| n_evidence
```

[All views](../../README.md)
