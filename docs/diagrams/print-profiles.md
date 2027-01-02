<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Profile defaults before engine installation

Start with printer maker defaults for generic materials. A filament maker can also supply product settings independent of a printer model. Preserve both sources when combining them. Contributions remain separate. Slicer owns selection; no profile qualifies an engine.

```mermaid
flowchart TB
  n_profiles["Pinned slicer profiles"]
  n_filamentPresets["Filament maker profiles"]
  n_hardwareRelease["GHCR hardware artifact"]
  n_oci["GHCR catalog artifact"]
  n_contributors["Contributors"]
  n_profileReview["Generic default review"]
  n_specificReview["Specific profile review"]
  n_profileRelease["SQLite profiles on GHCR"]
  n_profileBundle["Bundled profiles"]
  n_slicer["Slicer editor"]
  n_profiles -->|"Printer maker defaults"| n_profileReview
  n_filamentPresets -->|"Product recommendations"| n_profileReview
  n_hardwareRelease -->|"Printer IDs"| n_profileReview
  n_oci -->|"Material and product IDs"| n_profileReview
  n_hardwareRelease -->|"Exact hardware and fit"| n_specificReview
  n_oci -->|"Filament product IDs"| n_specificReview
  n_contributors -->|"Setup, settings and credit"| n_specificReview
  n_profileReview -->|"Generic defaults"| n_profileRelease
  n_specificReview -->|"Optional specific profiles"| n_profileRelease
  n_profileRelease -->|"Reviewed digest"| n_profileBundle
  n_profileBundle -->|"Offline profile data"| n_slicer
```

[All views](../../README.md)
