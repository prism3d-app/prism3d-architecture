<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Hardware sources and review

This is the intended collection and review workflow. Collection reads documents that makers publish, where robots.txt and reviewed terms allow it. Contributors add what it cannot reach, and a reseller that allows reading may seed a value once at third-party grade. A scheduled run rechecks official sources. Every value carries a graded source. Pinned slicer profiles only compare and find gaps. A disagreement is published as a conflict, not merged. Material guidance refers to Filament catalog type IDs. No preset, texture or bed model is copied.

```mermaid
flowchart TB
  n_profiles["Pinned slicer profiles"]
  n_makers["Makers"]
  n_resellers["Resellers"]
  n_hardwareAccess["Robots and terms record"]
  n_oci["GHCR catalog artifact"]
  n_contributors["Contributors"]
  n_hardwareCollect["Hardware collection"]
  n_hardwareReview["Reviewed hardware change"]
  n_hardwareReference["Hardware records"]
  n_hardwareConflicts["Published conflicts"]
  n_profiles -->|"Comparisons and gaps"| n_hardwareCollect
  n_makers -->|"Documents, where allowed"| n_hardwareCollect
  n_resellers -->|"Seed values, read once"| n_hardwareCollect
  n_hardwareAccess -->|"Which sites may be read"| n_hardwareCollect
  n_oci -->|"Material type IDs"| n_hardwareCollect
  n_contributors -->|"Entries with a graded source"| n_hardwareReview
  n_hardwareCollect -->|"Extracted values and lineage"| n_hardwareReview
  n_hardwareReview -->|"Git revision"| n_hardwareReference
  n_hardwareReview -->|"Held-back values"| n_hardwareConflicts
```

[All views](../../README.md)
