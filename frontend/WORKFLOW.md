# ITTS Frontend — Mandatory Change Workflow

This document is the required process for every future change to the ITTS / น้องไอติม frontend. Follow it before editing code. The goal is to preserve the latest approved design and all previously requested details, not merely produce a build that passes.

## 1. Establish the correct source of truth

Before changing anything, collect and compare these sources in this order:

1. The user's newest explicit instruction in the current task.
2. The newest screenshot or reference the user has identified as the approved/latest version.
3. The latest confirmed implementation and its current source files.
4. Earlier instructions and decisions that have not been superseded.

Use timestamps and conversation order when references conflict. A newer explicit instruction overrides an older screenshot; a newer approved screenshot overrides an older implementation. Do not revive an older design because it is easier to implement. Do not treat an assistant's previous summary or an unverified claim as proof of approval.

If two current requirements genuinely conflict and the conflict changes the result, ask one focused question before editing. Otherwise proceed with the newest unambiguous direction.

## 2. Inspect before editing

- Check Git status first. Identify existing user changes and untracked files; never reset, clean, checkout, or overwrite unrelated work.
- Read the complete target component, its CSS Module, its parent/route composition, shared styles, relevant data, and applicable project instructions.
- Search for every selector, import, prop, and component consumer that may be affected.
- Inspect the actual supplied reference screenshot(s), not a guessed or generated substitute. Record the relevant layout, spacing, alignment, colors, typography, responsive behavior, and interactions.
- For Next.js changes, read the relevant installed-version documentation when the API or convention is involved.

## 3. Convert requirements into an implementation checklist

Before coding, write a short checklist covering:
- Required elements and exact content.
- Position, order, alignment, sizing, spacing, and responsive behavior.
- Colors, gradients, shadows, borders, backgrounds, and motion.
- Navigation destinations and interactive states.
- Existing behavior that must remain unchanged.
- Pages/components that could be affected.

Keep every unsuperseded requirement. Do not silently omit details to make implementation easier.

## 4. Plan the smallest safe change

- Identify the exact files to edit and why each one is necessary.
- Prefer the component's own JSX and CSS Module over global overrides.
- Keep each widget independently editable and scoped.
- Do not introduce display:none, visibility:hidden, arbitrary spacers, or unrelated offsets to conceal layout defects.
- Do not rewrite a whole component or stylesheet when a targeted change is sufficient.
- Preserve authentication, data, API, routing, accessibility, and existing interaction logic unless explicitly asked to change them.
- Do not add or remove brand elements, menu items, text, animation, or sections based on assumption.

## 5. Implement in controlled steps

- Make one coherent component-level change at a time.
- After each change, inspect the diff and compare it against the checklist.
- Check desktop and mobile breakpoints; do not assume desktop CSS will adapt correctly.
- Verify links, buttons, loading/disabled states, keyboard focus, and reduced-motion behavior where relevant.
- If an edit reveals a conflict with another component or shared style, stop and trace the dependency before adding another override.

## 6. Verify in layers

Run checks in this order, reporting each result accurately:

1. Static inspection: imports, selectors, duplicate rules, stale classes, missing assets, and unintended content changes.
2. git diff --check.
3. Relevant lint/type checks if configured.
4. npm run build.
5. Runtime/visual check on the affected route(s), at desktop and mobile widths, using a fresh screenshot from the running app when available.

A successful build proves compilation only. It does not prove visual correctness, responsive correctness, or that the user's design request was fulfilled. Never claim visual verification unless a fresh rendered screenshot was actually inspected. Do not start, stop, or restart the user's dev server unless explicitly asked.

## 7. Final review before reporting

Compare the final diff line-by-line with the implementation checklist and the approved reference. Confirm:
- No requested detail was lost.
- No unrelated file or behavior was changed.
- All affected routes still work.
- The exact files changed are known.
- Every check is reported as passed, failed, or not performed.

Report the actual result, known limitations, and anything still requiring a fresh browser screenshot. Never say done, matches the reference, or fixed solely because the build passed.

## 8. Change log discipline

For substantial design or architecture work, update the relevant documentation with the current component ownership, styling source, and verification status. Keep prior user decisions intact unless superseded. Do not create commits, push, deploy, or modify the user's dev-server process unless explicitly requested.

## Non-negotiable rule

When uncertain, inspect and preserve; do not guess and overwrite. The newest approved user intent is the acceptance criterion.
