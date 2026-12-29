<!-- Generated from architecture/. Do not edit this page directly. -->

# Target: Release composition

The target is one application process per release, not one server per module. Observations and the Automations worker are not active in the current packages. Supervisor packaging is a target distinct from connecting Home Assistant as a device provider.

```mermaid
flowchart TB
  n_compose["Compose or Helm"]
  n_supervisor["Supervisor App"]
  n_release["One process per release"]
  n_host["Host"]
  n_domains["Selected domain modules"]
  n_observations["Observations owner"]
  n_automations["Automations worker"]
  n_compose -->|"Deploys"| n_release
  n_supervisor -->|"Ingress"| n_release
  n_release -->|"Local authority"| n_host
  n_release -->|"In-process contracts"| n_domains
  n_domains -->|"Sampled measurements"| n_observations
  n_domains -->|"Registered triggers"| n_automations
```

[All views](../../README.md)
