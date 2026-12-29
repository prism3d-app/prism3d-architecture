<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: From saved artifact to confirmed dispatch

Saving does not queue a print. The submitter must separately confirm the exact job and printer. A missing grant, changed input or failed readiness check stops dispatch. Only Machines communicates with the printer.

```mermaid
sequenceDiagram
  autonumber
  participant n_user as Workshop user
  participant n_projects as Projects service
  participant n_production as Production
  participant n_machines as Machines
  participant n_printer as FDM printers
  n_user->>n_projects: Save a slice
  n_projects->>n_projects: Validate and store
  n_user->>n_production: Submit a job
  n_production-->>n_projects: Protect exact input
  n_production->>n_machines: Check readiness
  n_user->>n_production: Confirm dispatch
  n_production->>n_machines: Offer confirmation
  n_machines->>n_machines: Recheck authority
  n_machines->>n_printer: Dispatch
```

[All views](../../README.md)
