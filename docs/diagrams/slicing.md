<!-- Generated from architecture/. Do not edit this page directly. -->

# Today: Plate editing and optional server jobs

The browser edits plates and previews toolpaths. Projects runs the optional server queue. A default installation has no command-line slicer. Both shells can store personal browser-engine preferences but supply no production browser engine provider. Missing tools do not disable the Library or trigger an upload.

```mermaid
flowchart TB
  n_user["Workshop user"]
  n_slicer["Slicer editor"]
  n_viewport["Shared 3D viewport"]
  n_projects["Projects service"]
  n_jobs["Server slicer jobs (optional)"]
  n_nativeTool["Verified native tool (optional)"]
  n_user -->|"Prepares a plate"| n_slicer
  n_slicer -->|"Render plate and preview"| n_viewport
  n_slicer -->|"Open revisions and save 3MF"| n_projects
  n_slicer -->|"Explicit server choice"| n_jobs
  n_projects -->|"Schedules jobs"| n_jobs
  n_jobs -->|"Only if configured"| n_nativeTool
```

[All views](../../README.md)
