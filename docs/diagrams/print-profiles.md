<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Profile defaults before engine installation

Manufacturers supply generic defaults. The catalog checks user contributions against both catalogs. Slicer owns setup selection and starts with the generic default unless the person chooses a specific profile. Neither kind qualifies an engine.

```mermaid
flowchart TB
  n_profiles["Pinned slicer profiles"]
  n_hardwareRelease["GHCR hardware artifact"]
  n_oci["GHCR catalog artifact"]
  n_contributors["Contributors"]
  n_profileReview["Generic default review"]
  n_specificReview["Specific profile review"]
  n_profileRelease["Versioned print profiles"]
  n_profileBundle["Bundled profiles"]
  n_slicer["Slicer editor"]
  n_profiles -->|"Manufacturer presets and terms"| n_profileReview
  n_hardwareRelease -->|"Printer IDs"| n_profileReview
  n_oci -->|"Material type IDs"| n_profileReview
  n_hardwareRelease -->|"Exact hardware and fit"| n_specificReview
  n_oci -->|"Filament product IDs"| n_specificReview
  n_contributors -->|"Setup, settings and credit"| n_specificReview
  n_profileReview -->|"Generic defaults"| n_profileRelease
  n_specificReview -->|"Optional specific profiles"| n_profileRelease
  n_profileRelease -->|"Reviewed digest"| n_profileBundle
  n_profileBundle -->|"Offline profile data"| n_slicer
```

[All views](../../README.md)
