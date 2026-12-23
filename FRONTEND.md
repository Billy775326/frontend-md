# From a visual reference to a working screen

Use these six decisions when building or reviewing a front end. Record the ones that affect the workflow in the project's [worksheet](templates/ui.md). For a local fix, a test and a short explanation may suffice.

1. **Locate the evidence.** Read the actual DESIGN.md and adjacent product screens. Identify what the reference shows, what it leaves out and which existing components cover the gap. A screenshot of an input cannot establish how a failed save behaves.
2. **Find the cost of a mistake.** Name the actor, object, repeated task and consequence of getting it wrong. Check past defects or feedback. In a monitoring list, duplicate entry links consume room, but a link scoped to a specific model can justify its place.
3. **Choose what stays visible.** Decide what people need side by side, what they need in sequence and what can wait. Compare the [table](profiles/media/ibm.md) with the [inspector](profiles/productivity/linear.app.md). A palette alone cannot choose between them.
4. **Separate concerns.** Put visual tokens in DESIGN.md, reusable behavior in [UX.md](UX.md), product commitments in workflow notes and delivery instructions in AGENTS.md. Resolve differences in favor of explicit product requirements. Document any new behavior inferred from a visual reference.
5. **Pick controls by intent.** State the object, scope, frequency and consequence. A [status update](profiles/productivity/monday.md) may belong in a cell. A [purchase approval](profiles/productivity/sap.md) needs context. Check supported CRUD operations only after placing actions.
6. **Prove the outcome.** Test the main path and an interruption with representative data. Check focus, narrow layouts and recovery. Assert what must be absent as well as what must work. Identify server guarantees that need integration tests and ease-of-use claims that need user observation.

## Review prompt

> Read the local instructions, DESIGN.md and UX.md. Choose the closest task in the profile catalog and read its companion ux/<category>/<template>/UX.md. State what is known from the product, what you infer and one alternative you rejected. Implement the smallest complete flow. Verify the outcome and recovery in a browser, then report what remains untested.
