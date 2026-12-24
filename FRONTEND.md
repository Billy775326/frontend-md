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

## Review a template

Use the six decisions above throughout these eight steps. Write the task before looking at the previous example. A recurring problem may justify a shared control. A familiar control alone gives no evidence that the problem recurs.

| Step | Evidence to leave for the next reviewer |
| --- | --- |
| 1. Inspect the original | Link to layout and component sections in the pinned DESIGN.md. Identify the cues that orient the user and must survive in both versions. |
| 2. Select a business situation | Start with the [category](ux/README.md). Choose one decision the visual hierarchy supports and a situation in which it would fail. |
| 3. Describe the person | State the role, immediate need and costly misunderstanding. Mark assumed motivations as hypotheses. |
| 4. Walk through the task | Follow entry, decision, visible result and interruption. Identify the object and state to restore on return. |
| 5. Place controls | Decide what needs comparison, what belongs in sequence, what can wait and what to omit. Check available actions for the actual role. |
| 6. Write UX.md | Explain the trade-off, preservation rules, accessibility, failure handling and transfer limits. Give a participant a task with no hints. |
| 7. Implement both pages | Share the reference, records and primary action. Keep a working baseline. Capture the same moment and document any additional interactions separately. |
| 8. Challenge the proposal | Test the sequence by keyboard and at narrow widths. Check a neighboring example for copied assumptions. Decide what observation would send you back to step four. |

**Fourteen review questions** cover the intended experience, user, need, journey, information hierarchy, state transitions, decision principles, cognitive burden, feedback and recovery, access, trust, visual continuity, transfer and evaluation. Use them as prompts. An article might earn trust through evidence, a draft through non-destructive editing, and a retry through a precise recipient list.

For example, [Cohere](ux/ai/cohere/UX.md) needs paired scores before showing a difference. [Oura](ux/media/oura/UX.md) needs a visible gap where a reading is missing. Both deal with missing data. A shared zero fallback would invalidate both decisions.

## Five user journeys

Open the [gallery](examples/gallery/README.md) and select **5 highlights**. Read a linked UX.md for the actor, uncertainties, choices, failure paths and a task to give a participant. Each links to its visual source.

| Task | What stays recognizable | What to observe |
| --- | --- | --- |
| [Anthropic](ux/ai/anthropic/UX.md) · Check the scope of a study | Ivory reading column and mixed editorial type | Can a reader explain the desktop limitation, retry a failed citation and return to the sentence? |
| [Claude](ux/ai/claude/UX.md) · Protect the narrator’s voice | Warm paper, serif prose and quiet coral emphasis | Can the author accept one revision, reject another and undo only the second? |
| [Linear](ux/productivity/linear.app/UX.md) · Review a queue | Compact dark rows and a persistent selected state | Does filtering replace the entire active plan without losing prior decisions? |
| [IBM](ux/media/ibm/UX.md) · Compare batches | Flat aligned columns and a single task link | Can an operator compare outstanding work and cancel a rename without losing the filter? |
| [Apple](ux/media/apple/UX.md) · Review a configuration | Product imagery, generous space and a short headline | Does changing the view or returning from review preserve capacity and finish? |

## Enterprise decisions

When the work depends on roles or record state, [choose a workflow by role](enterprise/README.md). The source project, the local design and the acceptance case answer different questions.

| Question | Bulk leave review |
| --- | --- |
| What did the reference implement? | [WORKFLOW.md](enterprise/days/WORKFLOW.md) links the selection and action checks to the exact source revision. |
| What should remain visible? | [DESIGN.md](enterprise/days/DESIGN.md) keeps the selection count beside the list of requests. |
| What could go wrong? | [UX.md](enterprise/days/UX.md) asks the reviewer to distinguish scheduled and pending leave. Removing the scheduled request makes approval available. |

Try the [comparison](https://github.com/Billy775326/frontend-md/wiki/Enterprise-days). Before removing Ivy from the selection, ask which requests would change. Verify the remaining identity before confirming and again after undo.

## Adapt a decision to a product

Use [shared UX defaults](UX.md) for recovery and access. Find the recurring problem in a [category](ux/README.md), then read one template’s journey alongside its DESIGN.md. Carry the decision into the [project worksheet](templates/ui.md) with the actual permissions, devices, data volume and failure costs. If a queue changes into a comparison task, revisit which values need to stay visible. For example, the IBM and Linear studies share two records but differ in what the operator must remember between actions.

## Evaluate the claim

Give participants a goal without naming a control. Keep the content, starting state, viewport and success criteria equal. Alternate version order across participants and reset between trials. Record whether they reached the correct result unaided, elapsed time, errors, successful recovery and confidence in what changed. Ask what they believe was saved. A fast wrong answer counts as a failure.

Record each observation separately from the original hypothesis. Watch for a recurring error that would make you reverse the decision. [Browser checks](tests/journeys.mjs) exercise defined paths and selected visual properties. They cannot establish comprehension, preference or production reliability.

## Review prompt

> Read the local instructions, DESIGN.md and UX.md. Choose the closest task in the profile catalog and read its companion `ux/<category>/<template>/UX.md`. State what is known from the product, what you infer and one alternative you rejected. Implement the smallest complete flow. Verify the outcome and recovery in a browser, then report what remains untested.
