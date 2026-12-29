<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Standalone Filament

This is an alternative installation, not a client of the Workshop process. The same Filament module uses local sign-in, separate databases and the same read-only catalog. No printer sessions or Projects service are required.

```mermaid
flowchart TB
  n_standalone["Standalone Filament"]
  n_host["Host"]
  n_accessDB["Profiles and grants"]
  n_filament["Filament"]
  n_inventory["Workshop inventory"]
  n_snapshot["Read-only catalog"]
  n_standalone -->|"Local identity"| n_host
  n_host -->|"Owns"| n_accessDB
  n_standalone -->|"Inventory module"| n_filament
  n_host -->|"Grants"| n_filament
  n_filament -->|"Owns"| n_inventory
  n_filament -->|"Query reference data"| n_snapshot
```

[All views](../../README.md)
