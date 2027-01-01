<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: From published hardware data to the Slicer editor

The catalog publishes a versioned OCI artifact to GHCR. App maintainers regenerate and review a JSON projection from a pinned release; Slicer builds bundle the committed JSON. The editor uses it offline for printer, plate and nozzle selection, scaled bed display, fit warnings and Arrange where geometry is known. Choosing hardware does not move parts, check a connected printer or qualify an engine. This path is verified on source main, not claimed for every published app package.

```mermaid
flowchart TB
  n_hardwareReference["Hardware records"]
  n_hardwarePin["Reviewed hardware pin"]
  n_hardwareRelease["GHCR hardware artifact"]
  n_hardwareRegenerate["Projection regeneration"]
  n_hardwareBundle["Bundled JSON projection"]
  n_slicer["Slicer editor"]
  n_hardwareReference -->|"Versioned OCI artifact"| n_hardwareRelease
  n_hardwareRelease -->|"Database and manifest"| n_hardwareRegenerate
  n_hardwarePin -->|"Tag and digest"| n_hardwareRegenerate
  n_hardwareRegenerate -->|"Checked data and credits"| n_hardwareBundle
  n_hardwareBundle -->|"Offline setup and geometry"| n_slicer
```

[All views](../../README.md)
