# Contributing an architecture change

Start with the [shared principles](docs/principles.md). Use a GitHub
Initiative for a cross-repository outcome and link the owning epics. File
implementation work in the repository that will ship it. Use the
[Prism3D Project](https://github.com/orgs/prism3d-app/projects/1) for status.

## Change the model

1. Read the relevant [decisions](docs/adr/README.md). A change in ownership,
   public contracts, execution location or trust needs a decision review,
   not just a new arrow.
2. Use Bun 1.4.4 for dependencies, scripts and tests. Keep Node 24.22.1 on
   `PATH` for the LikeC4 CLI. Run `bun install --frozen-lockfile --ignore-scripts`.
   No credentials, other repositories or running Prism3D services are required.
3. Edit the [model and named views](architecture/). Reuse the shared
   [specification](architecture/specification.c4) and existing element IDs.
   Keep view IDs stable: they name the Markdown files. Put the current
   implementation and target design in separate views. Label test-only
   paths explicitly. Leave release timing and backlog status in GitHub.
4. Run `bun run generate` and review the README and `docs/diagrams/` diff.
   Run `bun run check` and `bun run build`. Commit source and generated
   Markdown together. Do not commit the static site in `dist/`.
5. Open the Markdown files on the PR branch in GitHub light and dark mode.
   Check that labels fit, arrows point the right way, and the target
   state cannot be mistaken for the current one. Link the initiative and
   explain the change in the PR. No deployment is needed.

## Export conventions

Use flat, named views, each with a title and plain-text description. The
`index` view appears in the README. Other views produce one page each.
Use `views 'Today / Topic'` or `views 'Target / Topic'` for every other view.
The README groups links by perspective and topic in model order within each topic.
Keep a topic's views together. The [slicing views](architecture/slicing-views.c4)
are separate from their definitions; smaller topics keep both in one file.
Use short one-line labels, directed relationships and `variant sequence`
for ordered messages. Use `<-` for a reply. The exporter reads LikeC4's
computed step order, not its diagram layout. It does not translate layout
styling, nested groups or parallel steps; extend the renderer and tests
before using richer notation.

For example, clarifying the handoff of an immutable plate changes one
relationship in `architecture/slicing.c4`:

```diff
-  app -> sdk 'One prepared plate'
+  app -> sdk 'One immutable plate'
```

After `bun run generate`, the [target view](docs/diagrams/target.md) changes
at the corresponding arrow, without modifying the experiment or sequence:

```diff
-  n_app -->|"One prepared plate"| n_sdk
+  n_app -->|"One immutable plate"| n_sdk
```

CI validates the model, checks for missing, changed and orphaned generated
pages, tests local document references and builds the static viewer. These
checks cannot prove that a product implements the drawing. Link to the
owning repository's tests or evidence when changing an implementation claim.

By contributing, you agree to the [license for the files you change](NOTICE.md).
