<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Evaluate independently editable bodies

The caller keeps the sources and history. The SDK evaluates only the requested operations, checks the result and returns it to the caller. Adapters illustrate choices by capability, not available packages.

```mermaid
flowchart TB
  n_geometry["CAD session"]
  n_consumer["Standalone caller"]
  n_cadSdk["Prism CAD SDK"]
  n_solidAdapter["Solid adapter"]
  n_meshAdapter["Mesh adapter"]
  n_alternateAdapter["Alternative adapter (optional)"]
  n_evaluation["Geometry and provenance"]
  n_geometry -->|"Selected inputs and recipe"| n_cadSdk
  n_consumer -->|"Same public contract"| n_cadSdk
  n_cadSdk -->|"Solid operations"| n_solidAdapter
  n_cadSdk -->|"Mesh composition"| n_meshAdapter
  n_cadSdk -->|"Qualified capability"| n_alternateAdapter
  n_solidAdapter -->|"Solid result"| n_evaluation
  n_meshAdapter -->|"Mesh result"| n_evaluation
  n_alternateAdapter -->|"Same result contract"| n_evaluation
```

[All views](../../README.md)
