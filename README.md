# Prism3D architecture

Start with the [system guide](docs/ecosystem.md) for products, repositories and
data owners. Follow [a filament color from a maker to a spool](docs/catalog.md)
or [a private file request](docs/diagrams/access.md) for concrete examples.

Changing a shared boundary? Start with the [architecture review guide](CONTRIBUTING.md#architecture-review)
before implementing a change in a product repository.

**[Today](#today)** shows what runs now, including clearly identified test
paths. **[Target](#target)** shows what we're building toward, independent
of release timing. Optional components depend on configuration.

<!-- BEGIN generated views -->
## Today: Prism3D in the workshop

One installation serves the browser. Its installed modules determine which connections exist. The filament catalog arrives with the image, not through a live lookup. Optional integrations are not prerequisites.

```mermaid
flowchart TB
  n_user["Workshop user"]
  n_client["Filament API client"]
  n_bundle["Bundled filament catalog"]
  n_installation["Prism3D installation"]
  n_printer["FDM printers"]
  n_destinations["Local files or S3"]
  n_assistant["Home Assistant (optional)"]
  n_user -->|"Browser session"| n_installation
  n_client -->|"Scoped API"| n_installation
  n_bundle -->|"Included with Filament"| n_installation
  n_installation -->|"Machines only"| n_printer
  n_installation -->|"Managed content"| n_destinations
  n_installation -->|"Device bindings"| n_assistant
```

## Today

### Applications

- [Workshop and Workspace](docs/diagrams/applications.md)
- [Shell, Settings and published Help](docs/diagrams/shell.md)
- [Browser editors and the Library](docs/diagrams/editors.md)

### Engine testing

- [Stock Orca U1 test harness](docs/diagrams/experiment.md)

### Filament catalog

- [Sources and review](docs/diagrams/collection.md)
- [From catalog release to image](docs/diagrams/publication.md)
- [Reference data versus inventory](docs/diagrams/catalog.md)
- [Look up a color in one workshop](docs/diagrams/lookup.md)

### Hardware catalog

- [From published hardware data to the Slicer editor](docs/diagrams/hardware-use.md)

### Slicing

- [Plate editing and optional server jobs](docs/diagrams/slicing.md)

### Workshop

- [Bundled deployment](docs/diagrams/deployment.md)
- [Workshop data owners](docs/diagrams/owners.md)
- [Projects data and managed storage](docs/diagrams/storage.md)
- [Access to a private Library file](docs/diagrams/access.md)
- [Modules and optional integrations](docs/diagrams/modules.md)
- [Standalone Filament](docs/diagrams/standalone.md)
- [Printer sessions and inventory facts](docs/diagrams/equipment.md)
- [Identity and local authority](docs/diagrams/identity.md)

## Target

### CAD

- [Evaluate independently editable bodies](docs/diagrams/cad-evaluation.md)
- [Run an approved geometry extension](docs/diagrams/cad-execution.md)
- [Expand the organizer without running geometry](docs/diagrams/cad-organizer-expansion.md)
- [From editable sources to printable parts](docs/diagrams/cad-handoff.md)

### Engine development

- [One plate protocol for browser and native adapters](docs/diagrams/adapters.md)
- [Independent printer fixtures](docs/diagrams/beta.md)
- [Engine family tree](docs/diagrams/expansion.md)
- [Qualification for one build and target](docs/diagrams/qualification.md)

### Hardware catalog

- [Hardware sources and review](docs/diagrams/hardware-collection.md)
- [Compare chosen hardware with equipment readings](docs/diagrams/hardware-comparison.md)

### Sharing

- [Contribute a preparation for one design release](docs/diagrams/design-preparations.md)

### Slicing

- [Profile defaults before engine installation](docs/diagrams/print-profiles.md)
- [Local slicing in Prism3D](docs/diagrams/target.md)
- [Load one engine on first use](docs/diagrams/activation.md)

### Workshop

- [From saved artifact to confirmed dispatch](docs/diagrams/handoff.md)
- [Filament evidence for nozzle wear](docs/diagrams/wear.md)
- [Release composition](docs/diagrams/composition.md)
<!-- END generated views -->

## Where decisions live

| Question | Start here |
| --- | --- |
| Why model these boundaries? | [Ecosystem decisions](docs/adr/README.md) · [Shared engineering principles](docs/principles.md) |
| What runs together and who can write what? | [Release and owner map](docs/ecosystem.md) · [Application contracts](https://github.com/prism3d-app/prism3d/blob/main/docs/development/module-contracts.md) |
| What reaches the workshop from the catalog? | [Public catalog](https://github.com/prism3d-app/prism3d-filament-catalog) · [Image and runtime boundary](docs/catalog.md) |
| Who owns the editable design and its printable bodies? | [Hybrid CAD decision](docs/adr/0003-hybrid-cad.md) · [CAD initiative](https://github.com/prism3d-app/prism3d-architecture/issues/18) |
| Who owns the plate, Settings and consent? | [Prism3D Slicer app](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0034-slicing.md) |
| What does an adapter return? | [Headless SDK and engine architecture](https://github.com/prism3d-app/prism3d-slicer/blob/main/docs/engine-architecture.md) |
| Who verifies a package? | [Extensions](https://github.com/prism3d-app/prism3d-extensions) · [Host trust policy](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0036-extension-store.md) |
| Why isn't the proof a shipping engine? | [Qualification decision and evidence](https://github.com/prism3d-app/prism3d-slicer/issues/14#issuecomment-8193476459) |
| When are engines planned? | [Slicing initiative](https://github.com/prism3d-app/prism3d-architecture/issues/1) · [Beta scope](https://github.com/prism3d-app/prism3d-slicer/issues/5) · [Expansion roadmap](https://github.com/prism3d-app/prism3d-slicer/issues/32) |

## Contribute

Edit the [LikeC4 sources](architecture/),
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
