<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Identity and local authority

The Host owns profiles, sessions and local grants. Local passkeys need no external provider. Direct providers are optional; hosted approvals are off by default and require a separately configured broker for Workshop. The broker does not proxy workshop traffic. An external proof does not grant membership, printer authority or a public creator identity.

```mermaid
flowchart TB
  n_user["Workshop user"]
  n_host["Host"]
  n_identity["Hosted Identity (optional)"]
  n_accessDB["Profiles and grants"]
  n_providers["Sign-in providers (optional)"]
  n_user -->|"Local sign-in"| n_host
  n_host -->|"Outbound approval exchange"| n_identity
  n_host -->|"Direct sign-in"| n_providers
  n_identity -->|"Google or GitHub"| n_providers
  n_host -->|"Owns"| n_accessDB
```

[All views](../../README.md)
