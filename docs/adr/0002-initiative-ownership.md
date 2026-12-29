# Coordinate initiatives without moving delivery work

- Status: proposed
- Deciders: coffeehorn
- Date: 2026-12-29

## Context and Problem Statement

Browser slicing spans an editor, a standalone SDK, engine builds and a
shared extension runtime. Which repository owns progress and decisions?

## Decision Drivers

- Delivery issues need to stay close to the implementing changes.
- Shared dependencies may serve several initiatives.

## Considered Options

- Central initiatives with repository-owned delivery epics
- Move the entire backlog here

## Decision Outcome

Track cross-repository outcomes as Initiatives here, with child epics in
their owning repositories. If a capability serves multiple initiatives,
link the required work as a dependency instead of assigning a second parent.
Choose epics by independently verifiable outcomes, not by the number of
libraries. If a contract needs its real implementations to demonstrate
compatibility, keep them as features of one delivery epic. This does not
couple their release versions. Keep one organization Project. The model
records architectural state, not ticket progress.

### Consequences

Teams keep their issue history, tests and release workflows. Reviewers
must follow cross-repository links and distinguish shared work from scope.

### Confirmation

The [slicing initiative](https://github.com/prism3d-app/prism3d-architecture/issues/1)
has two delivery epics. The [application](https://github.com/prism3d-app/prism3d/issues/1128)
owns editing and [browser integration](https://github.com/prism3d-app/prism3d/issues/1174).
The [headless platform](https://github.com/prism3d-app/prism3d-slicer/issues/4)
owns [both SDKs](../diagrams/adapters.md), builds, engine extensions and
qualification. Its [acceptance feature](https://github.com/prism3d-app/prism3d-slicer/issues/5)
requires five independently qualified packages in a standalone consumer
and both application shells. Neither a fixture nor a passing SDK test
alone meets that outcome.

The initiative depends on the
[reviewed runtime](https://github.com/prism3d-app/prism3d-extensions/issues/7),
not the entire Extension Store. The [target family tree](../diagrams/expansion.md)
includes engines from both the [Beta scope](https://github.com/prism3d-app/prism3d-slicer/issues/5)
and [expansion roadmap](https://github.com/prism3d-app/prism3d-slicer/issues/32).

## Pros and Cons of the Options

### Central initiatives with repository-owned delivery epics

Preserves local ownership and a common roadmap, but requires keeping the
links and shared status fields accurate.

### Move the entire backlog here

Provides one issue list but separates requirements from the code and
duplicates what the organization Project already provides.

## More Information

[Shared principles](../principles.md) and the
[Prism3D Project](https://github.com/orgs/prism3d-app/projects/1).

## Amendments

None.
