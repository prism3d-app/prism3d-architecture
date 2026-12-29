<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Look up a color in one workshop

A catalog:read token permits this read, not an inventory change. Two installations with the same catalog may return different counts. No registry or maker is contacted for this lookup.

```mermaid
sequenceDiagram
  autonumber
  participant n_client as Filament API client
  participant n_filament as Filament
  participant n_snapshot as Read-only catalog
  participant n_inventory as Workshop inventory
  n_client->>n_filament: Request color
  n_filament->>n_filament: Check catalog:read
  n_filament->>n_snapshot: Resolve color ID
  n_snapshot-->>n_filament: Color and material
  n_filament->>n_inventory: Count owned spools
  n_inventory-->>n_filament: Local count
  n_filament-->>n_client: Color and count
```

[All views](../../README.md)
