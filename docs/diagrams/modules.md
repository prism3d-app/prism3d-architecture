<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Modules and optional integrations

Workshop hosts Machines, Filament, Host and the optional read-only Production queue. The separate Projects process can use search providers for Discover. Model-provider configuration belongs to Host. Neither search nor AI is required to run a workshop.

```mermaid
flowchart LR
  n_server["Workshop process"]
  n_projectServer["Projects process"]
  n_host["Host"]
  n_machines["Machines"]
  n_filament["Filament"]
  n_queue["Production queue (optional)"]
  n_projects["Projects service"]
  n_ai["AI providers (optional)"]
  n_search["Search providers (optional)"]
  n_server -->|"Sign-in and grants"| n_host
  n_server -->|"Equipment"| n_machines
  n_server -->|"Bundled inventory"| n_filament
  n_server -->|"Workflow profile only"| n_queue
  n_host -->|"Configured model"| n_ai
  n_projectServer -->|"Library"| n_projects
  n_projects -->|"Discover listings"| n_search
```

[All views](../../README.md)
