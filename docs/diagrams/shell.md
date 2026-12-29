<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Shell, Settings and published Help

The release supplies app manifests. Settings edits owner configuration and has no database. App-owned Help content feeds both local Help and the public site. A workshop does not need the site to read its guides.

```mermaid
flowchart TB
  n_app["Prism3D"]
  n_pages["App help sources"]
  n_shell["Release shell"]
  n_site["prism3d.app"]
  n_settings["Settings"]
  n_help["Help"]
  n_host["Host"]
  n_app -->|"Mounts chosen apps"| n_shell
  n_shell -->|"Contributed sections"| n_settings
  n_settings -->|"Shared configuration"| n_host
  n_shell -->|"Local guides"| n_help
  n_pages -->|"Bundled pages"| n_help
  n_pages -->|"Published guides"| n_site
```

[All views](../../README.md)
