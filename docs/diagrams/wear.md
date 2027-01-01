<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Filament evidence for nozzle wear

Successful path for a recorded print. Filament keeps the catalog answer with the usage it attributes, so a later catalog or spool change does not alter it. The read covers one recorded machine and job, never the current holder. It returns no stock or tag data and gives no printer control. Unknown evidence, no Filament module and an unavailable owner stay distinct, and none of them shows that filament is not abrasive.

```mermaid
sequenceDiagram
  autonumber
  participant n_host as Host
  participant n_machines as Machines
  participant n_filament as Filament
  n_host->>n_machines: Bind read-only access
  n_machines->>n_filament: Report usage
  n_filament->>n_filament: Keep answer and basis
  n_machines->>n_filament: Read one recorded job
  n_filament->>n_filament: Check binding
  n_filament-->>n_machines: Evidence per usage fact
  n_machines->>n_machines: Account for wear
```

[All views](../../README.md)
