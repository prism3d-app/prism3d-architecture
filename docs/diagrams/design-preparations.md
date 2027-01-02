<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Contribute a preparation for one design release

Optional Discover sharing is separate from the curated profile catalog. The contributor and designer keep separate credits. Downloading a copy never applies a profile, starts a print or shares later edits.

```mermaid
flowchart TB
  n_slicer["Slicer editor"]
  n_designRelease["Exact design release"]
  n_profileLibrary["Library profile revisions"]
  n_preparation["Design preparation"]
  n_discoverProfiles["Discover contributions"]
  n_slicer -->|"Save a private copy"| n_profileLibrary
  n_profileLibrary -->|"Pinned profiles and edits"| n_preparation
  n_designRelease -->|"Revision and part IDs"| n_preparation
  n_preparation -->|"Explicit publication"| n_discoverProfiles
  n_discoverProfiles -->|"Import for review"| n_profileLibrary
```

[All views](../../README.md)
