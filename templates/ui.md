# Workflow design worksheet

Copy the relevant sections into the project's workflow documentation. Replace the questions with decisions. Omit unsupported operations.

## Task and evidence

- Who needs to do what, how often, and how will they know they succeeded?
- Which values need comparison, and which details need uninterrupted reading?
- Which observed behavior, user request or assumption supports the choice? How will you verify assumptions?

## Fit to DESIGN.md

- Link the real design tokens, related screen and reusable components. Which patterns are already familiar?
- What is missing from the visual reference? Label proposed behavior and explain why it fits the available space and task.
- Which alternative did you reject? What evidence would reverse the decision?

## Action placement

| User intent | Object and scope | Entry and location | Availability | Result, return and recovery |
| --- | --- | --- | --- | --- |
| Inspect a result | One selected run | Name in the list | Role can view | Return to the same query, scroll and focus |

Merge entries that have the same intent, scope and destination. Explain any retained shortcut. Place destructive actions by consequence. Decide how the action changes on touch, keyboard, narrow layouts and long translations.

## Acceptance

- What must remain on screen? Which redundant controls must be absent?
- Which selection, draft, filter, focus and scroll position survive each transition?
- Which errors can occur? What remains saved? How can a person safely continue?
- Review applicable operations against the UX.md appendix. List excluded operations and the reason.
- Record setup, steps, expected behavior, observed result and evidence. Distinguish browser checks, server checks and user feedback.
