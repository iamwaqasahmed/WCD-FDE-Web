# Plan 19 — Accessibility, mobile, visual design, and media

Owns: UX-01 through UX-05.

## Goal

A paid course must work by keyboard, screen reader, and phone. The visual system must look like a school, not an internal reader plus a casino table.

## Issues and repairs

### UX-01 — Structure and forms

**Repair:**
- Add a skip link.
- Give lesson doing-steps an `h1`.
- Label interview, notes, predict, and work fields.
- Announce sign-in errors with `role="alert"`.
- Render chapter links as links, not buttons.
- Trap focus in Contents and Cards menu. Escape closes them.

### UX-02 — Cards on phone and keyboard

**Repair:**
- Brief and choices must be readable together at 390px.
- Space on a focused choice must select the choice, not submit the card.
- Choices need `aria-pressed` or a radiogroup.
- Night mode must show the selected call.
- Cards menu needs `aria-expanded` and `aria-controls`.

### UX-03 — Contrast and zoom

**Repair:**
- Fix night footer contrast.
- 200% zoom must not clip nav.
- Type-size must not push the header off screen.
- Honor `prefers-color-scheme` or stop splitting Cards into a permanent dark table.

### UX-04 — Brand and media

**Repair:**
- Add a mark, favicon, and Open Graph image.
- Add at least one instructor or school identity if the product claims a taught academy.
- Render mermaid, or stop shipping mermaid fences.
- Add diagrams the topics already ask the learner to produce.
- A first paid launch needs at least a Day 1 walkthrough. Full video can follow.

### UX-05 — Cards visual clash

**Repair:** If Cards stay, restyle them to the paper academy. A felt table is optional. A readable decision is not.

## Acceptance

- Keyboard user can skip to main, complete a Cards sitting, and close menus.
- Phone Cards sitting shows the brief and all choices.
- Night footer text meets contrast.
- Mermaid either renders or is gone.
- Home has a mark and a favicon.

## Out of scope

Do not commission a full film series in this plan. Do the Day 1 walkthrough and the diagrams first.
