# Workflow design worksheet

Copy the relevant sections into the project's workflow documentation. Replace the questions with decisions. Omit unsupported operations.

## Task and evidence

- Who needs to do what, how often, and how will they know they succeeded?
- Which values need comparison, and which details need uninterrupted reading?
- Which observed behavior, user request or assumption supports the choice? How will you verify assumptions?
- What might the user worry about losing? What should they be able to explain afterwards?

## Journey

Trace arrival, orientation, decision, interruption and return. Name the important state at each step. Which category assumptions still hold for this audience? Which task in the catalog has a similar decision? Where does the analogy break down?

## Fit to DESIGN.md

- Which visual cues must survive both versions? How will you check them at desktop and phone widths?
- Link the real design tokens, related screen and reusable components. Which patterns are already familiar?
- What is missing from the visual reference? Label proposed behavior and explain why it fits the available space and task.
- Which alternative did you reject? What evidence would reverse the decision?

## Control states

Inventory every control, including those revealed by another action. Link each state to the adopting project's DESIGN.md and UX.md. Mark visual additions to the reference as local decisions. Replace the sample row with the actual task.

| Control | DESIGN.md · visual states | UX.md · transitions and feedback | Recovery |
| --- | --- | --- | --- |
| Answer format | Closed label, open menu, hover, focus ring, selected checkmark, narrow placement | Opening focuses the saved option. Moving focus leaves the checkmark in place. Confirming updates the label. | Escape closes the menu, preserves the question and returns focus to the trigger. |

## Control decision record

Use one row per disputed control. Record demonstrated failures separately from risks. For an example see [workspace navigation](https://github.com/Billy775326/frontend-md/blob/main/patterns/navigation/sidebar.md).

| Context and owner | Placement and reason | Alternative and cost | Reconsider when | Regression |
| --- | --- | --- | --- | --- |
| Which task and region? | Where in each state, including narrow widths? | Which competing target or lost context? | Which observed error or changed requirement? | What should stay reachable, focused and intact? |

Check applicability across scope and exclusions, visual cues, hierarchy, layout, navigation, controls, data operations, input, recovery, responsive changes, accessibility and acceptance. Mark irrelevant areas briefly. A reading task can omit editing entirely.

## Action placement

| User intent | Object and scope | Entry and location | Availability | Result, return and recovery |
| --- | --- | --- | --- | --- |
| Inspect a result | One selected run | Name in the list | Role can view | Return to the same query, scroll and focus |

Merge entries that have the same intent, scope and destination. Explain any retained shortcut. Place destructive actions by consequence. Decide how the action changes on touch, keyboard, narrow layouts and long translations.

## Interruption and return

Choose one interruption that could change the outcome. Replace this example with the product's behavior.

| Starting state | Interruption | Keep | Explain | Next action |
| --- | --- | --- | --- | --- |
| Editing a filtered record | Save fails before the write | Record ID, query and input | The previous value is still saved | Correct the field or retry the same record |

If a write might already have succeeded, specify how the application checks its outcome before offering a retry.

## Acceptance

For each version and control, test desktop pointer and keyboard use and mobile touch. Expand, operate, close and reopen where applicable. Check both confirmation and cancellation. Record the browser, viewport and evidence for each outcome. Identify emulation and any untested native surfaces.

| Version and control | Action and expected result | Desktop observation | Mobile observation | Evidence or gap |
| --- | --- | --- | --- | --- |
| Answer format | Move focus, cancel, reopen. The original choice remains checked. | Untested | Untested | Capture the open menu and verify focus after closing. |

- What must remain on screen? Which redundant controls must be absent?
- Which selection, draft, filter, focus and scroll position survive each transition?
- Which errors can occur? What remains saved? How can a person safely continue?
- Review applicable operations against the UX.md appendix. List excluded operations and the reason.
- Give a participant a goal without naming a control. What would count as a wrong decision even if the interface reported success?
- Record setup, steps, expected behavior, observed result and evidence. Distinguish browser checks, server checks and user feedback.
