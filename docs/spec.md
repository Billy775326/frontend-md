# Project boundaries

UX.md supplies portable questions and checks. A profile connects a visual reference with a specific user task. The adopting project decides which interactions belong in its workflow. A profile can change without changing the shared rules. Keep the standalone rules free of tool or framework requirements.

The demonstration uses a static HTML page. Its controller owns the in-memory task array, selection and drafts. Both renderers read the same state. Only a successful form submission or confirmed move and its restore mutate records. Stable IDs keep actions tied to their targets. No private examples, analytics, remote calls or persistent user data are needed.

A single script keeps the demonstration runnable from disk. Add a service boundary only if an example needs real persistence or concurrency. Review changes against the [workflow](ui.md) and [browser assertions](../tests/queue.mjs). Automated checks establish specific behaviors. Claims about speed or ease of use require separate observation.
