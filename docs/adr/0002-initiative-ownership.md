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
Keep one organization Project. The model records architectural state, not
ticket progress.

### Consequences

Teams keep their issue history, tests and release workflows. Reviewers
must follow cross-repository links and distinguish shared work from scope.

### Confirmation

The [slicing initiative](https://github.com/prism3d-app/prism3d-architecture/issues/1)
groups the app, SDK and engine epics. It depends on the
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
