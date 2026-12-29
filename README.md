# Prism3D architecture

How the Prism3D repositories work together. Start with the
[browser-first slicing initiative](https://github.com/prism3d-app/prism3d-architecture/issues/1).
These views distinguish what runs today from what we propose to build.
They are not a catalog of supported printers or engines.

<!-- BEGIN generated views -->
## Current: the stock U1 experiment

The plate editor exists. The offline proof is a test path, not a selectable production engine. Native and browser toolpaths diverged and large jobs timed out. No manufacturer build was tested.

```mermaid
flowchart TB
  n_user["Workshop user"]
  n_app["Prism3D (implemented)"]
  n_proof["Stock Orca U1 proof (experimental)"]
  n_sample["Test G-code (experimental)"]
  n_user -->|"Prepares a plate"| n_app
  n_app -->|"Test only: checked triangles"| n_proof
  n_proof -->|"Exports locally"| n_sample
```

## Explore the model

- [Deferred: four expansion candidates](docs/diagrams/expansion.md)
- [Proposed: five Beta Ready targets](docs/diagrams/beta.md)
- [Proposed: load one engine on first use](docs/diagrams/activation.md)
- [Proposed: local slicing in Prism3D](docs/diagrams/target.md)
- [Proposed: qualification for one build and target](docs/diagrams/qualification.md)
<!-- END generated views -->

## Where decisions live

| Question | Start here |
| --- | --- |
| Why model these boundaries? | [Ecosystem decisions](docs/adr/README.md) · [Shared engineering principles](docs/principles.md) |
| Who owns the plate, Settings and consent? | [Prism3D Slicer app](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0034-slicing.md) |
| What does an adapter return? | [Headless SDK and engine architecture](https://github.com/prism3d-app/prism3d-slicer/blob/main/docs/engine-architecture.md) |
| Who verifies a package? | [Extensions](https://github.com/prism3d-app/prism3d-extensions) · [Host trust policy](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0036-extension-store.md) |
| Why isn't the proof a shipping engine? | [Qualification decision and evidence](https://github.com/prism3d-app/prism3d-slicer/issues/14#issuecomment-8193476459) |
| Which targets are planned? | [Five Beta targets](https://github.com/prism3d-app/prism3d-slicer/issues/5) · [Four expansion candidates](https://github.com/prism3d-app/prism3d-slicer/issues/32) |

## Contribute

Edit the [LikeC4 model](architecture/slicing.c4) and [views](architecture/views.c4),
not the generated diagrams. Use Bun 1.4.4 with Node 24.22.1 for the LikeC4 CLI:

```sh
bun install --frozen-lockfile --ignore-scripts
bun run generate
bun run check
```

`bun run dev` opens the interactive model locally. `bun run build` produces
a static preview in `dist/` without publishing it. See [contributing](CONTRIBUTING.md)
for the review workflow. Track delivery on the [organization Project](https://github.com/orgs/prism3d-app/projects/1).

## License

[Apache-2.0](LICENSE) for model definitions and tooling;
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for original
documentation and diagrams. See [scope and attribution](NOTICE.md).
