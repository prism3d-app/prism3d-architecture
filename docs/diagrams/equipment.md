<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Printer sessions and inventory facts

Only Machines owns printer sessions. A connected target check is not a print command. Material and usage records flow to Filament, which owns stock. Filament can return the evidence it kept for one recorded job, not stock or tag data. Home Assistant power and place bindings have distinct permissions. Printer details use a separate build-time OFDB extract.

```mermaid
flowchart TB
  n_printersUI["Printers"]
  n_jobs["Server slicer jobs (optional)"]
  n_ofdb["Open Filament Database"]
  n_printerData["Printer detail data"]
  n_machines["Machines"]
  n_printer["FDM printers"]
  n_filament["Filament"]
  n_assistant["Home Assistant (optional)"]
  n_printersUI -->|"Authorized operations"| n_machines
  n_jobs -->|"Optional target check"| n_machines
  n_machines -->|"One session per printer"| n_printer
  n_machines -->|"Bound power controls"| n_assistant
  n_machines -->|"Material and usage facts"| n_filament
  n_filament -->|"Kept evidence for one job"| n_machines
  n_filament -->|"Bound place readings"| n_assistant
  n_ofdb -->|"Separate build input"| n_printerData
  n_printerData -->|"Printer details"| n_machines
```

[All views](../../README.md)
