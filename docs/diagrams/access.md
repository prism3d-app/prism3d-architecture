<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Access to a private Library file

Bundled API success path. Caddy discards caller-supplied identity before checking the Host session. Projects must still authorize the requested revision. Missing authority stops the read before any object access.

```mermaid
sequenceDiagram
  autonumber
  participant n_user as Workshop user
  participant n_proxy as Caddy
  participant n_host as Host
  participant n_projects as Projects service
  participant n_storage as Storage
  n_user->>n_proxy: Request revision
  n_proxy->>n_host: Verify session
  n_host-->>n_proxy: Profile and role
  n_proxy->>n_projects: Forward without cookie
  n_projects->>n_projects: Check file access
  n_projects->>n_storage: Read managed object
  n_storage-->>n_projects: Object bytes
  n_projects-->>n_proxy: Verified file
  n_proxy-->>n_user: Download
```

[All views](../../README.md)
