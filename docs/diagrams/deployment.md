<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Bundled deployment

The Workshop and Projects processes are separate today. Caddy publishes one entry point. The two private interfaces are not browser routes. Omitting Projects removes that process and its integrations.

```mermaid
flowchart TB
  n_compose["Compose or Helm"]
  n_workshop["Workshop bundle"]
  n_proxy["Caddy"]
  n_server["Workshop process"]
  n_projectServer["Projects process"]
  n_compose -->|"Deploys"| n_workshop
  n_workshop -->|"Public entry"| n_proxy
  n_proxy -->|"Host and workshop APIs"| n_server
  n_proxy -->|"Admitted Workspace routes"| n_projectServer
  n_server -->|"Private staging interface"| n_projectServer
  n_projectServer -->|"Check connected targets"| n_server
```

[All views](../../README.md)
