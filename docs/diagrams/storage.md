<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Projects data and managed storage

Projects authorizes logical revisions. Storage manages immutable bytes and its own registry, not the filament catalog. The optional job queue has a separate database. Local files and S3 are destinations, not metadata stores.

```mermaid
flowchart TB
  n_projectServer["Projects process"]
  n_projects["Projects service"]
  n_storage["Storage"]
  n_jobs["Server slicer jobs (optional)"]
  n_revisionDB["Library revisions"]
  n_registry["Storage registry"]
  n_destinations["Local files or S3"]
  n_jobDB["Server job state"]
  n_projectServer -->|"Library"| n_projects
  n_projectServer -->|"Managed bytes"| n_storage
  n_projects -->|"Object contract"| n_storage
  n_projectServer -->|"Optional queue"| n_jobs
  n_projects -->|"Schedules jobs"| n_jobs
  n_projects -->|"Owns"| n_revisionDB
  n_storage -->|"Owns"| n_registry
  n_storage -->|"Manages bytes"| n_destinations
  n_jobs -->|"Owns"| n_jobDB
```

[All views](../../README.md)
