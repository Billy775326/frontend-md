# Design decisions for AI-assisted frontend development

[简体中文](docs/FRONTEND.zh-CN.md) · [Try the examples](examples/gallery/README.md)

Begin with a decision the user must make. A reader checking the limits of a finding needs to see the claim again. A writer deciding on a revision needs to hear how it changes the paragraph. Both tasks involve text and AI. They call for different ways of reading.

## Six decisions

Use these six decisions when building or reviewing a front end. Record the ones that affect the workflow in the project's [worksheet](templates/ui.md). For a local fix, a test and a short explanation may suffice.

1. **Locate the evidence.** Read the actual DESIGN.md and adjacent product screens. Identify what the reference shows, what it leaves out and which existing components cover the gap. A screenshot of an input cannot establish how a failed save behaves.
2. **Find the cost of a mistake.** Name the actor, object, repeated task and consequence of getting it wrong. Check past defects or feedback. In a monitoring list, duplicate entry links consume room, but a link scoped to a specific model can justify its place.
3. **Choose what stays visible.** Decide what people need side by side, what they need in sequence and what can wait. Compare the [table](profiles/media/ibm.md) with the [inspector](profiles/productivity/linear.app.md). A palette alone cannot choose between them.
4. **Separate concerns.** Put visual tokens in DESIGN.md, reusable behavior in [UX.md](UX.md), product commitments in workflow notes and delivery instructions in AGENTS.md. Resolve differences in favor of explicit product requirements. Document any new behavior inferred from a visual reference.
5. **Pick controls by intent.** State the object, scope, frequency and consequence. A [status update](profiles/productivity/monday.md) may belong in a cell. A [purchase approval](profiles/productivity/sap.md) needs context. Check supported CRUD operations only after placing actions.
6. **Prove the outcome.** Test the main path and an interruption with representative data. Check focus, narrow layouts and recovery. Assert what must be absent as well as what must work. Identify server guarantees that need integration tests and ease-of-use claims that need user observation.

## Five user journeys

Open the [gallery](examples/gallery/README.md) and select **5 journeys**. Read a linked UX.md for the actor, uncertainties, choices, failure paths and a task to give a participant. Each links to its visual source.

| Task | What stays recognizable | What to observe |
| --- | --- | --- |
| [Anthropic](ux/ai/anthropic/UX.md) · Check the scope of a study | Ivory reading column and mixed editorial type | Can a reader explain the desktop limitation, retry a failed citation and return to the sentence? |
| [Claude](ux/ai/claude/UX.md) · Protect the narrator’s voice | Warm paper, serif prose and quiet coral emphasis | Can the author accept one revision, reject another and undo only the second? |
| [Linear](ux/productivity/linear.app/UX.md) · Review a queue | Compact dark rows and a persistent selected state | Does filtering replace the entire active plan without losing prior decisions? |
| [IBM](ux/media/ibm/UX.md) · Compare batches | Flat aligned columns and a single task link | Can an operator compare outstanding work and cancel a rename without losing the filter? |
| [Apple](ux/media/apple/UX.md) · Review a configuration | Product imagery, generous space and a short headline | Does changing the view or returning from review preserve capacity and finish? |

## Adapt a decision to a product

Use [shared UX defaults](UX.md) for recovery and access. Find the recurring problem in a [category](ux/README.md), then read one template’s journey alongside its DESIGN.md. Carry the decision into the [project worksheet](templates/ui.md) with the actual permissions, devices, data volume and failure costs. If a queue changes into a comparison task, revisit which values need to stay visible. For example, the IBM and Linear studies share two records but differ in what the operator must remember between actions.

## Evaluate the claim

Give participants a goal without naming a control. Keep the content, starting state, viewport and success criteria equal. Alternate version order across participants and reset between trials. Record whether they reached the correct result unaided, elapsed time, errors, successful recovery and confidence in what changed. Ask what they believe was saved. A fast wrong answer counts as a failure.

Record each observation separately from the original hypothesis. Watch for a recurring error that would make you reverse the decision. [Browser checks](tests/journeys.mjs) exercise defined paths and selected visual properties. They cannot establish comprehension, preference or production reliability.

## Review prompt

> Read the local instructions, DESIGN.md and UX.md. Choose the closest task in the profile catalog and read its companion ux/<category>/<template>/UX.md. State what is known from the product, what you infer and one alternative you rejected. Implement the smallest complete flow. Verify the outcome and recovery in a browser, then report what remains untested.
