<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: From hardware release to a chosen setup

A release is published to GHCR as a versioned OCI artifact. The application build selects a reviewed tag and digest and bundles it. The installation reads it as it reads the Filament catalog. Slicer offers printers and the parts that fit them offline in both shells, and chooses which source grades to accept. A reading from Machines is compared with the selection, never written into it. Engine presets and their qualification are separate.

```mermaid
flowchart TB
  n_hardwareReference["Hardware records"]
  n_hardwarePin["Reviewed hardware pin"]
  n_machines["Machines"]
  n_hardwareRelease["GHCR hardware artifact"]
  n_imageBuild["Prism3D image build"]
  n_hardwareBundle["Bundled hardware catalog"]
  n_slicer["Slicer editor"]
  n_hardwareReference -->|"Versioned OCI artifact"| n_hardwareRelease
  n_hardwareRelease -->|"Database and manifest"| n_imageBuild
  n_hardwarePin -->|"Tag and digest"| n_imageBuild
  n_imageBuild -->|"Checked data and credits"| n_hardwareBundle
  n_hardwareBundle -->|"Printers and their parts"| n_slicer
  n_machines -->|"Observed setup"| n_slicer
```

[All views](../../README.md)
