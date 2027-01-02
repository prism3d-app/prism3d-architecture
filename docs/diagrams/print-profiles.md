<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Profile defaults before engine installation

Hardware sets the printer inventory. Printer maker defaults and model-independent filament maker recommendations retain their sources. Community alternatives never replace defaults. Slicer owns selection and can show every applicable license offline. No profile qualifies an engine.

```mermaid
flowchart TB
  n_profiles["Pinned slicer profiles"]
  n_filamentPresets["Filament maker profiles"]
  n_hardwareRelease["GHCR hardware artifact"]
  n_oci["GHCR catalog artifact"]
  n_contributors["Contributors"]
  n_profileReview["Generic default review"]
  n_specificReview["Specific profile review"]
  n_makerSettings["Reviewed maker settings"]
  n_profileCompiler["Profile release compiler"]
  n_profileRelease["SQLite profiles on GHCR"]
  n_profileBundle["Bundled profiles"]
  n_slicer["Slicer editor"]
  n_profiles -->|"Printer maker defaults"| n_profileReview
  n_filamentPresets -->|"Product recommendations"| n_profileReview
  n_hardwareRelease -->|"Printer IDs"| n_profileReview
  n_oci -->|"Material and product IDs"| n_profileReview
  n_hardwareRelease -->|"Exact hardware and fit"| n_specificReview
  n_oci -->|"Filament product IDs"| n_specificReview
  n_contributors -->|"TOML, sources and terms"| n_specificReview
  n_profileReview -->|"Values, origins and terms"| n_makerSettings
  n_specificReview -->|"Optional specific profiles"| n_profileCompiler
  n_makerSettings -->|"Manufacturer defaults"| n_profileCompiler
  n_profileCompiler -->|"Profiles, credits and licenses"| n_profileRelease
  n_profileRelease -->|"Reviewed digest"| n_profileBundle
  n_profileBundle -->|"Offline settings and terms"| n_slicer
```

[All views](../../README.md)
