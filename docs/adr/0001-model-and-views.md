# Generate GitHub views from one architecture model

- Status: proposed
- Deciders: coffeehorn
- Date: 2026-12-29

## Context and Problem Statement

How can a reviewer see the same system from several perspectives without
installing a viewer or reconciling independently drawn copies?

## Decision Drivers

- GitHub must show diagrams from the repository itself.
- The target architecture must be distinguishable from a working integration.
- Order matters when a host checks permission before loading a package.

## Considered Options

- Model in LikeC4 and generate Mermaid Markdown
- Maintain Mermaid diagrams independently

## Decision Outcome

Pilot [LikeC4](https://likec4.dev/) as the source for shared architecture
views. Commit generated Mermaid Markdown with the model. Read the computed
graph for static views and the ordered flow for sequences. Allow local
interactive builds, but require neither a hosted site nor a second checkout.
Group views under **Today** or **Target**. A component can appear in both.
Use GitHub issues for delivery timing, not status labels on diagram nodes.
The status of this decision record is independent of those perspectives.

### Consequences

One model supports multiple audiences. We must maintain a small exporter
and review generated diffs when LikeC4 or GitHub's renderer changes.

### Confirmation

Change a relationship and regenerate. The affected GitHub view must change,
and CI must reject the old output. Check that [activation](../diagrams/activation.md)
does not imply a module load in Settings and that the
[experiment](../diagrams/experiment.md) cannot be mistaken for a qualified build.

## Pros and Cons of the Options

### Model in LikeC4 and generate Mermaid Markdown

Reuses identities across views, at the cost of pinning a build toolchain.
The CLI's Mermaid graph export alone did not preserve sequence presentation.

### Maintain Mermaid diagrams independently

Works without generation but repeats relationships and cannot check
references across drawings. Keep it for disposable PR illustrations.

## More Information

[Export probe](https://github.com/prism3d-app/prism3d-architecture/issues/3)
and [review workflow](../../CONTRIBUTING.md).

## Amendments

None.
