<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: From catalog release to image

The catalog publishes a versioned artifact. The application build selects a reviewed tag and digest, not latest. It verifies the payload and schema before bundling. JSON-LD exports serve other readers. A new catalog release does not update a running workshop.

```mermaid
flowchart TB
  n_reference["catalog.db"]
  n_pin["Reviewed catalog pin"]
  n_publish["Catalog publisher"]
  n_oci["GHCR catalog artifact"]
  n_exports["JSON-LD exports"]
  n_imageBuild["Prism3D image build"]
  n_bundle["Bundled filament catalog"]
  n_reference -->|"One tagged snapshot"| n_publish
  n_publish -->|"Versioned OCI artifact"| n_oci
  n_oci -->|"Index and brands"| n_exports
  n_oci -->|"SQLite and manifest"| n_imageBuild
  n_pin -->|"Tag and digest"| n_imageBuild
  n_imageBuild -->|"Checked data and credits"| n_bundle
```

[All views](../../README.md)
