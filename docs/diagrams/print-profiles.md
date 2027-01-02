<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Profile defaults before engine installation

The proposed catalog supplies reviewed defaults for both shells. Hardware and filament supply identities, not print settings. An adapter still validates the exact native profiles before execution.

```mermaid
flowchart TB
  n_profiles["Pinned slicer profiles"]
  n_hardwareRelease["GHCR hardware artifact"]
  n_oci["GHCR catalog artifact"]
  n_profileReview["Print profile review"]
  n_profileRelease["Versioned print profiles"]
  n_profileBundle["Bundled defaults"]
  n_slicer["Slicer editor"]
  n_profiles -->|"Native presets and terms"| n_profileReview
  n_hardwareRelease -->|"Hardware IDs"| n_profileReview
  n_oci -->|"Material type IDs"| n_profileReview
  n_profileReview -->|"Cleared data and credits"| n_profileRelease
  n_profileRelease -->|"Reviewed digest"| n_profileBundle
  n_profileBundle -->|"Offline defaults"| n_slicer
```

[All views](../../README.md)
