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

- Sourced answers, plus a labeled rule for filaments no source settles
- Sourced answers only
- Infer both answers from names and types

## Decision Outcome

Choose **sourced answers plus a labeled rule**. The catalog publishes the
answer for each exact color, with its basis:

| Answer | Basis | Meaning |
| --- | --- | --- |
| Abrasive | `maker` or `database` | A source says so. |
| Not abrasive | `maker` or `database` | A source says so explicitly. |
| Expected abrasive | `rule` | Our reviewed rule finds a hard filler in it. |
| Expected not abrasive | `rule` | Our reviewed rule expects the material not to be abrasive. Ordinary wear still happens. |
| Unknown | none | No evidence, sources that disagree, or a doubtful group. |

`maker` is the maker's own data sheet or product page. `database` is an open
source the catalog reads. They stay apart because the Open Filament Database
sets some of its traits [from names](https://github.com/SimplyPrint/open-filament-database/blob/53ba4a2e28a7211aad06c5b0f8e45ffb9d3e4709/ofd/scripts/apply_fiber_traits.py)
and does not say which.

None of these is a measurement. The catalog has no measured abrasiveness for
any filament, and a source's answer is a label too. The rule's answers are
informed guesses, and are published as such. A measured value, such as the
nozzle material lost per kilogram printed under stated conditions, would be a
basis of its own and would need a change to this record.

### What counts as a source's answer

- A variant that turns off a trait its filament has is not a negative.
  Neither is a missing trait or tag.
- "Abrasion resistant" describes the printed part. A row such as "Ruby or
  hardened nozzle" counts by its value, not its presence.
- Sources that disagree leave the answer unknown, a maker's and a database's
  too.
- Any source's answer beats the rule.

### What the rule may say

**Expected abrasive:** the filament is filled with wood, carbon fiber, glass,
stone, metal or glow powder. Its type in the catalog says so, such as PLA-CF,
or a trait does, such as `contains_wood` or `glow`. One that only looks like
wood, marble or metal, or has the word in a color's name, is not filled, and
stays unknown.

**Expected not abrasive:** the catalog has identified the base plastic and
nothing holds the rule back. These do:

- a sign of a filler in the filament's type, traits, name or color name:
  ceramic, glitter, a conductive additive, or any sign of the fillers above;
- an additive the catalog does not recognize;
- matte filament and nylon, until their makers' sheets are reviewed. Matte
  finishes often come from mineral fillers, and Polymaker says its CoPA,
  a nylon whose name gives no filler, wears brass nozzles;
- a source that says abrasive, or sources that disagree.

A word in a name can hold the rule back, but never decides an answer by
itself. That no filler is listed is not proof that there is none, which is
why the answer is "expected", not verified.

The rule has an ID and a version. Changing what it covers is a reviewed
change in the catalog.

On the same data, the rule expects 72% of colors not to be abrasive and
another 1% to be, and leaves 20% unknown.

### Who does what

- **Catalog:** owns the sources, the rule and the published fact, including
  the source or the rule's ID and version. Display traits do not change.
- **Filament:** reads the fact. It keeps the answer and its basis with a
  print's material, next to the catalog revision. It adds no rule of its own.
- **Machines:** counts abrasive hours for "abrasive" and "expected abrasive".
  Every other answer adds none, and ordinary print hours always count. No
  abrasive hours means none were credited, not that the nozzle met nothing
  abrasive.

### How Machines reads it for a past print

Machines asks Filament about one recorded job. The
[target sequence](../diagrams/wear.md) shows the successful path.

- **Access:** the Host gives the installed Machines module a read-only grant
  inside the process, bound to the same workshop. It carries no user session.
  A wrong binding is refused before any lookup.
- **Request:** the exact recorded machine and job. Filament never looks at the
  spool now in the holder, and a retry cannot move to another print.
- **Answer:** one entry for each usage fact in the job, with the usage's
  identity, Filament's attribution revision, and the kept answer, basis and
  catalog revision. There is no single answer for the whole job, since its
  facts can belong to different toolheads. The read returns no spool IDs, tag
  values or stock, and cannot control a printer.
- **Kept evidence:** a newer catalog or a spool swap does not change the answer
  for a past print. Correcting the attribution can, under a new revision.
- **No evidence:** no Filament module, an owner that is unavailable or cannot be
  verified, and a successful read with an unknown answer are three separate
  results. None of them says the filament is not abrasive.
- **Accounting:** Machines does not classify materials. It owns wear hours,
  retries and late or corrected evidence, and holds no write transaction open
  during the read.

Machines does not read Filament's tables or classify printer labels, because
neither follows Filament's attribution. A durable feed from Filament to
Machines waits for a consumer that needs one.

### Rollout

The application checks the catalog's schema exactly, so a new table is a new
artifact type. Agree the table and try it with a small fixture first. Then
the catalog publishes, and the application moves its pin and schema together.
Existing builds keep their pin.

### Consequences

- Good, because most catalog colors get an answer, and its basis stays visible.
  Prints get fewer: one with no identified material stays unknown.
- Good, because wear needs no material list outside the catalog.
- Bad, because a filler nobody declared makes the rule wrong, and wear is
  then undercounted.
- Bad, because the rule and its exclusions need upkeep as products change.

### Confirmation

- Catalog tests cover a sourced positive, a sourced negative, both rule answers,
  each thing that holds the rule back, no evidence, sources that disagree,
  and a variant that only turns off a trait.
- Review rejects a rule answer shown as a source's, an answer from a word in
  a name alone, and a second classification outside the catalog.
- Application tests cover each answer, mixed answers within one job, a spool
  swap, a newer catalog, a corrected attribution, a wrong binding, and each
  of the three results without evidence.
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

Publishing keeps the relationships in
[Publication and image build](../diagrams/publication.md). The read from
Machines shipped in [Prism3D #2112](https://github.com/prism3d-app/prism3d/pull/2112)
and is in the [current owners](../diagrams/owners.md) view. Wear accounting is
still a target, shown in
[Filament evidence for nozzle wear](../diagrams/wear.md).

## Amendments

None.
