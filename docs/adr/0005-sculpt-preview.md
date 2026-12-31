# Preview a sculpt stroke without editing the model

- Status: proposed
- Deciders: coffeehorn
- Date: 2026-12-31

## Context and Problem Statement

When a person drags a brush across a miniature, they need to see the
surface move **during** the stroke. A cursor shows where the pointer is,
not how much material appears to move. In the [disposable worker
experiment](https://github.com/prism3d-app/prism3d-cad/issues/139#issuecomment-8242610099),
none of five sustained streams produced a current displaced marker before
motion stopped. The short delay after the last input was not stroke latency.

[Today](../diagrams/editors.md), CAD owns the design and sends immutable
drawings to the [shared viewport](https://github.com/prism3d-app/prism3d/blob/main/docs/development/shared-viewport.md).
The viewport can share a GPU buffer between occurrences. Moving that
buffer's vertices in place could change another instance or the drawing
used for selection. What can the page draw without becoming a second
modeling engine?

## Decision Drivers

- Show a current, visibly provisional response without copying the whole
  mesh, queuing workers or accumulating old pointer events per frame.
- Preserve one checked edit for both manual and agent commands. A brush
  mask is not proof that a mating surface or magnet pocket is safe.
- Keep the SDK headless. Neither the shared viewport nor Slicer should
  need a geometry engine, a provider's shader or a new permission.

## Considered Options

- Prepare one bounded display effect and draw it in the existing viewport.
- Show only a cursor during motion and request markers after a pause.
- Keep a geometry worker and its prepared surface alive across inputs.

## Decision Outcome

Propose the [first option](../diagrams/cad-stroke.md) for an opt-in trial.
Only **presentation** moves to the viewport. The CAD session keeps the
source, history and authority described in [ARCH-0003](0003-hybrid-cad.md).
The display effect lasts at most one gesture. No engine instance, worker
handle, mutable surface or grant survives a preparation request.

### Prepare once

CAD asks the session about one visible, editable occurrence on a verified
revision. Bind the request and reply to an invocation, body and occurrence,
revision and edit generation, exact mesh and mask digests, named protection
plans and lineage, fixed selection, placement, tool version and limits.
Include the draw snapshot, view generation and authority epoch. The epoch
is an invalidation signal, not a credential. Check the binding before use.

The SDK defines the versioned numeric contract and reference tests. In a
disposable worker, derive only the display weights and brush-specific
coefficients for the selected region. Inflation needs the area-weighted
source normal; smoothing needs the mean offset to unique neighbours.
Apply the unmasked fraction once. Fix fully masked vertices and vertices
shared with unselected faces. Map every draw duplicate of a source vertex
to the same coefficients. Never infer correspondence by proximity.
Return neither a replacement mesh nor an edit patch. Do not send the
viewport source files, raw protection plans or executable code.

Before copying, budget the source, undo, preparation scratch, transfers,
draw data, transient GPU storage and overlap with checked work. Cap the
selection, expanded draw slots, centres, vertex-by-centre work and
outstanding allocations independently. Refuse
unsupported versions or excess work rather than truncate a stroke.
Worker termination is not evidence that its memory has been reclaimed.

### Draw the current stroke

CAD claims one pointer before navigation or box selection captures it.
Hover events are not a drag stream. Do not also click, orbit or select.
Cancel on Escape, pointer cancellation or conflicting navigation. CAD
owns hit testing on the **unchanged** drawing and the command in design
millimetres. Keep one latest bounded stroke descriptor,
not a list of jobs. Coalesce redraws, not command semantics: each frame
uses the whole current stroke envelope against the original snapshot,
never the previous frame's deformation. Drop a superseded frame rather
than displaying it later. Recheck the binding and sample generation at
submission. The ordered centres, strength, falloff and mirror policy must
match the command being previewed.

Use the earliest nearest centre and the stronger direct or mirrored
influence once. Average the two oriented displacement vectors on equal
weight. GPU rounding can change which centre wins a flatten stroke or
which mirrored direction wins a grab. If plausible outcomes differ beyond
the display error bound, suppress the effect; don't redefine ties.

The session retains the complete verified protection plans independently
of the mask. At preparation, exclude every potentially moving incident
triangle, expanded by the motion limit and numerical error, from protected
patches, clearance gauges and reserved seat or pocket regions. Before each
draw, CAD must also check every centre and connecting segment expanded by
the brush radius, including mirrors and segments skipped between frames.
If the motion bound, visibility, mapping or exclusion is uncertain, clear
the effect. Passing this test is not a clearance measurement.

The Host owns a fixed, built-in WebGL2 rendering path. Upload the
coefficients once, then update only stroke parameters. Apply the effect
only to the selected occurrence's draw call in one viewport, without
modifying shared buffers. Apply placement once. Start with draw on fixed
topology. Qualify grab, inflate, deflate, smooth and flatten separately
before enabling each. No stamps, remeshing or unreviewed brush
programs. Suppress the effect if section fills, tints or other layers
cannot agree with the displaced drawing. No readback into picks, bounds,
measurements, agents, saves, manufacturing or Slicer.

### End, cancel or lose access

Clear the effect and release transient resources on completion, cancel,
lost capture, invalid hit, binding change, context loss or disconnect.
This includes camera, pixel scale, mask, protection and permission
changes. Reject late replies. Restore only the current checked drawing
after context recovery; on loss of access hide the design. Missing GPU
support, overload or uncertainty may leave a cursor and pending state,
never a stale deformation or an automatic fallback to another engine.

On deliberate completion submit the final command independently of
whether any frame was shown. The session runs the existing checked path
in fresh workers from the retained sources. The [protected edit](https://github.com/prism3d-app/prism3d-cad/blob/main/docs/packed-protection.md)
still requires its checked preview evidence, independent cold rebuild
and full stored-result inspection. Never use the effect as an input or
skip a check because the drawing looked right. Recheck authority, revision,
command and evidence before one undoable adoption. On cancellation,
refusal or disagreement keep the last valid model; do not silently adopt
a different result.

### Consequences

Preparation and final validation can still be slow. GPU precision, input
sampling and tool support can differ by device. The application must
distinguish provisional appearance from checked geometry. The SDK and
viewport need shared conformance fixtures, but neither needs to import
the other's implementation. Disabling the effect changes no document,
saved result, extension grant or checked command.

### Confirmation

1. First compare the proposed display math with the installed offline
   SDK on an original 100,000-face miniature. Compare projected positions
   against independently rebuilt float32 results for all six brushes,
   boundary vertices, partial masks, exact and near ties and protected
   crossings. Bound the worst pixel error across all affected vertices
   and duplicates at each supported scale. Test a second occurrence
   sharing the drawing and a second mounted viewport.
2. In both Workspace and Workshop measure input to **visible displacement**
   during sustained motion. Record first response, longest gap, displayed
   sample age, superseded inputs, final response, preparation, checked
   completion and recovery separately. A callback, cursor or frame after
   release cannot pass this test. Record device, browser, copies, GPU
   allocation estimates, process peaks and memory-limit events across
   repeated gestures, cancellation and concurrent validation.
3. Test stale packets, revoked access, changed protection, context loss,
   failed allocation and retry. Prove no preview becomes selectable or
   printable and that disabling it gives the same checked result and undo.
   Verify ordinary CAD picking and Slicer drawing without the effect.
   Require owner review of measured latency, error and resource limits
   before enabling support. This proposal approves no threshold or UI.

## Pros and Cons of the Options

### Bounded viewport effect

Reuses the current drawing and avoids a worker round trip per input.
It needs a new rendering contract and independent checks for visual drift.

### Cursor and pause-only markers

Uses existing display boundaries and can indicate pending work. It does
not show how a continuous stroke changes the surface.

### Persistent geometry worker

Could reuse neighbourhoods and reduce copies. It would retain sensitive
state, need new cancellation and revocation rules, and still compete with
input for time. This proposal does not change worker lifetime.

## More Information

- [Hybrid CAD initiative and review](https://github.com/prism3d-app/prism3d-architecture/issues/18#issuecomment-8244008544)
- [SDK and protection review](https://github.com/prism3d-app/prism3d-architecture/issues/18#issuecomment-8244024338)
  and [host review](https://github.com/prism3d-app/prism3d-architecture/issues/18#issuecomment-8244025851)
- [SDK evidence](https://github.com/prism3d-app/prism3d-cad/issues/139) and
  [application workflow](https://github.com/prism3d-app/prism3d/issues/1777)
- [Existing extension execution boundary](../diagrams/cad-execution.md)
  and [validated handoff](../diagrams/cad-handoff.md)

## Amendments

None.
