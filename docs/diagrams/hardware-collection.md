<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Hardware sources and review

A person curates each identity and its aliases. Pinned slicer profiles supply candidates; maker evidence outranks them. A disagreement is published as a conflict, not merged. Material guidance refers to Filament catalog type IDs. No preset, texture or bed model is copied.

```mermaid
flowchart TB
  n_profiles["Pinned slicer profiles"]
  n_makers["Makers"]
  n_hardwareIdentity["Curated hardware identities"]
  n_oci["GHCR catalog artifact"]
  n_hardwareCollect["Hardware collection"]
  n_hardwareReview["Reviewed hardware change"]
  n_hardwareReference["Hardware records"]
  n_hardwareConflicts["Published conflicts"]
  n_profiles -->|"Candidate facts"| n_hardwareCollect
  n_makers -->|"Hashed, dated evidence"| n_hardwareCollect
  n_hardwareIdentity -->|"Stable IDs and aliases"| n_hardwareCollect
  n_oci -->|"Material type IDs"| n_hardwareCollect
  n_hardwareCollect -->|"Values and lineage"| n_hardwareReview
  n_hardwareReview -->|"Git revision"| n_hardwareReference
  n_hardwareReview -->|"Held-back values"| n_hardwareConflicts
```

[All views](../../README.md)
