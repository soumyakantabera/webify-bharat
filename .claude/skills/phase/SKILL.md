---
name: phase
description: Carry out one phase of the redesign plan in PLAN.md
argument-hint: "[phase number]"
disable-model-invocation: true
---

Carry out phase $ARGUMENTS of `PLAN.md`.

1. Read `DESIGN.md`, `PLAN.md` ("How every phase works" and phase $ARGUMENTS), and `PROTOTYPES.md` if the phase touches the sample systems.
2. Run `git status` and `git branch --show-current`. The branch must be `redesign/clear` with nothing uncommitted. If it is not, say so and stop.
3. Run `npm run build` and `npm run shots` for two or three pages of this phase, plus `/`. Look at the pictures. Write a short list of what you will change on each page and show it before you start.
4. Make the changes. Keep the words, prices and links unless the phase says to change them. Match the finished home page, not your own taste.
5. Run `npm run lint`, `npm run build`, `npm run check` for the changed pages, and `npm run check:prototypes` if the sample systems changed. Fix everything they report.
6. Take the pictures again at both widths and look at each one. Ask of every section: is there a box inside a box, a border, a coloured slab, an icon in a tinted square, three identical cards? Fix it.
7. Commit as `Phase $ARGUMENTS: <what changed>` and push to `redesign/clear`. Never touch `main`.
8. Finish with: what changed in plain words, the check results as they are, the pictures to look at in `.shots/`, and anything you need the owner to decide. Then stop. Do not start the next phase.
