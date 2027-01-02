<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Workshop data owners

Each installed owner has its own SQLite file or PostgreSQL database. Access checks and material facts cross contracts, never shared tables. Machines can read the material evidence Filament kept for one recorded job, but nothing uses it for wear yet. Production exposes a read-only queue in the workflow profile, not dispatch.

```mermaid
flowchart TB
  n_queue["Production queue (optional)"]
  n_host["Host"]
  n_productionDB["Requests and reservations"]
  n_machines["Machines"]
  n_accessDB["Profiles and grants"]
  n_filament["Filament"]
  n_machineDB["Equipment and jobs"]
  n_inventory["Workshop inventory"]
  n_host -->|"Grants"| n_machines
  n_host -->|"Grants"| n_filament
  n_machines -->|"Material and usage facts"| n_filament
  n_filament -->|"Kept evidence for one job"| n_machines
  n_queue -->|"Check viewer access"| n_host
  n_host -->|"Owns"| n_accessDB
  n_machines -->|"Owns"| n_machineDB
  n_filament -->|"Owns"| n_inventory
  n_queue -->|"Reads queue"| n_productionDB
```

[All views](../../README.md)
