# Contributing an architecture change

Start with the [shared principles](docs/principles.md). Use a GitHub
Initiative for a cross-repository outcome and link the owning epics. File
implementation work in the repository that will ship it. Use the
[Prism3D Project](https://github.com/orgs/prism3d-app/projects/1) for status.

## Architecture review

Use the [system guide](docs/ecosystem.md) to identify owners. Compare the
[Today](README.md#today) and [Target](README.md#target) views before deciding
where to change the system. A target describes intent, not permission to
start paused work or a claim that a package is available.

| What changes? | Where to review it |
| --- | --- |
| An implementation detail with the same contract and ownership | The owning repo. Follow its instructions and tests. No central PR is needed. |
| A lasting decision inside one product | Its local ADRs. Link the relevant ecosystem view; don't copy it. |
| A service boundary, data owner, shared protocol, trust grant, execution location or distribution policy | Before implementation, propose the change here with the affected owners. Link the existing [decision](docs/adr/README.md) or write one for a new decision. Update affected Target views and agree on compatibility, refusal and rollout. |
| An implementation lands or a diagram is wrong | Correct Today with a link to the merged implementation or other verifiable evidence. Regenerate affected views. Don't change Target just to match an accidental implementation. |

For example, changing the catalog collector's retry logic is local. Changing
the published schema affects the [producer and the image reader](docs/catalog.md).
Coordinate the consumer check and producer release before changing the format.
Likewise, adding a worker import changes the host's trust boundary even if the
application UI looks identical.

**In an implementation PR**, identify the affected contract and consumers,
link the decision and model PR where applicable, and give evidence of both
success and refusal or recovery. If the change implements an existing
decision, link it rather than proposing it again. If the model is unaffected,
say why. Keep credentials, private paths and restricted evidence in the
owning repository; publish only the public interface here.

**In every repository**, link this guide from contributor documentation and
`AGENTS.md`. Keep local build commands, tests and approvals local. These are
documentation links, not a dependency on this checkout or a live GitHub
connection. If a cross-repository decision is missing, ask its owners
instead of inferring approval from a diagram.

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
