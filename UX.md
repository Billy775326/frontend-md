# UX.md

[Choose a task-specific UX.md](https://github.com/Billy775326/frontend-md/tree/main/ux) · [Compare examples](https://github.com/Billy775326/frontend-md/wiki/Gallery) · [See recovery in a worked example](https://github.com/Billy775326/frontend-md/wiki/UX)

Interaction defaults for people building web apps and for coding agents. Use this file alongside the project's visual system and workflow notes. Preserve user instructions, permissions, platform conventions and existing product commitments. Record a workflow exception with the reason and a test. Apply only relevant sections.

| Review area | Sections |
| --- | --- |
| Structure and actions | [01. Information architecture](#01-information-architecture) · [02. Navigation](#02-navigation) · [03. Control selection](#03-control-selection) · [04. Actions and consequences](#04-actions-and-consequences) |
| Input and feedback | [05. Forms and drafts](#05-forms-and-drafts) · [06. Lists and tables](#06-lists-and-tables) · [07. Dialogs, drawers and pages](#07-dialogs-drawers-and-pages) · [08. Feedback and states](#08-feedback-and-states) |
| Recovery and layout | [09. Errors and recovery](#09-errors-and-recovery) · [10. Asynchronous work](#10-asynchronous-work) · [11. State retention](#11-state-retention) · [12. Responsive layouts](#12-responsive-layouts) |
| Quality and acceptance | [13. Localization](#13-localization) · [14. Accessibility](#14-accessibility) · [15. Cognitive load](#15-cognitive-load) · [16. Acceptance](#16-acceptance) |

Use the [CRUD review](#crud) after placing actions. Check only operations available to the current role.

## What people need to decide

Write one sentence in the user's voice. “I need to know which batch is unfinished before I tell the team the run is complete.” Separate observed problems from assumptions. Describe what a person should be able to explain after the action, what they might fear losing, and how they can check or reverse it. Keep the visual cues they already use for orientation.

Test the assumption with a realistic task without naming the control. Record wrong decisions and successful recoveries alongside completion. Treat a browser assertion and a participant's understanding as separate evidence.

## Before implementation

Trace one real task from entry to a result the user can verify. Name the actor, object, scope, most frequent action, failure with the largest consequence and way back. Check a neighboring flow and shared components. For a new workflow, sketch the happy path and one interruption before laying out controls. A small change can use a short note in the review.

## Fit the page before choosing controls

1. Read the actual DESIGN.md, adjacent screens and shared components. Identify the user's repeated decision, the information needed side by side and what must stay visible. State assumptions about frequency and verify them with usage or feedback.
2. Map each intent to its object and destination. Merge duplicate paths on the same surface. Distinct scopes can justify separate shortcuts. Decide what belongs to the collection, record, selection, detail and recovery views. Exclude irrelevant operations entirely.
3. Choose a pattern the design system supports. For cross-row comparison, preserve aligned columns and open detail on demand. For repeated inspection, consider a selectable list with a stable inspector. Decide how actions move on narrow screens. Keep permission and lifecycle constraints across layouts.
4. Document the resulting action placement and one rejected alternative in the workflow notes. Only then check applicable data operations in the appendix. Never generate a button group or a table column from the CRUD checklist.

## 01. Information architecture

Group destinations by the user's tasks. Give each object one recognizable name across navigation, page heading, action and feedback. Show the current account or workspace wherever it changes the effect of an action. Keep one obvious entry for the most frequent task. Secondary entry points should lead to the same flow.

**Check** — Starting on the home screen, can someone find the task and identify which record will change without opening unrelated menus?

## 02. Navigation

Pick navigation by frequency and hierarchy. A single task may need only a back link. For repeated module switches, group destinations and mark the current page. Keep local detail controls with their object. A workspace preference belongs to the workspace.

Anchor a collapse button to the part it changes. Specify the expanded and compact positions relative to that region. Preserve keyboard focus, expose the next action in the label, and update the expanded state. Keep labels available on focus and hover, dismiss hints with Escape and leave essential actions reachable while the middle scrolls.

Treat a narrow menu as temporary. Dismissal restores its opener, navigation focuses the destination heading, and returning to desktop restores the earlier preference. Keep drafts and selection independent of width. Derive dimensions from the product. See the optional [workspace example](https://github.com/Billy775326/frontend-md/blob/main/patterns/navigation/sidebar.md).

**Check** — Start with a filter and unsaved note. Toggle twice by keyboard, scroll the navigation, resize across the breakpoint, dismiss and reopen the menu, then choose a page. Verify each focus target and the retained state. Check that floating controls never intercept another target.

## 03. Control selection

For a control that has moved repeatedly, name the owner and affected object. Record why this location works, which alternative failed, what new evidence would reopen the decision and one regression check. Distinguish observed failures from anticipated risks.

| Intent | Control and behavior |
| --- | --- |
| Change a reversible setting immediately | **Switch**<br>Show pending state and restore the previous value on a confirmed failure. |
| Include a value in a later save | **Checkbox**<br>Label the value and make the commit action explicit. |
| Choose one value | **Radio group**<br>Keep consequences visible. Use a native select when the list needs less space. |
| Locate one of many known values | **Searchable combobox**<br>Support keyboard selection, no matches and clearing. Prefer a native select for short lists. |
| Switch between peer panels | **Tabs**<br>Use links for separate destinations and pressed buttons for independent filters. |
| Act or navigate | **Button or link**<br>Use a button for an action and a real link for navigation. |
| Explain a term | **Inline help**<br>Reserve tooltips for optional detail. Keep critical instructions visible. |

**Check** — Can a person tell when a change takes effect and reverse an accidental choice?

## 04. Actions and consequences

Put the frequent action near its object. Keep primary actions visible while editing long content. Separate destructive actions from habitual ones. Use precise verbs and show scope, count and destination before bulk writes. Offer undo only when recovery works. For irreversible changes, show the consequence and use an explicit confirmation with a safe default.

**Check** — With a filter active, distinguish the selected rows, the visible page and all matching records before submission.

## 05. Forms and drafts

Label fields persistently, include units and formats, and identify required fields. Validate when there is enough information. Associate errors with fields, indicate how to fix them and focus the first invalid field on submit. Preserve valid input through failed attempts. Warn before discarding meaningful edits when recovery is unavailable. Skip prompts for unchanged forms.

**Check** — Enter a valid value and an invalid one. Correct the latter, fail a save and return to editing without retyping.

## 06. Lists and tables

Show identity, status and the main action together. Give sorting an observable direction. Search and filters need a clear reset and a match count. Define selection lifetime when filters, pages or data change. Reserve horizontal scrolling for the data region. Group fields by record when labels and actions no longer fit.

**Check** — With a long identifier and one match, open the record and return. Keep the same query, sort and visible position.

## 07. Dialogs, drawers and pages

Use a dialog for a short decision, a drawer for inspecting a record beside its context and a page for work that needs deep links or multiple steps. Label modal layers, move focus inside, keep the background inert and support Escape through the same draft protection as Cancel. Restore focus to the trigger or a stable successor if the trigger disappeared.

**Check** — Tab in both directions, dismiss the top layer and continue from the invoking control. Opening a preview must preserve its parent draft.

## 08. Feedback and states

Distinguish first use, no matches, loading, stale data, no access, failure, partial success and completion where applicable. Give each state a useful next action. Announce meaningful updates without stealing focus. Keep actionable problems available until resolved. Pair status colors with text. Show unknown values as unknown.

**Check** — An empty collection invites creation. An empty filter result offers reset. A failed request cannot masquerade as either.

## 09. Errors and recovery

Say what failed, what was saved and how to continue. Keep diagnostics expandable and safe to share. For confirmed failures, retry only eligible items. For a timeout after a write, check the existing operation or use its deduplication key before repeating it. Restore authentication or explain missing access when appropriate.

**Check** — Simulate a lost response after submission. Verify that trying again cannot create a second record or charge.

## 10. Asynchronous work

Acknowledge initiation immediately. Guard duplicate submission at the action boundary. Keep unrelated actions available. Show measured progress when known and a pending state otherwise. For background jobs, expose a stable place to check progress. Distinguish cancellation requested, canceled, interrupted and completed. Ignore late responses for superseded queries.

**Check** — Double-submit, change the filter while results are pending and return. Only the latest query owns the list. Count actual writes.

## 11. State retention

Specify what survives returning, resizing, refreshing and switching accounts. Put shareable non-sensitive filters in the URL when appropriate. Keep transient edits in memory unless deliberate draft storage is justified. Scope persistent preferences by user and workspace. Clear incompatible selections when the context changes. Never expose another user's cached records.

**Check** — Return from detail, reload, then switch workspaces. Verify retained and cleared values separately.

## 12. Responsive layouts

Use the space available to each component. Check both sides of its layout change, split windows, browser zoom and increased text size. Reflow labels before hiding useful data. Keep actions reachable with touch and an on-screen keyboard. Sticky bars must leave the focused control visible.

**Check** — Complete the task at the narrowest supported width and at 200% zoom. Check for obscured fields and page-wide overflow.

## 13. Localization

Use the application language for labels, errors, accessible names and confirmations. Allow wrapping for long translations and unbroken names. Present dates, units, time zones and number formats unambiguously. Use localized validation messages when browser and app languages differ. Test actual supported languages.

**Check** — Switch between short and long translations with a different browser locale. Check controls, validation and status text.

## 14. Accessibility

Prefer semantic HTML and visible labels. Preserve a logical reading and tab order, visible focus, adequate contrast and usable touch targets. Make help available beyond hover. Respect reduced motion and supported themes. Use live regions for relevant changes and avoid repeated announcements.

**Check** — Complete the task without a pointer. Inspect accessible names and the focus destination after each transition. Check announcements with assistive technology when they matter to completion.

## 15. Cognitive load

Show enough context to make the next decision. Move infrequent options behind a labeled disclosure, reveal non-default settings in the summary and keep costs or irreversible consequences visible. Reuse prior input when safe. Eliminate redundant prompts, competing primary actions and repeated explanations.

**Check** — Walk through the frequent path and identify any step that neither changes a decision nor prevents a real error.

## 16. Acceptance

Test a representative task in a rendered browser with synthetic data. Include a recovery path, keyboard use and a constrained layout. Add a regression test for a repeatable defect. Assert observable results, effects on data, focus and retained input. Document untested cases, environment and remaining risks. Use user observation to validate usability claims.

For every control, specify what activates it, what changes, how the user knows, and how to cancel or recover. Exercise it on desktop and mobile. Open each menu, picker, dialog and disclosure, use its contents, dismiss it and reopen it. Check selection, focus and retained input after both confirmation and cancellation. Compare the rendered states with the project's visual specification. Mark any unobserved platform UI as untested.

**Check** — Report the starting state, action, expected and observed result. Keep automated checks, manual inspection and user feedback distinct.

<a id="crud"></a>

## Appendix · CRUD coverage review

After choosing the interaction, review the supported record operations. Apply only operations the role can perform. A read-only role may have no write controls. Check permissions, ownership and input again on the server for every real operation. Define one authoritative data source. Never let a UI-only check stand in for enforcement.

[Create](#crud-create) · [Read](#crud-read) · [Update](#crud-update) · [Delete](#crud-delete)

<a id="crud-create"></a>

### Create

Show New in the collection and first-use state. Distinguish defaults from required input. On success show the saved identity and a path to it.

**Recovery**　Preserve the draft after validation or server failure. Block duplicate submits. If filters hide the record, explain and offer a way to reveal it.

**Regression check**　Submit invalid data, correct it, submit twice and verify exactly one new identity.

<a id="crud-read"></a>

### Read

Support finding records, opening one by stable identity, verifying its details and returning in context. Show the active filter, count and reset.

**Recovery**　Distinguish loading, empty, no match, denied, missing and failed. Avoid stale results after a query change.

**Regression check**　Filter, open the second match, return with focus and scroll restored, then clear a no-match query.

<a id="crud-update"></a>

### Update

Show the target and current values. Make Save and Cancel explicit. Refresh the affected row and detail after success.

**Recovery**　Preserve drafts on failure. Confirm discarding dirty changes. For concurrent edits, detect stale versions, show the latest state and allow reconciliation before overwriting.

**Regression check**　Cancel an edit, retry a failed save and verify the same identity changed exactly once. Check a stale save if shared.

<a id="crud-delete"></a>

### Delete

Name the target, scope and consequences. Offer recoverable removal with a clear undo window when possible. Confirm permanent deletion before commit.

**Recovery**　Keep the record visible on confirmed failure. Explain dependency blocks. After success move focus to a useful neighbor or empty state. Restore identity on undo.

**Regression check**　Cancel, remove, verify absence from list and detail, undo if available and check identity, order and filters.

### Batch actions and shared data

For batch actions, specify whether selection spans pages. Report attempted, succeeded, failed and unresolved counts separately. Retry only confirmed failures. For shared data, test denied requests, stale edits and unknown write outcomes against an isolated server. A browser fixture alone cannot establish these guarantees.
