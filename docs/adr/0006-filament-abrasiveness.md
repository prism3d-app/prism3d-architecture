# Publish filament abrasiveness with the basis for each answer

- Status: proposed
- Deciders: coffeehorn
- Date: 2027-01-01

## Context and Problem Statement

To [count nozzle wear](https://github.com/prism3d-app/prism3d/issues/2022),
Prism3D needs to know whether the filament in a print was abrasive. Today
the [catalog](../catalog.md) passes on `abrasive` only as a display trait,
and nothing says that a filament is not abrasive.

On 2027-01-01 the two open sources marked 1,361 of 22,719 published colors
as abrasive, 6%. Neither holds a negative: the Open Filament Database never
sets the trait to false, and OpenPrintTag says a missing tag means unknown.
A few makers' data sheets say "non abrasive", but no reader takes that yet.
With sourced answers alone, 94% of colors would be unknown.

How can most filaments have a useful answer without presenting our own
judgment as a source's statement?

## Decision Drivers

- Most filaments should have an answer.
- A reader can tell what a source said from what we expect.
- Missing evidence is never shown as a verified negative.
- A wrong "not abrasive" hides wear, so doubtful filaments stay unknown.

## Considered Options

- Sourced answers, plus a labeled rule for filaments we expect not to be abrasive
- Sourced answers only
- Infer both answers from names and types

## Decision Outcome

Choose **sourced answers plus a labeled rule**. The catalog publishes the
answer for each exact color, with its basis:

| Answer | Basis | Meaning |
| --- | --- | --- |
| Abrasive | `maker` or `database` | A source says so. |
| Not abrasive | `maker` or `database` | A source says so explicitly. |
| Expected not abrasive | `rule` | Our reviewed rule expects no significant nozzle wear. |
| Unknown | none | No evidence, sources that disagree, or a doubtful group. |

`maker` is the maker's own data sheet or product page. `database` is an open
source the catalog reads. They stay apart because the Open Filament Database
sets some of its traits [from names](https://github.com/SimplyPrint/open-filament-database/blob/53ba4a2e28a7211aad06c5b0f8e45ffb9d3e4709/ofd/scripts/apply_fiber_traits.py)
and does not say which.

### What counts as a source's answer

- A variant that turns off a trait its filament has is not a negative.
  Neither is a missing trait or tag.
- "Abrasion resistant" describes the printed part. A row such as "Ruby or
  hardened nozzle" counts by its value, not its presence.
- Sources that disagree leave the answer unknown, a maker's and a database's
  too.
- Any source's answer beats the rule.

### What the rule may say

The rule only ever answers "expected not abrasive". It applies when the
catalog has identified the base plastic and nothing holds it back. These do:

- a sign of a filler in the filament's type, traits, name or color name:
  fiber, glow, metal, stone, ceramic, glitter, wood or a conductive additive;
- an additive the catalog does not recognize;
- matte filament and nylon, until their makers' sheets are reviewed. Matte
  finishes often come from mineral fillers, and Polymaker says its CoPA,
  a nylon whose name gives no filler, wears brass nozzles;
- a source that says abrasive, or sources that disagree.

A name can hold the rule back. It never makes a filament abrasive, and the
lack of a filler in the data is why the answer is "expected", not verified.
The rule has an ID and a version. Changing what it covers is a reviewed
change in the catalog.

On the same data, the rule answers 72% of colors and leaves 22% unknown.

### Who does what

- **Catalog:** owns the sources, the rule and the published fact, including
  the source or the rule's ID and version. Display traits do not change.
- **Filament:** reads the fact. It keeps the answer and its basis with a
  print's material, next to the catalog revision. It adds no rule of its own.
- **Machines:** counts abrasive hours only for "abrasive". Every other answer
  adds none, and ordinary print hours always count. No abrasive hours means
  none were credited, not that the nozzle met nothing abrasive.

How Machines reads the fact for a past print is not decided here. That review
continues in [#35](https://github.com/prism3d-app/prism3d-architecture/issues/35).

### Rollout

The application checks the catalog's schema exactly, so a new table is a new
artifact type. Agree the table and try it with a small fixture first. Then
the catalog publishes, and the application moves its pin and schema together.
Existing builds keep their pin.

### Consequences

- Good, because most prints get an answer, and its basis stays visible.
- Good, because wear needs no material list outside the catalog.
- Bad, because a filler nobody declared makes the rule wrong, and wear is
  then undercounted.
- Bad, because the rule and its exclusions need upkeep as products change.

### Confirmation

- Catalog tests cover a sourced positive, a sourced negative, a rule answer,
  each thing that holds the rule back, no evidence, sources that disagree,
  and a variant that only turns off a trait.
- Review rejects a rule answer shown as a source's, an "abrasive" that comes
  from the rule, and a second classification outside the catalog.
- A sheet that contradicts the rule changes that filament's answer, and is a
  reason to review the rule for filaments like it.

## Pros and Cons of the Options

### Sourced answers plus a labeled rule

Answers most filaments and keeps evidence apart from judgment. It costs a
basis on every answer and a rule to maintain.

### Sourced answers only

Nothing to maintain and nothing to get wrong, but 94% of colors stay unknown.

### Infer both answers from names and types

Simplest to build. It would present guesses as facts, and call a filament
abrasive because of a word in its name.

## More Information

[Review #35](https://github.com/prism3d-app/prism3d-architecture/issues/35) ·
[Catalog work #354](https://github.com/prism3d-app/prism3d-filament-catalog/issues/354) ·
[Prism3D work #2104](https://github.com/prism3d-app/prism3d/issues/2104) ·
[APP-0018](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0018-published-filament-catalog.md)

The catalog, Filament and the application keep the relationships in
[Publication and image build](../diagrams/publication.md), so no view changes.

## Amendments

None.
