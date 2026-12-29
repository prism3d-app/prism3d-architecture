<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Reference data versus inventory

Filament in Workshop and standalone Filament read a local snapshot. Only Filament writes workshop spools, places and usage. A linked spool keeps its own copy and overrides. Custom spools never become catalog entries.

```mermaid
flowchart TB
  n_bundle["Bundled filament catalog"]
  n_filamentUI["Filament app"]
  n_client["Filament API client"]
  n_filament["Filament"]
  n_snapshot["Read-only catalog"]
  n_inventory["Workshop inventory"]
  n_bundle -->|"Verify and open in memory"| n_snapshot
  n_filament -->|"Query reference data"| n_snapshot
  n_filamentUI -->|"Inventory operations"| n_filament
  n_client -->|"Scoped v1 API"| n_filament
  n_filament -->|"Owns"| n_inventory
```

[All views](../../README.md)
